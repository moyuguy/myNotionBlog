import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import { buildPreservedUrl, normalizeText, yzConfig } from '../utils'
import { SearchIcon, SearchOffIcon } from './Icons'
import PostItem from './PostItem'

function getMatchHint(post, keyword) {
  const q = String(keyword || '').trim().toLowerCase()
  if (!q || !post) return ''
  const titleHit = String(post.title || '').toLowerCase().includes(q)
  const summaryHit = String(post.summary || '').toLowerCase().includes(q)
  const bodyHit = Array.isArray(post.results) && post.results.length > 0
  if (titleHit && (summaryHit || bodyHit)) return '匹配标题与正文'
  if (titleHit) return '匹配标题'
  if (bodyHit) return '匹配正文'
  if (summaryHit) return '匹配摘要'
  const catHit = normalizeText(post.category).toLowerCase().includes(q)
  if (catHit) return '匹配分类'
  return '匹配标签'
}

export default function SearchPage({
  keyword = '',
  posts = [],
  allSearchPosts = null,
  tagOptions = [],
  categoryOptions = [],
  NOTION_CONFIG
}) {
  const router = useRouter()
  const initialKeyword = String(keyword || router?.query?.s || '')
  const [inputValue, setInputValue] = useState(initialKeyword)

  useEffect(() => {
    setInputValue(String(keyword || router?.query?.s || ''))
  }, [keyword, router?.query?.s])

  const topTag = siteConfig('TOP_TAG', '', NOTION_CONFIG)
  const title = yzConfig('YIZHUO_SEARCH_TITLE', '站内搜索', NOTION_CONFIG)

  const hasClientIndex = Array.isArray(allSearchPosts)
  const activeQuery = hasClientIndex ? inputValue.trim() : initialKeyword.trim()

  const { matchedPosts, elapsedMs } = useMemo(() => {
    const start = typeof performance !== 'undefined' ? performance.now() : 0
    if (hasClientIndex) {
      if (!activeQuery) {
        return { matchedPosts: [], elapsedMs: 0 }
      }
      const q = activeQuery.toLowerCase()
      const filtered = allSearchPosts.filter(post => {
        if (!post) return false
        const tagText = Array.isArray(post.tags) ? post.tags.join(' ') : String(post.tags || '')
        const catText = normalizeText(post.category)
        const haystack = `${post.title || ''} ${post.summary || ''} ${tagText} ${catText}`.toLowerCase()
        return haystack.includes(q)
      })
      const ms = typeof performance !== 'undefined' ? Math.max(1, Math.round(performance.now() - start)) : 1
      return { matchedPosts: filtered, elapsedMs: ms }
    }

    const safeList = Array.isArray(posts) ? posts : []
    return { matchedPosts: safeList, elapsedMs: 0 }
  }, [hasClientIndex, activeQuery, allSearchPosts, posts])

  const suggestedQueries = useMemo(() => {
    const list = []
    const seen = new Set()
    const pushName = name => {
      const clean = String(name || '').trim()
      if (!clean || seen.has(clean)) return
      seen.add(clean)
      list.push(clean)
    }
    if (Array.isArray(tagOptions)) {
      tagOptions.slice(0, 4).forEach(t => pushName(t?.name))
    }
    if (list.length < 4 && Array.isArray(categoryOptions)) {
      categoryOptions.slice(0, 4).forEach(c => pushName(c?.name))
    }
    return list.slice(0, 5)
  }, [tagOptions, categoryOptions])

  const triggerSearch = rawQuery => {
    const q = String(rawQuery || '').trim()
    setInputValue(q)
    if (hasClientIndex) {
      const targetUrl = buildPreservedUrl('/search', q ? { s: q } : {}, router.query)
      router.replace(targetUrl, undefined, { shallow: true }).catch(() => {})
    } else if (q) {
      const targetUrl = buildPreservedUrl(`/search/${encodeURIComponent(q)}`, {}, router.query)
      router.push(targetUrl).catch(() => {})
    } else {
      const targetUrl = buildPreservedUrl('/search', {}, router.query)
      router.push(targetUrl).catch(() => {})
    }
  }

  const handleSubmit = event => {
    event.preventDefault()
    triggerSearch(inputValue)
  }

  const showResults = Boolean(activeQuery) && matchedPosts.length > 0
  const showEmpty = Boolean(activeQuery) && matchedPosts.length === 0

  return (
    <div className='yz-container yz-section'>
      <div className='yz-list-col yz-search-stack'>
        <section aria-label='站内搜索' className='yz-search-head-section'>
          <div className='yz-search-title-row'>
            <h1 className='yz-page-title'>{title}</h1>
            {activeQuery ? (
              <span className='yz-mono yz-muted-text'>
                找到 {matchedPosts.length} 篇相关笔记
                {elapsedMs > 0 ? ` · ${elapsedMs} ms` : ''}
              </span>
            ) : (
              hasClientIndex && (
                <span className='yz-mono yz-muted-text'>
                  共收录 {allSearchPosts.length} 篇笔记
                </span>
              )
            )}
          </div>

          <form onSubmit={handleSubmit} className='yz-search-form'>
            <label className='yz-search-input-label'>
              <span className='yz-sr'>搜索文章标题或正文关键词</span>
              <SearchIcon size={18} className='yz-input-icon' />
              <input
                id='yz-search-input'
                type='search'
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder='输入关键词搜索标题、摘要或标签…'
                className='yz-input yz-input-lg yz-input-with-icon'
              />
            </label>
            <button type='submit' className='yz-btn yz-btn-primary yz-search-submit'>
              搜索
            </button>
          </form>

          {suggestedQueries.length > 0 && (
            <div className='yz-quick-queries'>
              <span className='yz-quick-label'>常用检索：</span>
              {suggestedQueries.map(item => {
                const isActive = activeQuery.toLowerCase() === item.toLowerCase()
                return (
                  <button
                    key={item}
                    type='button'
                    onClick={() => triggerSearch(item)}
                    className={`yz-chip-btn${isActive ? ' is-active' : ''}`}>
                    {item}
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {showResults && (
          <section
            id='posts-wrapper'
            aria-label='匹配结果列表'
            className='yz-post-list yz-search-results'>
            {matchedPosts.map(post => (
              <PostItem
                key={post.id || post.slug}
                post={post}
                topTag={topTag}
                keyword={activeQuery}
                matchHint={getMatchHint(post, activeQuery)}
              />
            ))}
          </section>
        )}

        {showEmpty && (
          <section aria-label='暂无搜索结果' className='yz-card yz-empty-card'>
            <div className='yz-empty-icon' aria-hidden='true'>
              <SearchOffIcon size={40} />
            </div>
            <h2 className='yz-empty-title'>没有找到匹配的文章</h2>
            <p className='yz-empty-desc'>
              换一个更简短的关键词试试，或者前往文章归档按年份与标签浏览全部内容。
            </p>
            <div className='yz-empty-actions'>
              <button
                type='button'
                onClick={() => triggerSearch('')}
                className='yz-btn yz-btn-primary'>
                重置搜索词
              </button>
              <SmartLink href='/archive' className='yz-btn yz-btn-secondary'>
                前往文章归档
              </SmartLink>
            </div>
          </section>
        )}

        {!activeQuery && (
          <section aria-label='搜索提示' className='yz-card yz-search-guide-card'>
            <p className='yz-empty-desc'>
              输入关键词即可即时检索站内文章的标题、摘要、分类与标签，或点击上方常用检索标签快速查看。
            </p>
          </section>
        )}
      </div>
    </div>
  )
}
