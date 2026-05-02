import { ref } from 'vue'
import { sseRequest } from '../api'

export function useChat(sseUrl, extraParams = {}, options = {}) {
  const { chunkSeparator = '', multiBubble = false, transformChunk = null } = options
  const messages = ref([])
  const isLoading = ref(false)
  let controller = null

  function removeTrailingPlaceholder() {
    const last = messages.value[messages.value.length - 1]
    if (last && last._placeholder) {
      messages.value.pop()
    }
  }

  function processData(raw) {
    return transformChunk ? transformChunk(raw) : raw
  }

  function sendMessage(text) {
    if (!text.trim() || isLoading.value) return

    messages.value.push({ role: 'user', content: text, id: Date.now() })
    messages.value.push({ role: 'ai', content: '', id: Date.now() + 1, _placeholder: multiBubble })

    isLoading.value = true

    const params = { message: text, ...extraParams }

    controller = sseRequest(
      sseUrl,
      params,
      (data) => {
        const processed = processData(data)
        if (multiBubble) {
          const last = messages.value[messages.value.length - 1]
          if (last && last._placeholder) {
            last.content = processed
            delete last._placeholder
            messages.value.push({ role: 'ai', content: '', id: Date.now(), _placeholder: true })
          }
        } else {
          const last = messages.value[messages.value.length - 1]
          if (last && last.role === 'ai') {
            if (last.content && chunkSeparator) {
              last.content += chunkSeparator + processed
            } else {
              last.content += processed
            }
          }
        }
      },
      (err) => {
        if (multiBubble) {
          removeTrailingPlaceholder()
        }
        const last = messages.value[messages.value.length - 1]
        if (last && last.role === 'ai' && !last.content) {
          last.content = '请求失败，请重试'
        }
        isLoading.value = false
        console.error('SSE error:', err)
      },
      () => {
        if (multiBubble) {
          removeTrailingPlaceholder()
        }
        isLoading.value = false
      }
    )
  }

  function stopGeneration() {
    controller?.abort()
    if (multiBubble) {
      removeTrailingPlaceholder()
    }
    isLoading.value = false
  }

  return { messages, isLoading, sendMessage, stopGeneration }
}
