import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000
})

/**
 * SSE 流式请求
 * @param {string} url - 请求路径（不含 /api 前缀）
 * @param {object} params - 查询参数
 * @param {function} onMessage - 收到消息回调
 * @param {function} onError - 错误回调
 * @param {function} onComplete - 完成回调
 * @returns {AbortController}
 */
export function sseRequest(url, params, onMessage, onError, onComplete) {
  const controller = new AbortController()
  const queryString = new URLSearchParams(params).toString()
  const fullUrl = `/api${url}?${queryString}`

  fetch(fullUrl, {
    signal: controller.signal,
    headers: { Accept: 'text/event-stream' }
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        // 按 \n\n 分割 SSE 事件
        const events = buffer.split('\n\n')
        buffer = events.pop() || ''

        for (const event of events) {
          const lines = event.split('\n')
          let eventData = ''
          for (const line of lines) {
            if (line.startsWith('data:')) {
              eventData += line.substring(5)
              // Spring SSE 可能以空格开头，需要 trim 开头空格
              if (eventData.startsWith(' ')) {
                eventData = eventData.substring(1)
              }
              eventData += '\n'
            }
          }
          if (eventData) {
            // 去掉末尾拼接的 \n
            onMessage(eventData.slice(0, -1))
          }
        }
      }

      // 处理缓冲区剩余内容
      if (buffer) {
        const lines = buffer.split('\n')
        let eventData = ''
        for (const line of lines) {
          if (line.startsWith('data:')) {
            let part = line.substring(5)
            if (part.startsWith(' ')) {
              part = part.substring(1)
            }
            eventData += part + '\n'
          }
        }
        if (eventData) {
          onMessage(eventData.slice(0, -1))
        }
      }

      onComplete?.()
    })
    .catch((err) => {
      if (err.name !== 'AbortError') {
        onError?.(err)
      }
    })

  return controller
}

export default api
