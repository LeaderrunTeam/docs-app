<script setup lang="ts">
import { withBase } from 'vitepress'

const backHome = () => {
  window.location.href = withBase('/')
}

const openSearch = () => {
  const trigger = document.querySelector<HTMLButtonElement>('#local-search button')
  trigger?.click()
}
</script>

<template>
  <div class="not-found">
    <div class="nf-glow" aria-hidden="true"></div>
    <span class="nf-code">404</span>
    <h1>页面走丢了</h1>
    <p>你访问的文档不存在或已被移动。可以返回文档中心，或使用搜索快速定位接口与字段。</p>
    <div class="nf-actions">
      <button class="nf-btn primary" type="button" @click="backHome">返回首页</button>
      <button class="nf-btn" type="button" @click="openSearch">搜索文档</button>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 62vh;
  padding: 64px 24px;
  text-align: center;
  overflow: hidden;
}

.nf-glow {
  position: absolute;
  width: 420px;
  height: 420px;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.16), transparent 65%);
  filter: blur(20px);
  pointer-events: none;
}

.nf-code {
  position: relative;
  font-size: clamp(84px, 16vw, 150px);
  line-height: 1;
  font-weight: 850;
  letter-spacing: -0.06em;
  background: linear-gradient(135deg, #8b5cf6, #6d28d9 45%, #38bdf8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.not-found h1 {
  position: relative;
  margin: 12px 0 10px;
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.not-found p {
  position: relative;
  margin: 0;
  max-width: 460px;
  font-size: 14px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.nf-actions {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

.nf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 11px;
  background: var(--vp-c-bg);
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.nf-btn:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.nf-btn.primary {
  border-color: transparent;
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  box-shadow: 0 10px 24px rgba(109, 40, 217, 0.28);
}
</style>
