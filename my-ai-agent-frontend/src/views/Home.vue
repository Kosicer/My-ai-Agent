<template>
  <div class="home">
    <div class="home-bg-grid"></div>
    <div class="home-bg-glow home-bg-glow--1"></div>
    <div class="home-bg-glow home-bg-glow--2"></div>

    <header class="home-hero">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        SYSTEM ONLINE
      </div>
      <h1 class="hero-title">
        <span class="title-prompt">&gt;_</span>
        <span class="title-text">AI 智能助手</span>
        <span class="title-cursor">|</span>
      </h1>
      <p class="hero-subtitle">
        <span class="subtitle-tag">&lt;module&gt;</span>
        下一代智能对话平台
        <span class="subtitle-tag">&lt;/module&gt;</span>
      </p>
      <p class="hero-desc">选择一个节点，启动神经链路</p>
    </header>

    <nav class="app-grid" aria-label="应用导航">
      <router-link to="/love-app" class="app-card app-card--love">
        <div class="card-border-glow"></div>
        <div class="card-header">
          <span class="card-index">01</span>
          <span class="card-status online">● ONLINE</span>
        </div>
        <div class="card-icon-wrap">
          <span class="card-icon">&#x1F495;</span>
        </div>
        <div class="card-body">
          <h2 class="card-title">AI 恋爱大师</h2>
          <p class="card-desc">基于情感计算与语义分析，为你提供精准恋爱策略</p>
        </div>
        <div class="card-footer">
          <span class="card-tag">#情感计算</span>
          <span class="card-tag">#语义分析</span>
          <span class="card-tag">#策略生成</span>
        </div>
        <div class="card-arrow">&rarr;</div>
      </router-link>

      <router-link to="/agent" class="app-card app-card--agent">
        <div class="card-border-glow"></div>
        <div class="card-header">
          <span class="card-index">02</span>
          <span class="card-status online">● ONLINE</span>
        </div>
        <div class="card-icon-wrap">
          <span class="card-icon">&#x1F916;</span>
        </div>
        <div class="card-body">
          <h2 class="card-title">AI 超级智能体</h2>
          <p class="card-desc">多智能体协作架构，调用工具链完成任意复杂任务</p>
        </div>
        <div class="card-footer">
          <span class="card-tag">#多智能体</span>
          <span class="card-tag">#工具调用</span>
          <span class="card-tag">#自主推理</span>
        </div>
        <div class="card-arrow">&rarr;</div>
      </router-link>
    </nav>

    <footer class="home-footer">
      <span class="footer-text">// v2.0.0 · NEURAL CORE · READY</span>
    </footer>
  </div>
</template>
