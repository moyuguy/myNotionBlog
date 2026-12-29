import Comment from '@/components/Comment'
import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { hasEnabledComments } from '@/lib/utils/comments'
import { useEffect, useMemo, useState } from 'react'
import {
  formatIsoDate,
  getPostHref,
  getPostReadTime,
  normalizeText,
  yzConfig
} from '../utils'
import { ArrowBackIcon, ChevronRightIcon } from './Icons'

const toAnchorId = id => String(id || '').replace(/-/g, '')

function TocLinks({ items, activeId }) {
  return (
    <nav aria-label='文章目录大纲' className='yz-toc-nav'>
      {items.map(item => {
        const targetId = toAnchorId(item.id)
        const isActive = activeId === targetId
        const indent = Math.max(0, Number(item.indentLevel || 0))
        return (
          <a
            key={item.id}
            href={`#${targetId}`}
            style={indent > 0 ? { paddingLeft: `${10 + indent * 12}px` } : undefined}
            className={`yz-toc-link${isActive ? ' is-active' : ''}`}>
            {item.text}
          </a>
        )
      })}
    </nav>
  )
}

export default function ArticleDetail({
  post,
  prev,
  next,
  siteInfo,
  NOTION_CONFIG
}) {
  const tocItems = useMemo(
    () => (Array.isArray(post?.toc) ? post.toc.filter(item => item?.id && item?.text) : []),
    [post?.toc]
  )
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    if (tocItems.length > 0) {
      setActiveId(toAnchorId(tocItems[0].id))
    } else {
      setActiveId('')
    }
  }, [tocItems])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const updateScrollState = () => {
      const articleEl = document.getElementById('article-wrapper')
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect()
        const total = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.5)
        const scrolled = Math.max(0, -rect.top + window.innerHeight * 0.2)
        const pct = Math.max(0, Math.min(100, Math.round((scrolled / total) * 100)))
        setProgress(pct)
      } else {
        const doc = document.documentElement
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
        const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100)))
        setProgress(pct)
      }

      if (tocItems.length > 0) {
        let current = toAnchorId(tocItems[0].id)
        for (let i = 0; i < tocItems.length; i++) {
          const id = toAnchorId(tocItems[i].id)
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= 136) {
            current = id
          }
        }
        setActiveId(current)
      }
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [tocItems])

  if (!post) {
    return (
      <div className='yz-container yz-section'>
        <div className='yz-reading-loading'>正在加载文章…</div>
      </div>
    )
  }

  const author =
    siteConfig('AUTHOR', '', NOTION_CONFIG) ||
    siteConfig('TITLE', '', NOTION_CONFIG) ||
    '亦琢'
  const authorSubtitle =
    NOTION_CONFIG?.YIZHUO_ARTICLE_AUTHOR_SUBTITLE ||
    NOTION_CONFIG?.BIO ||
    yzConfig('YIZHUO_ARTICLE_AUTHOR_SUBTITLE', '同步自 Notion 工作区', NOTION_CONFIG)
  const avatar = siteInfo?.icon || ''
  const categoryText = normalizeText(post.category)
  const dateText = formatIsoDate(post)
  const readTime = getPostReadTime(post)
  const wordCount =
    post.wordCount && Number(post.wordCount) > 0
      ? `${Number(post.wordCount).toLocaleString('zh-CN')} 字`
      : ''
  const showCover =
    yzConfig('YIZHUO_SHOW_POST_COVER', true, NOTION_CONFIG) &&
    Boolean(post.pageCoverThumbnail || post.pageCover) &&
    post.type !== 'Page'
  const coverUrl = post.pageCoverThumbnail || post.pageCover || ''
  const showComments =
    post.type !== 'Page' &&
    post.comment !== 'Hide' &&
    hasEnabledComments(siteConfig)
  const hasToc = tocItems.length > 0

  return (
    <div className='yz-container yz-section'>
      <div className='yz-back-wrap'>
        <SmartLink href='/' className='yz-back-link'>
          <ArrowBackIcon size={16} />
          <span>返回文章列表</span>
        </SmartLink>
      </div>

      <div className={`yz-article-grid${hasToc ? '' : ' is-single-col'}`}>
        <article className='yz-article-main'>
          <header className='yz-article-header'>
            <div className='yz-article-meta-row'>
              {categoryText && (
                <SmartLink
                  href={`/category/${encodeURIComponent(categoryText)}`}
                  className='yz-chip'>
                  {categoryText}
                </SmartLink>
              )}
              {dateText && <span className='yz-mono yz-muted-text'>{dateText}</span>}
              {(wordCount || readTime) && (
                <span className='yz-mono yz-muted-text'>
                  {wordCount}
                  {wordCount && readTime ? ' · ' : ''}
                  {readTime ? `约 ${readTime}阅读` : ''}
                </span>
              )}
            </div>

            <h1 className='yz-article-title'>{post.title}</h1>

            <div className='yz-author-row'>
              {avatar ? (
                <img src={avatar} alt={author} className='yz-author-avatar' />
              ) : (
                <span className='yz-author-monogram' aria-hidden='true'>
                  {author.slice(0, 1)}
                </span>
              )}
              <div className='yz-author-info'>
                <span className='yz-author-name'>{author}</span>
                <span className='yz-author-sub'>{authorSubtitle}</span>
              </div>
            </div>
          </header>

          {hasToc && (
            <details className='yz-toc-mobile'>
              <summary className='yz-toc-mobile-summary'>
                <span className='yz-toc-mobile-label'>
                  <ChevronRightIcon size={16} className='yz-toc-chevron' />
                  <span>文章目录（{tocItems.length} 节）</span>
                </span>
                <span className='yz-mono yz-toc-progress'>{progress}%</span>
              </summary>
              <div className='yz-toc-mobile-body'>
                <TocLinks items={tocItems} activeId={activeId} />
              </div>
            </details>
          )}

          {showCover && (
            <figure className='yz-article-cover'>
              <img src={coverUrl} alt={post.title} />
            </figure>
          )}

          <div id='article-wrapper' className='yz-prose'>
            <NotionPage post={post} />
          </div>

          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <div className='yz-article-tags' aria-label='文章标签'>
              {post.tags.map(tag => (
                <SmartLink
                  key={tag}
                  href={`/tag/${encodeURIComponent(tag)}`}
                  className='yz-chip'>
                  # {tag}
                </SmartLink>
              ))}
            </div>
          )}

          {(prev || next) && (
            <nav aria-label='上下篇导航' className='yz-adjacent-grid'>
              {prev ? (
                <SmartLink href={getPostHref(prev)} className='yz-card yz-adjacent-card'>
                  <span className='yz-mono yz-muted-text'>← 上一篇</span>
                  <span className='yz-adjacent-title'>{prev.title}</span>
                </SmartLink>
              ) : (
                <div className='yz-adjacent-placeholder' aria-hidden='true' />
              )}

              {next ? (
                <SmartLink
                  href={getPostHref(next)}
                  className='yz-card yz-adjacent-card is-next'>
                  <span className='yz-mono yz-muted-text'>下一篇 →</span>
                  <span className='yz-adjacent-title'>{next.title}</span>
                </SmartLink>
              ) : (
                <div className='yz-adjacent-placeholder' aria-hidden='true' />
              )}
            </nav>
          )}

          {showComments && (
            <section aria-label='评论区' className='yz-comments-section'>
              <div className='yz-comments-head'>
                <h2>读者讨论</h2>
              </div>
              <div className='yz-card yz-comments-card'>
                <Comment frontMatter={post} />
              </div>
            </section>
          )}
        </article>

        {hasToc && (
          <aside className='yz-toc-aside'>
            <div className='yz-toc-card'>
              <div className='yz-toc-card-head'>
                <span>文章目录</span>
                <span className='yz-mono yz-toc-progress'>{progress}%</span>
              </div>
              <TocLinks items={tocItems} activeId={activeId} />
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
