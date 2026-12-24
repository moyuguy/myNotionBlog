import SmartLink from '@/components/SmartLink'
import { useMemo, useState } from 'react'
import {
  formatMonthDay,
  getPostHref,
  getPostReadTime,
  getPostYear,
  normalizeText,
  yzConfig
} from '../utils'
import { SearchIcon } from './Icons'

export default function ArchivePage({
  archivePosts = {},
  posts = [],
  tagOptions = [],
  NOTION_CONFIG
}) {
  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('')

  const allPosts = useMemo(() => {
    if (Array.isArray(posts) && posts.length > 0) return posts
    const flattened = []
    if (archivePosts && typeof archivePosts === 'object') {
      Object.values(archivePosts).forEach(group => {
        if (Array.isArray(group)) flattened.push(...group)
      })
    }
    return flattened
  }, [archivePosts, posts])

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allPosts.filter(post => {
      if (!post) return false
      if (selectedTag) {
        const postTags = Array.isArray(post.tags) ? post.tags : []
        if (!postTags.includes(selectedTag)) return false
      }
      if (!q) return true
      const title = String(post.title || '').toLowerCase()
      const summary = String(post.summary || '').toLowerCase()
      const cat = normalizeText(post.category).toLowerCase()
      const tags = Array.isArray(post.tags) ? post.tags.join(' ').toLowerCase() : ''
      return (
        title.includes(q) ||
        summary.includes(q) ||
        cat.includes(q) ||
        tags.includes(q)
      )
    })
  }, [allPosts, query, selectedTag])

  const groupedByYear = useMemo(() => {
    const map = new Map()
    filteredPosts.forEach(post => {
      const year = getPostYear(post)
      if (!map.has(year)) map.set(year, [])
      map.get(year).push(post)
    })
    return Array.from(map.entries()).sort((a, b) => {
      const na = Number(a[0])
      const nb = Number(b[0])
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return nb - na
      return String(b[0]).localeCompare(String(a[0]))
    })
  }, [filteredPosts])

  const title = yzConfig('YIZHUO_ARCHIVE_TITLE', '归档与标签索引', NOTION_CONFIG)
  const totalCount = allPosts.length
  const safeTags = Array.isArray(tagOptions) ? tagOptions : []

  return (
    <div className='yz-container yz-section yz-archive-stack'>
      <section className='yz-archive-header'>
        <div className='yz-archive-intro'>
          <h1 className='yz-display-title'>{title}</h1>
          <p className='yz-lead-text'>
            按年份时间轴与 Notion 标签浏览全部 {totalCount} 篇笔记，支持关键词即时检索。
          </p>
        </div>

        <div className='yz-archive-search-col'>
          <label className='yz-field'>
            <span className='yz-field-label'>检索文章标题或标签</span>
            <div className='yz-input-icon-wrap'>
              <SearchIcon size={17} className='yz-input-icon' />
              <input
                type='search'
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder='输入关键词，如 NotionNext、排印…'
                className='yz-input yz-input-with-icon'
              />
            </div>
          </label>
        </div>
      </section>

      {safeTags.length > 0 && (
        <section aria-label='热门标签' className='yz-tag-cloud-section'>
          <h2 className='yz-section-subhead'>全部标签</h2>
          <div className='yz-chip-wrap'>
            <button
              type='button'
              aria-pressed={!selectedTag}
              onClick={() => setSelectedTag('')}
              className={`yz-chip-btn${!selectedTag ? ' is-active' : ''}`}>
              全部 ({totalCount})
            </button>
            {safeTags.map(tag => {
              const active = selectedTag === tag.name
              return (
                <button
                  key={tag.name}
                  type='button'
                  aria-pressed={active}
                  onClick={() => setSelectedTag(active ? '' : tag.name)}
                  className={`yz-chip-btn${active ? ' is-active' : ''}`}>
                  # {tag.name}
                  {tag.count ? ` (${tag.count})` : ''}
                </button>
              )
            })}
          </div>
        </section>
      )}

      <section aria-label='按年份归档' className='yz-timeline-section'>
        {groupedByYear.length === 0 ? (
          <div className='yz-card yz-empty-card'>
            <p className='yz-empty-title'>没有找到匹配的归档笔记</p>
            <p className='yz-empty-desc'>可以清除搜索词或切换标签重新浏览。</p>
            <button
              type='button'
              onClick={() => {
                setQuery('')
                setSelectedTag('')
              }}
              className='yz-btn yz-btn-primary'>
              重置筛选条件
            </button>
          </div>
        ) : (
          groupedByYear.map(([year, items]) => (
            <div key={year} className='yz-year-group'>
              <div className='yz-year-label'>
                <h2 className='yz-year-heading yz-mono-nums'>{year}</h2>
                <span className='yz-mono yz-muted-text'>{items.length} 篇</span>
              </div>

              <div className='yz-card yz-year-list'>
                {items.map(post => {
                  const category = normalizeText(post.category)
                  const readTime = getPostReadTime(post)
                  return (
                    <SmartLink
                      key={post.id || post.slug}
                      href={getPostHref(post)}
                      className='yz-archive-item'>
                      <div className='yz-archive-item-main'>
                        <span className='yz-mono yz-muted-text yz-archive-date'>
                          {formatMonthDay(post)}
                        </span>
                        <span className='yz-archive-item-title'>{post.title}</span>
                      </div>
                      <div className='yz-archive-item-meta'>
                        {category && (
                          <span className='yz-post-category'>{category}</span>
                        )}
                        {readTime && (
                          <span className='yz-mono yz-muted-text'>{readTime}</span>
                        )}
                      </div>
                    </SmartLink>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  )
}
