<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as posts } from './posts.data.js'

const categoryOrder = ['接入准备', '业务接口', '报关接口']

const categories = computed(() => {
  const grouped = new Map<string, typeof posts>()
  for (const post of posts) {
    const list = grouped.get(post.category) || []
    list.push(post)
    grouped.set(post.category, list)
  }
  return Array.from(grouped.entries())
    .sort((a, b) => {
      const aIndex = categoryOrder.indexOf(a[0])
      const bIndex = categoryOrder.indexOf(b[0])
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex)
    })
    .map(([name, items]) => ({ name, items }))
})

const allEndpoints = computed(() =>
  posts.flatMap((post) =>
    post.endpoints.map((endpoint) => ({
      ...endpoint,
      title: post.title,
      url: post.url
    }))
  )
)

const featuredEndpoints = computed(() => allEndpoints.value.slice(0, 4))
const endpointCount = computed(() => allEndpoints.value.length)
const guideUrl = computed(
  () => posts.find((post) => post.url.endsWith('/guide'))?.url || withBase('/docs/guide')
)

const openSearch = () => {
  const trigger = document.querySelector<HTMLButtonElement>('#local-search button')
  trigger?.click()
}
</script>

<template>
  <div class="home-shell">
    <section class="hero">
      <div class="hero-backdrop" aria-hidden="true">
        <div class="hero-grid"></div>
        <div class="hero-orb hero-orb-a"></div>
        <div class="hero-orb hero-orb-b"></div>
        <div class="hero-orb hero-orb-c"></div>
      </div>

      <div class="home-container hero-inner">
        <div class="hero-copy">
          <span class="hero-eyebrow">
            <span class="eyebrow-dot"></span>
            Leaderrun Open Platform · 开放平台
          </span>
          <h1>
            立航开放平台
            <span class="hero-gradient">接口文档中心</span>
          </h1>
          <p class="hero-lead">
            统一、稳定、安全的物流与报关开放接口。从签名接入到业务回执，一份文档完成全部对接。
          </p>

          <button class="hero-search" type="button" aria-label="搜索文档" @click="openSearch">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span class="hero-search-placeholder">搜索接口、字段、错误码…</span>
            <span class="hero-search-keys">
              <kbd>Ctrl</kbd>
              <kbd>K</kbd>
            </span>
          </button>
          <p class="hero-search-hint">
            支持全文检索，按 <kbd>/</kbd> 或 <kbd>Ctrl</kbd> + <kbd>K</kbd> 快速唤起
          </p>

          <div class="hero-actions">
            <a class="btn-primary" :href="guideUrl">
              开始接入
              <span aria-hidden="true">→</span>
            </a>
            <a class="btn-ghost" href="#api-catalog">
              浏览接口目录
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div class="hero-stats">
            <div class="stat-item">
              <strong>{{ posts.length }}</strong>
              <span>份文档</span>
            </div>
            <div class="stat-item">
              <strong>{{ endpointCount }}</strong>
              <span>个开放接口</span>
            </div>
            <div class="stat-item">
              <strong>{{ categories.length }}</strong>
              <span>个文档分类</span>
            </div>
          </div>
        </div>

        <div v-if="featuredEndpoints.length" class="hero-panel">
          <div class="panel-head">
            <span class="panel-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="panel-title">open-api · endpoints</span>
            <span class="panel-live"><i></i>LIVE</span>
          </div>
          <div class="panel-list">
            <a
              v-for="(endpoint, index) in featuredEndpoints"
              :key="endpoint.method + endpoint.path"
              class="endpoint-row"
              :href="endpoint.url"
            >
              <span class="endpoint-index">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="method-badge" :class="`method-${endpoint.method.toLowerCase()}`">
                {{ endpoint.method }}
              </span>
              <span class="endpoint-main">
                <code>{{ endpoint.path }}</code>
                <small>{{ endpoint.title }}</small>
              </span>
              <span class="endpoint-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <div class="panel-foot">
            <span>HTTPS · JSON · SHA-256 with RSA</span>
            <span>API v1 / v2</span>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section flow-section">
      <div class="home-container">
        <div class="section-heading">
          <span class="section-eyebrow">GETTING STARTED</span>
          <h2>三步完成接口对接</h2>
          <p>按照对接指南完成签名与鉴权，即可调用立航开放接口并接收业务回执。</p>
        </div>
        <ol class="flow-grid">
          <li class="flow-card">
            <span class="flow-num">01</span>
            <h3>阅读对接指南</h3>
            <p>了解请求规范、日期格式、错误码约定与签名规则，准备好客户代码和密钥。</p>
            <a :href="guideUrl">查看对接指南 <span aria-hidden="true">→</span></a>
          </li>
          <li class="flow-card">
            <span class="flow-num">02</span>
            <h3>生成请求签名</h3>
            <p>按规范拼接请求方法、URL、时间戳、随机串与报文主体，使用私钥完成 SHA-256 with RSA 签名。</p>
            <a :href="`${guideUrl}#签名`">了解签名规则 <span aria-hidden="true">→</span></a>
          </li>
          <li class="flow-card">
            <span class="flow-num">03</span>
            <h3>调用接口并接收回执</h3>
            <p>调用进仓、出仓或报关接口，并通过回调接收各节点业务回执数据。</p>
            <a href="#api-catalog">查看接口目录 <span aria-hidden="true">→</span></a>
          </li>
        </ol>
      </div>
    </section>

    <section id="api-catalog" class="home-section catalog-section">
      <div class="home-container">
        <div class="catalog-header">
          <div class="section-heading">
            <span class="section-eyebrow">API REFERENCE</span>
            <h2>接口目录</h2>
            <p>按业务场景整理的接口文档，点击卡片查看完整报文、字段说明与回执格式。</p>
          </div>
          <button class="catalog-search" type="button" aria-label="搜索文档" @click="openSearch">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span>搜索文档</span>
            <kbd>/</kbd>
          </button>
        </div>

        <div v-for="group in categories" :key="group.name" class="api-group">
          <div class="group-head">
            <h3>{{ group.name }}</h3>
            <span class="group-count">{{ group.items.length }} 篇</span>
          </div>
          <div class="api-grid">
            <a
              v-for="doc in group.items"
              :key="doc.url"
              class="api-card"
              :href="doc.url"
            >
              <div class="card-top">
                <span class="card-index">
                  {{ String(posts.indexOf(doc) + 1).padStart(2, '0') }}
                </span>
                <span v-for="tag in doc.tags" :key="tag.text" class="card-tag" :class="tag.type">
                  {{ tag.text }}
                </span>
              </div>
              <h4 class="card-title">{{ doc.title }}</h4>
              <p class="card-desc">{{ doc.description }}</p>

              <div v-if="doc.endpoints.length" class="card-endpoints">
                <span
                  v-for="endpoint in doc.endpoints"
                  :key="endpoint.method + endpoint.path"
                  class="endpoint-chip"
                >
                  <span class="method-badge" :class="`method-${endpoint.method.toLowerCase()}`">
                    {{ endpoint.method }}
                  </span>
                  <code>{{ endpoint.path }}</code>
                </span>
              </div>
              <div v-else class="card-endpoints">
                <span class="endpoint-chip doc-chip">
                  <span class="doc-chip-dot"></span>
                  {{ doc.category }}
                </span>
              </div>

              <div class="card-foot">
                <span class="card-date">更新于 {{ doc.date }}</span>
                <span class="card-link">查看文档 <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section cta-section">
      <div class="home-container">
        <div class="cta-banner">
          <div>
            <span class="section-eyebrow light">READY TO INTEGRATE</span>
            <h2>从对接指南开始</h2>
            <p>准备好客户代码与密钥，按照签名规范即可调用立航开放接口。</p>
          </div>
          <a class="btn-light" :href="guideUrl">
            阅读对接指南
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-shell {
  width: 100%;
  overflow: hidden;
}

