<template>
  <ChatRoom
    title="AI 恋爱大师"
    avatar="&#x1F495;"
    avatar-bg="linear-gradient(135deg, #f43f5e, #e11d48)"
    accent="#f43f5e"
    accent-glow="rgba(244,63,94,0.25)"
    welcome-text="我是你的专属恋爱顾问，无论是情感困惑、恋爱技巧还是关系维护，都可以问我"
    sse-url="/ai/love_app/chat/sse"
    :extra-params="{ chatId }"
  />
</template>

<script setup>
import ChatRoom from '../components/ChatRoom.vue'

const chatId = 'love_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8)
</script>
