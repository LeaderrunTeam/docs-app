import { createContentLoader } from 'vitepress'

interface Tag {
  type: string
  text: string
}

export interface ApiEndpoint {
  method: string
  path: string
}

export interface ApiDoc {
  title: string
  url: string
  date: string
  sequence: number
  description?: string
  category: string
  tags: Tag[]
  endpoints: ApiEndpoint[]
}

declare const data: ApiDoc[]
export { data }

// 统一把 Frontmatter 中的日期格式化为 YYYY-MM-DD
function formatDate(value: unknown): string {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(String(value))
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toISOString().slice(0, 10)
}

// 从文档正文的“请求方法”一节提取接口方法和路径
function extractEndpoints(src = ''): ApiEndpoint[] {
  const endpoints: ApiEndpoint[] = []
  const pattern = /`(GET|POST|PUT|DELETE|PATCH)`\s*[：:]\s*`([^`]+)`/g
  let matched: RegExpExecArray | null
  while ((matched = pattern.exec(src))) {
    const method = matched[1]
    const path = matched[2]
    const exists = endpoints.some((item) => item.method === method && item.path === path)
    if (!exists) {
      endpoints.push({ method, path })
    }
  }
  return endpoints
}

export default createContentLoader('docs/*.md', {
  includeSrc: true,
  excerpt: true,
  transform(raw): ApiDoc[] {
    return raw
      .map((entry) => {
        const tags = entry.frontmatter.tag || []
        return {
          title: entry.frontmatter.title,
          url: '/openapi' + entry.url,
          date: formatDate(entry.frontmatter.date),
          description: entry.frontmatter.description,
          sequence: entry.frontmatter.sequence,
          category: entry.frontmatter.category || '接口文档',
          tags,
          endpoints: extractEndpoints(entry.src)
        }
      })
      .sort((a, b) => a.sequence - b.sequence)
  }
})
