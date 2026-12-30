<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import dayjs from 'dayjs'
import { data as posts } from './posts.data.js'

const { frontmatter, page } = useData()
const route = useRoute()

const doc = computed(() => posts.find((post) => post.url === route.path))
const category = computed(() => doc.value?.category || '接口文档')
const endpoints = computed(() => doc.value?.endpoints || [])
const updatedAt = computed(() => {
  // 优先展示文档版本日期，与首页卡片保持一致；缺失时回退到 VitePress 最后更新时间
  const time = frontmatter.value.date || page.value.lastUpdated
  return time ? dayjs(time).format('YYYY-MM-DD') : ''
})
</script>

<template>
  <header class="doc-hero">
    <nav class="doc-crumbs" aria-label="面包屑">
      <a :href="withBase('/')">文档中心</a>
      <span class="crumb-sep" aria-hidden="true">/</span>
      <span>{{ category }}</span>
    </nav>

    <div class="doc-title-row">
      <h1>{{ frontmatter.title }}</h1>
      <span v-for="tag in doc?.tags || []" :key="tag.text" class="doc-tag" :class="tag.type">
        {{ tag.text }}
      </span>
    </div>

    <p v-if="frontmatter.description" class="doc-desc">{{ frontmatter.description }}</p>

    <div class="doc-meta">
      <span class="meta-pill">分类 · {{ category }}</span>
      <span v-if="updatedAt" class="meta-pill">更新于 {{ updatedAt }}</span>
      <span v-if="frontmatter.author" class="meta-pill">维护 · {{ frontmatter.author }}</span>
    </div>

    <div v-if="endpoints.length" class="doc-endpoints">
      <span
        v-for="endpoint in endpoints"
        :key="endpoint.method + endpoint.path"
        class="doc-endpoint"
      >
        <span class="method-badge" :class="`method-${endpoint.method.toLowerCase()}`">
          {{ endpoint.method }}
        </span>
        <code>{{ endpoint.path }}</code>
      </span>
    </div>
  </header>
</template>

<style scoped>
.doc-hero {
  position: relative;
  padding: 6px 0 28px;
  margin-bottom: 36px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.doc-hero::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 120px;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, #8b5cf6, rgba(139, 92, 246, 0));
}

.doc-crumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
}

.doc-crumbs a {
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.doc-crumbs a:hover {
  color: var(--vp-c-brand-1);
}

.crumb-sep {
  color: var(--vp-c-divider);
}

.doc-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.doc-title-row h1 {
  margin: 0;
  font-size: clamp(30px, 4vw, 42px);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--vp-c-text-1);
}

.doc-tag {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.doc-desc {
  margin: 16px 0 0;
  max-width: 780px;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.doc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.doc-endpoints {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.doc-endpoint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 6px 12px 6px 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.doc-endpoint .method-badge {
  height: 21px;
  padding: 0 7px;
  font-size: 10px;
}

.doc-endpoint code {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--vp-c-text-1);
  word-break: break-all;
}
</style>
