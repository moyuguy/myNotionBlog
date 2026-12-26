import SmartLink from '@/components/SmartLink'
import {
  formatIsoDate,
  getPostHref,
  getPostReadTime,
  highlightKeyword,
  isPostPinned,
  normalizeText
} from '../utils'

export default function PostItem({ post, topTag, keyword = '', matchHint = '', opening = '' }) {
  if (!post) return null

  const categoryText = normalizeText(post.category) || '笔记'
  const dateText = formatIsoDate(post)
  const readTime = getPostReadTime(post)
  const pinned = isPostPinned(post, topTag)
  const href = getPostHref(post)
  const summary = post.summary?.trim() || (!post.password && opening)

  return (
    <article className='yz-post-row'>
      <SmartLink href={href} className='yz-post-link'>
        <div className='yz-post-meta'>
          <div className='yz-post-meta-left'>
            {pinned && (
              <>
                <span className='yz-badge-pinned'>置顶</span>
                <span className='yz-meta-dot' aria-hidden='true'>
                  ·
                </span>
              </>
            )}
            <span className='yz-post-category'>{categoryText}</span>
            {matchHint && (
              <>
                <span className='yz-meta-dot' aria-hidden='true'>
                  ·
                </span>
                <span className='yz-mono yz-muted-text'>{matchHint}</span>
              </>
            )}
          </div>

          {(dateText || readTime) && (
            <span className='yz-post-date yz-mono'>
              {dateText}
              {dateText && readTime ? ' · ' : ''}
              {readTime}
            </span>
          )}
        </div>

        <h2 className='yz-post-title'>
          {keyword ? highlightKeyword(post.title, keyword, 'yz-mark yz-mark-title') : post.title}
        </h2>

        {summary && (
          <p className='yz-post-summary'>
            {keyword ? highlightKeyword(summary, keyword, 'yz-mark') : summary}
          </p>
        )}
      </SmartLink>
    </article>
  )
}
