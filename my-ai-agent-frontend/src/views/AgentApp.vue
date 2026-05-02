<template>
  <ChatRoom
    title="AI 超级智能体"
    avatar="&#x1F916;"
    avatar-bg="linear-gradient(135deg, #7c3aed, #5b21b6)"
    accent="#7c3aed"
    accent-glow="rgba(124,58,237,0.25)"
    welcome-text="我是全能 AI 助手，可以处理复杂任务、分析问题、提供专业建议"
    sse-url="/ai/manus/chat"
    multi-bubble
    :transform-chunk="formatToolResult"
  />
</template>

<script setup>
import ChatRoom from '../components/ChatRoom.vue'
import { formatToolResult } from '../utils/formatToolResult'
</script>
