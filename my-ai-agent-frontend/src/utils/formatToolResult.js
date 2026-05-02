/**
 * 精简 searchWeb 工具返回的结果，仅保留 title / snippet / snippet_highlighted_words
 *
 * 后端实际格式（Spring AI 会将工具返回值 JSON 序列化，String 类型会加外层引号并转义）:
 *   Step 2: 工具 searchWeb 返回的结果："{\"position\":1,...},{\"position\":2,...}"
 */
export function formatToolResult(chunk) {
  if (!chunk.includes('工具 searchWeb 返回的结果：')) return chunk

  const stepMatch = chunk.match(/^(Step \d+: )(.+)$/s)
  if (!stepMatch) return chunk

  const stepPrefix = stepMatch[1]
  const content = stepMatch[2]

  // 按工具边界拆分（同一步骤可能包含多工具，以 \n工具  分隔）
  const toolBlocks = content.split(/\n(?=工具 )/)

  let changed = false
  const processed = toolBlocks.map((block) => {
    const swMatch = block.match(/^工具 searchWeb 返回的结果：(.+)$/s)
    if (!swMatch) return block

    let swData = swMatch[1]

    try {
      const results = parseSearchWebData(swData)
      if (!results || results.length === 0) return block

      changed = true
      const items = results.map((r, i) => {
        const title = r.title || '(无标题)'
        const snippet = r.snippet || ''
        const shortSnippet = snippet.length > 150 ? snippet.slice(0, 150) + '...' : snippet
        const keywords = (r.snippet_highlighted_words || []).join('、')
        return `${i + 1}. ${title}\n   摘要：${shortSnippet}\n   关键词：${keywords || '无'}`
      }).join('\n\n')

      return `工具 searchWeb 返回的结果：\n${items}`
    } catch {
      return block
    }
  })

  return changed ? `${stepPrefix}${processed.join('\n')}` : chunk
}

/**
 * 解析 searchWeb 数据，兼容多种格式:
 *   A) Spring AI JSON 序列化:  "{\"position\":1,...},{\"position\":2,...}"
 *   B) 裸 JSON 对象拼接:       {"position":1,...},{"position":2,...}
 */
function parseSearchWebData(raw) {
  let jsonStr = raw

  // 处理 Spring AI 外层引号 + 转义
  if (jsonStr.startsWith('"') && jsonStr.endsWith('"')) {
    jsonStr = jsonStr.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\')
  }

  // 包裹为合法 JSON 数组并解析
  const results = JSON.parse('[' + jsonStr + ']')
  if (!Array.isArray(results)) return null

  // 过滤掉解析结果为非对象的情况（如字符串）
  return results.filter((r) => r && typeof r === 'object')
}