.home-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* 首屏 */
.hero {
  position: relative;
  overflow: hidden;
  background: #0b0a14;
  color: #f5f3ff;
  padding: 88px 0 96px;
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 78%);
}

.hero-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(90px);
  opacity: 0.55;
}

.hero-orb-a {
  width: 520px;
  height: 520px;
  background: #7c3aed;
  top: -220px;
  left: -140px;
}

.hero-orb-b {
  width: 440px;
  height: 440px;
  background: #2563eb;
  top: -60px;
  right: -120px;
  opacity: 0.4;
}

.hero-orb-c {
  width: 360px;
  height: 360px;
  background: #c026d3;
  bottom: -240px;
  left: 38%;
  opacity: 0.28;
}

.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 64px;
  align-items: center;
}

.hero-copy {
  max-width: 620px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d8d0f8;
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #a78bfa;
  box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.18);
}

.hero h1 {
  margin: 26px 0 18px;
  font-size: clamp(40px, 5vw, 62px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.035em;
  color: #ffffff;
}

.hero-gradient {
  display: block;
  background: linear-gradient(100deg, #c4b5fd 0%, #a78bfa 38%, #7dd3fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-lead {
  margin: 0;
  max-width: 540px;
  font-size: 17px;
  line-height: 1.8;
  color: rgba(235, 232, 255, 0.72);
}

.hero-search {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 560px;
  margin-top: 34px;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
  color: #ede9fe;
  cursor: pointer;
  backdrop-filter: blur(12px);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.hero-search:hover {
  border-color: rgba(196, 181, 253, 0.55);
  background: rgba(255, 255, 255, 0.11);
  box-shadow: 0 12px 36px rgba(124, 58, 237, 0.22);
  transform: translateY(-1px);
}

.hero-search svg {
  flex: none;
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  color: #c4b5fd;
}

.hero-search-placeholder {
  flex: 1;
  text-align: left;
  font-size: 15px;
  color: rgba(237, 233, 254, 0.7);
}

.hero-search-keys {
  display: inline-flex;
  gap: 4px;
}

.hero-search-keys kbd,
.hero-search-hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: #e9e4ff;
}

.hero-search-hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: rgba(235, 232, 255, 0.48);
}

.hero-search-hint kbd {
  display: inline-flex;
  height: 20px;
  min-width: 20px;
  padding: 0 5px;
  margin: 0 2px;
  vertical-align: middle;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.btn-primary,
.btn-ghost,
.btn-light {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 46px;
  padding: 0 22px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  box-shadow: 0 12px 28px rgba(109, 40, 217, 0.35);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(109, 40, 217, 0.45);
}

.btn-ghost {
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.05);
  color: #ede9fe;
}

.btn-ghost:hover {
  border-color: rgba(255, 255, 255, 0.34);
  background: rgba(255, 255, 255, 0.09);
  transform: translateY(-2px);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  margin-top: 42px;
  padding-top: 26px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-item {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.stat-item strong {
  font-size: 26px;
  line-height: 1;
  font-weight: 750;
  letter-spacing: -0.03em;
  color: #fff;
}

.stat-item span {
  font-size: 13px;
  color: rgba(235, 232, 255, 0.55);
}

/* 首屏右侧接口面板 */
.hero-panel {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03));
  box-shadow:
    0 30px 80px rgba(4, 2, 16, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  overflow: hidden;
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: rgba(235, 232, 255, 0.55);
}

.panel-dots {
  display: inline-flex;
  gap: 5px;
}

.panel-dots i {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
}

.panel-dots i:first-child {
  background: #f472b6;
}

.panel-dots i:nth-child(2) {
  background: #fbbf24;
}

.panel-dots i:nth-child(3) {
  background: #34d399;
}

.panel-title {
  flex: 1;
}

.panel-live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #6ee7b7;
  letter-spacing: 0.08em;
}

.panel-live i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #34d399;
  box-shadow: 0 0 10px #34d399;
}

