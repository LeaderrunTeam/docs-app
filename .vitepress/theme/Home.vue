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
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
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
    linear-gradient(color-mix(in srgb, var(--vp-c-text-1) 4%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--vp-c-text-1) 4%, transparent) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 35%, var(--vp-c-text-1) 35%, transparent 78%);
}

.hero-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(90px);
  opacity: 0.16;
}

.hero-orb-a {
  width: 520px;
  height: 520px;
  background: var(--vp-c-brand-3);
  top: -220px;
  left: -140px;
}

.hero-orb-b {
  width: 440px;
  height: 440px;
  background: var(--vp-c-brand-2);
  top: -60px;
  right: -120px;
  opacity: 0.12;
}

.hero-orb-c {
  width: 360px;
  height: 360px;
  background: var(--vp-c-brand-1);
  bottom: -240px;
  left: 38%;
  opacity: 0.1;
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
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 0 4px var(--vp-c-brand-soft);
}

.hero h1 {
  margin: 26px 0 18px;
  font-size: clamp(40px, 5vw, 62px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--vp-c-text-1);
}

.hero-gradient {
  display: block;
  color: var(--vp-c-brand-1);
}

.hero-lead {
  margin: 0;
  max-width: 540px;
  font-size: 17px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.hero-search {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 560px;
  margin-top: 34px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.hero-search:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-bg-elv);
  box-shadow: 0 12px 36px color-mix(in srgb, var(--vp-c-brand-1) 18%, transparent);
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
  color: var(--vp-c-brand-1);
}

.hero-search-placeholder {
  flex: 1;
  text-align: left;
  font-size: 15px;
  color: var(--vp-c-text-2);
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
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-1);
}

.hero-search-hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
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
  background: var(--vp-c-brand-1);
  color: var(--vp-c-on-brand);
  box-shadow: 0 12px 28px color-mix(in srgb, var(--vp-c-brand-1) 26%, transparent);
}

.btn-primary:hover {
  transform: translateY(-2px);
  background: var(--vp-c-brand-2);
  box-shadow: 0 16px 34px color-mix(in srgb, var(--vp-c-brand-1) 32%, transparent);
}

.btn-ghost {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.btn-ghost:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-bg-soft);
  transform: translateY(-2px);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  margin-top: 42px;
  padding-top: 26px;
  border-top: 1px solid var(--vp-c-divider);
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
  color: var(--vp-c-text-1);
}

.stat-item span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

/* 首屏右侧接口面板 */
.hero-panel {
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg);
  box-shadow:
    0 30px 80px color-mix(in srgb, var(--vp-c-text-1) 12%, transparent),
    inset 0 1px 0 var(--vp-c-bg-elv);
  overflow: hidden;
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 18px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--vp-c-text-2);
}

.panel-dots {
  display: inline-flex;
  gap: 5px;
}

.panel-dots i {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--vp-c-border);
}

.panel-dots i:first-child {
  background: var(--vp-c-danger-1);
}

.panel-dots i:nth-child(2) {
  background: var(--vp-c-warning-1);
}

.panel-dots i:nth-child(3) {
  background: var(--vp-c-brand-1);
}

.panel-title {
  flex: 1;
}

.panel-live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--vp-c-brand-1);
  letter-spacing: 0.08em;
}

.panel-live i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 10px var(--vp-c-brand-3);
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
  background: var(--vp-c-bg-soft);
}

.endpoint-row + .endpoint-row {
  margin-top: 2px;
}

.endpoint-index {
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  color: var(--vp-c-text-3);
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
  background: var(--api-post-bg);
  color: var(--api-post-fg);
  border: 1px solid var(--api-post-border);
}

.method-get {
  background: var(--api-get-bg);
  color: var(--api-get-fg);
  border: 1px solid var(--api-get-border);
}

.method-put {
  background: var(--api-put-bg);
  color: var(--api-put-fg);
  border: 1px solid var(--api-put-border);
}

.method-delete {
  background: var(--api-delete-bg);
  color: var(--api-delete-fg);
  border: 1px solid var(--api-delete-border);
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
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.endpoint-main small {
  font-size: 11px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.endpoint-arrow {
  color: var(--vp-c-text-3);
  font-size: 14px;
  transition: transform 0.2s ease, color 0.2s ease;
}

.endpoint-row:hover .endpoint-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(2px, -2px);
}

.panel-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 18px;
  border-top: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
  color: var(--vp-c-text-3);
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
  background: radial-gradient(circle at 100% 0%, var(--vp-c-brand-soft), transparent 55%);
  pointer-events: none;
}

.flow-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 18px 40px color-mix(in srgb, var(--vp-c-text-1) 10%, transparent);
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
  background: var(--vp-c-bg-alt);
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
  box-shadow: 0 1px 2px color-mix(in srgb, var(--vp-c-text-1) 5%, transparent);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.catalog-search:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--vp-c-brand-1) 14%, transparent);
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
  background: var(--vp-c-brand-1);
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
  background: var(--vp-c-brand-1);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.api-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 20px 44px color-mix(in srgb, var(--vp-c-text-1) 12%, transparent);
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
  background: var(--api-post-bg);
  color: var(--api-post-fg);
  border-color: var(--api-post-border);
}

.endpoint-chip .method-get {
  background: var(--api-get-bg);
  color: var(--api-get-fg);
  border-color: var(--api-get-border);
}

.endpoint-chip .method-put {
  background: var(--api-put-bg);
  color: var(--api-put-fg);
  border-color: var(--api-put-border);
}

.endpoint-chip .method-delete {
  background: var(--api-delete-bg);
  color: var(--api-delete-fg);
  border-color: var(--api-delete-border);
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
  background: var(--vp-c-brand-1);
  color: var(--vp-c-on-brand);
  overflow: hidden;
  box-shadow: 0 24px 60px color-mix(in srgb, var(--vp-c-text-1) 18%, transparent);
}

.cta-banner h2 {
  margin: 10px 0 8px;
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: var(--vp-c-on-brand);
}

.cta-banner p {
  margin: 0;
  font-size: 14px;
  color: color-mix(in srgb, var(--vp-c-on-brand) 78%, transparent);
}

.section-eyebrow.light {
  color: var(--vp-c-on-brand);
}

.btn-light {
  flex: none;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 10px 26px color-mix(in srgb, var(--vp-c-text-1) 18%, transparent);
}

.btn-light:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px color-mix(in srgb, var(--vp-c-text-1) 24%, transparent);
}

.dark .flow-card,
.dark .api-card {
  background: var(--vp-c-bg-elv);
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
