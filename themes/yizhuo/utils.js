import CONFIG from './config'
import { siteConfig } from '@/lib/config'

export function yzConfig(key, fallback, notionConfig) {
  const defaultVal = fallback !== undefined ? fallback : CONFIG[key]
  return siteConfig(key, defaultVal, notionConfig, CONFIG)
}

export function normalizeText(value) {
  if (Array.isArray(value)) return value.filter(Boolean).join('、')
  if (value === null || value === undefined) return ''
  return String(value).trim()
}

export function normalizeList(value, fallback = []) {
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value)
      if (Array.isArray(parsed)) return parsed
    } catch (_) {
      return value
        .split(/\r?\n|[|；;]/)
        .map(item => item.trim())
        .filter(Boolean)
    }
  }
  return fallback
}

export function normalizeProjects(value, fallback = []) {
  if (Array.isArray(value)) return value
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value)
      if (Array.isArray(parsed)) return parsed
    } catch (_) {
      return fallback
    }
  }
  return fallback
}

export function getPostHref(post) {
  if (!post) return '/'
  if (post.href) return post.href
  if (post.slug) return `/${String(post.slug).replace(/^\//, '')}`
  return '/'
}

export function formatIsoDate(post) {
  if (!post) return ''
  if (post.date?.start_date) return String(post.date.start_date).slice(0, 10)
  if (post.publishDay) {
    const raw = String(post.publishDay).trim()
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10)
    const parsed = new Date(raw)
    if (!Number.isNaN(parsed.getTime())) {
      const y = parsed.getFullYear()
      const m = String(parsed.getMonth() + 1).padStart(2, '0')
      const d = String(parsed.getDate()).padStart(2, '0')
      return `${y}-${m}-${d}`
    }
    return raw
  }
  if (post.publishDate) {
    const parsed = new Date(post.publishDate)
    if (!Number.isNaN(parsed.getTime())) {
      const y = parsed.getFullYear()
      const m = String(parsed.getMonth() + 1).padStart(2, '0')
      const d = String(parsed.getDate()).padStart(2, '0')
      return `${y}-${m}-${d}`
    }
  }
  return ''
}

export function formatMonthDay(post) {
  const iso = formatIsoDate(post)
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso.slice(5)
  return iso
}

export function getPostYear(post) {
  const iso = formatIsoDate(post)
  if (/^\d{4}/.test(iso)) return iso.slice(0, 4)
  if (post?.publishDate) {
    const parsed = new Date(post.publishDate)
    if (!Number.isNaN(parsed.getTime())) return String(parsed.getFullYear())
  }
  return '其他'
}

export function getPostReadTime(post) {
  if (!post) return ''
  if (post.readTime) {
    const num = parseInt(post.readTime, 10)
    if (!Number.isNaN(num) && num > 0) return `${num} 分钟`
  }
  if (post.wordCount && Number(post.wordCount) > 0) {
    const minutes = Math.max(1, Math.round(Number(post.wordCount) / 380))
    return `${minutes} 分钟`
  }
  return ''
}

export function isPostPinned(post, topTag) {
  if (!post) return false
  if (post.top === true || post.isTop === true || Number(post.top) > 0) return true
  const tags = Array.isArray(post.tags) ? post.tags : []
  if (topTag && tags.includes(topTag)) return true
  return tags.includes('置顶')
}

export function decodeContactEmail(rawEmail) {
  if (!rawEmail || typeof rawEmail !== 'string') return ''
  const trimmed = rawEmail.trim()
  if (!trimmed) return ''
  if (trimmed.includes('@')) return trimmed
  try {
    const decoded =
      typeof window !== 'undefined' && typeof window.atob === 'function'
        ? decodeURIComponent(escape(window.atob(trimmed)))
        : Buffer.from(trimmed, 'base64').toString('utf8')
    return decoded.includes('@') ? decoded : ''
  } catch (_) {
    return ''
  }
}

export function buildPreservedUrl(pathname, extraQuery = {}, currentQuery = {}) {
  const params = new URLSearchParams()
  if (currentQuery?.theme) params.set('theme', String(currentQuery.theme))
  if (currentQuery?.mode) params.set('mode', String(currentQuery.mode))
  Object.entries(extraQuery || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      params.set(k, String(v))
    }
  })
  const qs = params.toString()
  return qs ? `${pathname}?${qs}` : pathname
}

export function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function findAboutNavItem(customNav = [], customMenu = []) {
  const candidates = []
  const collect = list => {
    if (!Array.isArray(list)) return
    list.forEach(item => {
      if (!item || item.show === false) return
      candidates.push(item)
      if (Array.isArray(item.subMenus)) collect(item.subMenus)
    })
  }
  collect(customMenu)
  collect(customNav)

  return (
    candidates.find(item => {
      const href = String(item.href || item.to || item.slug || '')
        .split('?')[0]
        .split('#')[0]
        .replace(/\/+$/, '')
        .toLowerCase()
      const name = String(item.name || item.title || '').trim().toLowerCase()
      return (
        href === '/about' ||
        href === 'about' ||
        href.endsWith('/about') ||
        name === '关于' ||
        name === '关于我' ||
        name === 'about'
      )
    }) || null
  )
}

export function highlightKeyword(text, keyword, className = 'yz-mark') {
  const source = String(text || '')
  const query = String(keyword || '').trim()
  if (!source || !query) return source
  const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi')
  const parts = source.split(regex)
  if (parts.length <= 1) return source
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={`${idx}-${part}`} className={className}>
        {part}
      </mark>
    ) : (
      part
    )
  )
}