.panel-list {
  padding: 10px;
}

.endpoint-row {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 12px;
  border-radius: 12px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.endpoint-row:hover {
  background: rgba(255, 255, 255, 0.07);
}

.endpoint-row + .endpoint-row {
  margin-top: 2px;
}

.endpoint-index {
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  color: rgba(235, 232, 255, 0.34);
}

.method-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.method-post {
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
  border: 1px solid rgba(52, 211, 153, 0.24);
}

.method-get {
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
  border: 1px solid rgba(96, 165, 250, 0.24);
}

.method-put {
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
  border: 1px solid rgba(251, 191, 36, 0.24);
}

.method-delete {
  background: rgba(248, 113, 113, 0.14);
  color: #fca5a5;
  border: 1px solid rgba(248, 113, 113, 0.24);
}

.endpoint-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.endpoint-main code {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: #ede9fe;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.endpoint-main small {
  font-size: 11px;
  color: rgba(235, 232, 255, 0.42);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.endpoint-arrow {
  color: rgba(235, 232, 255, 0.35);
  font-size: 14px;
  transition: transform 0.2s ease, color 0.2s ease;
}

.endpoint-row:hover .endpoint-arrow {
  color: #c4b5fd;
  transform: translate(2px, -2px);
}

.panel-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  color: rgba(235, 232, 255, 0.36);
}

/* 通用区块 */
.home-section {
  padding: 84px 0;
}

.section-eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.section-heading h2 {
  margin: 10px 0 12px;
  font-size: clamp(28px, 3.2vw, 38px);
  line-height: 1.2;
  font-weight: 750;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
}

.section-heading p {
  margin: 0;
  max-width: 620px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.flow-section {
  background: var(--vp-c-bg);
}

.flow-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.flow-card {
  position: relative;
  padding: 28px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.flow-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at 100% 0%, rgba(124, 58, 237, 0.09), transparent 55%);
  pointer-events: none;
}

.flow-card:hover {
  transform: translateY(-4px);
  border-color: rgba(124, 58, 237, 0.32);
  box-shadow: 0 18px 40px rgba(76, 29, 149, 0.1);
}

.flow-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 700;
}

