<template>
  <div class="chat-room" role="main" :aria-label="`${title} 聊天室`" :style="{ '--chat-accent': accent, '--chat-accent-glow': accentGlow }">
    <header class="chat-header">
      <router-link to="/" class="back-btn" title="返回首页" aria-label="返回首页">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      </router-link>
      <div class="header-avatar" :style="{ background: avatarBg }">{{ avatar }}</div>
      <div class="header-info">
        <h2>{{ title }}</h2>
        <span class="header-status">在线</span>
      </div>
    </header>

    <div class="chat-messages" ref="msgContainer">
      <div v-if="messages.length === 0" class="empty-state">
        <div class="empty-avatar" :style="{ background: avatarBg }">{{ avatar }}</div>
        <p class="empty-title">{{ title }}</p>
        <p class="empty-desc">{{ welcomeText }}</p>
      </div>
      <div
        v-for="msg in messages"
        :key="msg.id"
        :class="['message', msg.role === 'user' ? 'message-user' : 'message-ai']"
      >
        <div
          class="message-avatar"
          :style="msg.role === 'ai' ? { background: avatarBg } : {}"
        >{{ msg.role === 'user' ? '我' : avatar }}</div>
        <div class="message-body">
          <div class="message-content">
            <span v-if="!msg.content && msg.role === 'ai' && isLoading" class="typing-indicator">
              <span></span><span></span><span></span>
            </span>
            <span v-else class="message-text">{{ msg.content }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-input">
      <textarea
        v-model="inputText"
        @keydown.enter.exact.prevent="handleSend"
        @input="autoResize"
        :placeholder="isLoading ? 'AI 回复中...' : '输入消息，Enter 发送，Shift+Enter 换行'"
        :disabled="isLoading"
        ref="inputRef"
      ></textarea>
      <button
        v-if="!isLoading"
        @click="handleSend"
        :disabled="!inputText.trim()"
        class="btn-send"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
      <button v-else @click="stopGeneration" class="btn-stop">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { useChat } from '../composables/useChat'

const props = defineProps({
  title: { type: String, required: true },
  avatar: { type: String, default: 'AI' },
  avatarBg: { type: String, default: '#4f6ef7' },
  welcomeText: { type: String, default: '发送消息开始对话' },
  sseUrl: { type: String, required: true },
  extraParams: { type: Object, default: () => ({}) },
  chunkSeparator: { type: String, default: '' },
  multiBubble: { type: Boolean, default: false },
  transformChunk: { type: Function, default: null },
  accent: { type: String, default: '#4f6ef7' },
  accentGlow: { type: String, default: 'rgba(79,110,247,0.25)' }
})

const { messages, isLoading, sendMessage, stopGeneration } = useChat(
  props.sseUrl,
  props.extraParams,
  {
    chunkSeparator: props.chunkSeparator,
    multiBubble: props.multiBubble,
    transformChunk: props.transformChunk
  }
)

const inputText = ref('')
const msgContainer = ref(null)
const inputRef = ref(null)

function autoResize() {
  const el = inputRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = el.scrollHeight + 'px'
}

function handleSend() {
  const text = inputText.value.trim()
  if (!text || isLoading.value) return
  sendMessage(text)
  inputText.value = ''
  // 发送后重置输入框高度
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.style.height = 'auto'
    }
  })
}

function scrollToBottom() {
  nextTick(() => {
    if (msgContainer.value) {
      msgContainer.value.scrollTop = msgContainer.value.scrollHeight
    }
  })
}

watch(() => messages.value.length, scrollToBottom)

watch(() => messages.value, scrollToBottom, { deep: true })

onMounted(() => {
  inputRef.value?.focus()
})
</script>
