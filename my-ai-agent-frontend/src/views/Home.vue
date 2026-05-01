<template>
  <div class="home">
    <div class="home-header">
      <h1>AI 智能助手</h1>
      <p class="home-subtitle">选择一个应用开始体验</p>
    </div>
    <div class="app-list">
      <router-link to="/love-app" class="app-card app-card--love">
        <div class="app-card-icon">
          <span>&#x1F495;</span>
        </div>
        <div class="app-card-body">
          <h2>AI 恋爱大师</h2>
          <p>智能恋爱顾问，为你解答情感困惑</p>
        </div>
        <div class="app-card-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </router-link>
      <router-link to="/agent" class="app-card app-card--agent">
        <div class="app-card-icon">
          <span>&#x1F916;</span>
        </div>
        <div class="app-card-body">
          <h2>AI 超级智能体</h2>
          <p>全能 AI 助手，处理各种复杂任务</p>
        </div>
        <div class="app-card-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </router-link>
    </div>
  </div>
</template>