.flow-card h3 {
  margin: 20px 0 10px;
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.flow-card p {
  margin: 0;
  min-height: 76px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.flow-card a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.flow-card a span {
  transition: transform 0.2s ease;
}

.flow-card a:hover span {
  transform: translateX(3px);
}

/* 接口目录 */
.catalog-section {
  background:
    radial-gradient(circle at 12% 0%, rgba(124, 58, 237, 0.055), transparent 34%),
    var(--vp-c-bg-alt);
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
}

.catalog-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 44px;
}

.catalog-search {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 42px;
  padding: 0 12px 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.catalog-search:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.12);
}

.catalog-search svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.catalog-search kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-2);
}

.api-group + .api-group {
  margin-top: 44px;
}

.group-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.group-head h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.group-head::before {
  content: '';
  width: 4px;
  height: 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, #8b5cf6, #6d28d9);
}

.group-count {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.api-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.api-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 250px;
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg);
  text-decoration: none;
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.api-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #8b5cf6, #6d28d9 55%, #38bdf8);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.api-card:hover {
  transform: translateY(-4px);
  border-color: rgba(124, 58, 237, 0.35);
  box-shadow: 0 20px 44px rgba(76, 29, 149, 0.12);
}

.api-card:hover::before {
  opacity: 1;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.card-index {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-3);
  letter-spacing: 0.06em;
}

.card-tag {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.card-title {
  margin: 0 0 10px;
  font-size: 20px;
  line-height: 1.35;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.card-desc {
  margin: 0;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--vp-c-text-2);
}

.card-endpoints {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.endpoint-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  padding: 5px 10px 5px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  background: var(--vp-c-bg-soft);
}

.endpoint-chip .method-badge {
  height: 19px;
  padding: 0 6px;
  font-size: 9px;
}

.endpoint-chip .method-post {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border-color: rgba(16, 185, 129, 0.22);
}

.endpoint-chip .method-get {
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
  border-color: rgba(59, 130, 246, 0.22);
}

.endpoint-chip .method-put {
  background: rgba(245, 158, 11, 0.12);
  color: #d97706;
  border-color: rgba(245, 158, 11, 0.22);
}

.endpoint-chip .method-delete {
  background: rgba(239, 68, 68, 0.12);
  color: #dc2626;
  border-color: rgba(239, 68, 68, 0.22);
}

.endpoint-chip code {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.doc-chip {
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.doc-chip-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--vp-c-brand-2);
}

.card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
}

.card-date {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.card-link span {
  transition: transform 0.2s ease;
}

.api-card:hover .card-link span {
  transform: translateX(4px);
}

/* 底部行动区 */
.cta-section {
  padding-top: 20px;
  background: var(--vp-c-bg-alt);
}

.cta-banner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 44px 48px;
  border-radius: 22px;
  background:
    radial-gradient(circle at 88% 12%, rgba(167, 139, 250, 0.35), transparent 34%),
    linear-gradient(135deg, #191329, #241744 55%, #1a1d46);
  color: #fff;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(30, 20, 70, 0.22);
}

.cta-banner h2 {
  margin: 10px 0 8px;
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: #fff;
}

.cta-banner p {
  margin: 0;
  font-size: 14px;
  color: rgba(237, 233, 254, 0.72);
}

.section-eyebrow.light {
  color: #c4b5fd;
}

.btn-light {
  flex: none;
  background: #fff;
  color: #221642;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.18);
}

.btn-light:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.24);
}

.dark .flow-card,
.dark .api-card {
  background: var(--vp-c-bg-elv);
}

.dark .endpoint-chip .method-post {
  color: #6ee7b7;
}

.dark .endpoint-chip .method-get {
  color: #93c5fd;
}

.dark .endpoint-chip .method-put {
  color: #fcd34d;
}

.dark .endpoint-chip .method-delete {
  color: #fca5a5;
}

@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  .hero-panel {
    max-width: 620px;
  }

  .flow-grid {
    grid-template-columns: 1fr;
  }

  .flow-card p {
    min-height: 0;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 56px 0 64px;
  }

  .home-section {
    padding: 60px 0;
  }

  .home-container {
    padding: 0 18px;
  }

  .api-grid {
    grid-template-columns: 1fr;
  }

  .catalog-header {
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: 32px;
  }

  .catalog-search {
    align-self: stretch;
    justify-content: space-between;
  }

  .cta-banner {
    align-items: flex-start;
    flex-direction: column;
    padding: 32px 26px;
  }

  .hero-search-keys {
    display: none;
  }

  .hero-stats {
    gap: 22px;
  }

  .panel-foot {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
