<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { data as posts } from './posts.data.js'

const route = useRoute()

const currentIndex = computed(() => posts.findIndex((post) => post.url === route.path))
const prev = computed(() => (currentIndex.value > 0 ? posts[currentIndex.value - 1] : null))
const next = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < posts.length - 1
    ? posts[currentIndex.value + 1]
    : null
)
</script>

<template>
  <footer class="doc-footer">
    <div class="doc-nav-grid">
      <a v-if="prev" class="doc-nav-card" :href="prev.url">
        <span class="doc-nav-label">← 上一篇</span>
        <strong>{{ prev.title }}</strong>
      </a>
      <span v-else class="doc-nav-placeholder"></span>

      <a v-if="next" class="doc-nav-card next" :href="next.url">
        <span class="doc-nav-label">下一篇 →</span>
        <strong>{{ next.title }}</strong>
      </a>
      <span v-else class="doc-nav-placeholder"></span>
    </div>

    <div class="doc-footer-bottom">
      <a class="back-catalog" :href="withBase('/#api-catalog')">← 返回接口目录</a>
      <span class="doc-footer-brand">Leaderrun OpenAPI</span>
    </div>
  </footer>
</template>

<style scoped>
.doc-footer {
  margin-top: 56px;
  padding-top: 28px;
  border-top: 1px solid var(--vp-c-divider);
}

.doc-nav-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.doc-nav-placeholder {
  min-height: 1px;
}

.doc-nav-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.doc-nav-card.next {
  text-align: right;
  align-items: flex-end;
}

.doc-nav-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 12px 28px color-mix(in srgb, var(--vp-c-text-1) 10%, transparent);
}

.doc-nav-label {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.doc-nav-card strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--vp-c-brand-1);
}

.doc-footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.back-catalog {
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.back-catalog:hover {
  color: var(--vp-c-brand-1);
}

.doc-footer-brand {
  font-family: var(--vp-font-family-mono);
  letter-spacing: 0.04em;
}

@media (max-width: 640px) {
  .doc-nav-grid {
    grid-template-columns: 1fr;
  }

  .doc-nav-card.next {
    text-align: left;
    align-items: flex-start;
  }

  .doc-nav-placeholder {
    display: none;
  }

  .doc-footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
