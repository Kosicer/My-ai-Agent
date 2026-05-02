import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'AI 智能助手 — 下一代智能对话平台' }
  },
  {
    path: '/love-app',
    name: 'LoveApp',
    component: () => import('../views/LoveApp.vue'),
    meta: { title: 'AI 恋爱大师 — 智能恋爱顾问' }
  },
  {
    path: '/agent',
    name: 'AgentApp',
    component: () => import('../views/AgentApp.vue'),
    meta: { title: 'AI 超级智能体 — 全能 AI 助手' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  document.title = to.meta.title || 'AI 智能助手'
})

export default router
