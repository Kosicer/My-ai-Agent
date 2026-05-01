<template>
  <div class="chat-room">
    <header class="chat-header">
      <router-link to="/" class="back-btn">&larr; 返回</router-link>
      <h2>AI 恋爱大师</h2>
    </header>

    <div class="chat-messages" ref="msgContainer">
      <div
        v-for="msg in messages"
        :key="msg.id"
        :class="['message', msg.role === 'user' ? 'message-user' : 'message-ai']"
      >
        <div class="message-avatar">{{ msg.role === 'user' ? '我' : 'AI' }}</div>
        <div class="message-content">
          <div class="message-text">{{ msg.content }}</div>
          <div v-if="msg.role === 'ai' && !msg.content && isLoading" class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-input">
      <textarea
        v-model="inputText"
        @keydown.enter.exact.prevent="handleSend"
        placeholder="输入消息，Enter 发送，Shift+Enter 换行"
        :disabled="isLoading"
        rows="1"
        ref="inputRef"
      ></textarea>
      <button v-if="!isLoading" @click="handleSend" :disabled="!inputText.trim()">发送</button>
      <button v-else @click="stopGeneration" class="btn-stop">停止</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { useChat } from '../composables/useChat'

const chatId = 'love_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8)
const { messages, isLoading, sendMessage, stopGeneration } = useChat(
  '/ai/love_app/chat/sse',
  { chatId }
)

const inputText = ref('')
const msgContainer = ref(null)
const inputRef = ref(null)

function handleSend() {
  const text = inputText.value.trim()
  if (!text || isLoading.value) return
  sendMessage(text)
  inputText.value = ''
}

watch(
  () => messages.value.length,
  async () => {
    await nextTick()
    if (msgContainer.value) {
      msgContainer.value.scrollTop = msgContainer.value.scrollHeight
    }
  }
)

watch(
  () => messages.value,
  async () => {
    await nextTick()
    if (msgContainer.value) {
      msgContainer.value.scrollTop = msgContainer.value.scrollHeight
    }
  },
  { deep: true }
)

onMounted(() => {
  inputRef.value?.focus()
})
</script>
