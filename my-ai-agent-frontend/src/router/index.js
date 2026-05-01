import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/love-app',
    name: 'LoveApp',
    component: () => import('../views/LoveApp.vue')
  },
  {
    path: '/agent',
    name: 'AgentApp',
    component: () => import('../views/AgentApp.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
