import { ref } from 'vue'
import { sseRequest } from '../api'

export function useChat(sseUrl, extraParams = {}) {
  const messages = ref([])
  const isLoading = ref(false)
  let controller = null

  function sendMessage(text) {
    if (!text.trim() || isLoading.value) return

    messages.value.push({ role: 'user', content: text, id: Date.now() })
    messages.value.push({ role: 'ai', content: '', id: Date.now() + 1 })

    isLoading.value = true

    const params = { message: text, ...extraParams }

    controller = sseRequest(
      sseUrl,
      params,
      (data) => {
        // 通过 messages.value 访问，走 Vue3 Proxy 响应式
        const last = messages.value[messages.value.length - 1]
        if (last && last.role === 'ai') {
          last.content += data
        }
      },
      (err) => {
        const last = messages.value[messages.value.length - 1]
        if (last && last.role === 'ai' && !last.content) {
          last.content = '请求失败，请重试'
        }
        isLoading.value = false
        console.error('SSE error:', err)
      },
      () => {
        isLoading.value = false
      }
    )
  }

  function stopGeneration() {
    controller?.abort()
    isLoading.value = false
  }

  return { messages, isLoading, sendMessage, stopGeneration }
}
