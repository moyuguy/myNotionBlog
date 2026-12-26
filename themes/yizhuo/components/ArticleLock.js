import Link from 'next/link'
import { useGlobal } from '@/lib/global'
import { useState } from 'react'
import { formatIsoDate, normalizeText } from '../utils'
import { ArrowBackIcon, EyeIcon, EyeOffIcon, KeyIcon, LockIcon, LockOpenIcon } from './Icons'

export function ArticleLock({ post, validPassword, siteInfo, author = '亦琢', homeHref = '/' }) {
  const { locale } = useGlobal()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const displayAuthor = author || '亦琢'
  const avatar = siteInfo?.icon || ''
  const categoryText = normalizeText(post?.category) || '私密随笔'
  const dateText = formatIsoDate(post)

  const handleSubmit = async event => {
    event.preventDefault()
    const trimmed = password.trim()
    if (!trimmed) {
      setErrorMessage('请输入访问密码后再试。')
      return
    }

    setSubmitting(true)
    setErrorMessage('')
    try {
      const ok = await validPassword?.(trimmed)
      if (!ok) {
        setErrorMessage(locale?.COMMON?.PASSWORD_ERROR || '密码不正确，请重试。')
      }
    } catch (_) {
      setErrorMessage(locale?.COMMON?.PASSWORD_ERROR || '密码不正确，请重试。')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='yz-container yz-section'>
      <div className='yz-narrow-col'>
        <div className='yz-back-wrap'>
          <Link href={homeHref} className='yz-back-link'>
            <ArrowBackIcon size={16} />
            <span>返回文章列表</span>
          </Link>
        </div>

        {post && (
          <header className='yz-article-header'>
            <div className='yz-article-meta-row'>
              <span className='yz-chip yz-chip-lock'>
                <LockIcon size={14} />
                <span>{categoryText}</span>
              </span>
              {dateText && <span className='yz-mono yz-muted-text'>{dateText}</span>}
              <span className='yz-mono yz-muted-text'>密码保护文章</span>
            </div>

            <h1 className='yz-article-title'>{post.title}</h1>

            <div className='yz-author-row'>
              {avatar ? (
                <img src={avatar} alt={displayAuthor} className='yz-author-avatar' />
              ) : (
                <span className='yz-author-monogram' aria-hidden='true'>
                  {displayAuthor.slice(0, 1)}
                </span>
              )}
              <div className='yz-author-info'>
                <span className='yz-author-name'>{displayAuthor}</span>
                <span className='yz-author-sub'>仅限持有访问密码的读者阅读</span>
              </div>
            </div>
          </header>
        )}

        <section aria-label='文章密码验证' className='yz-card yz-lock-card'>
          <div className='yz-lock-badge' aria-hidden='true'>
            <LockOpenIcon size={24} />
          </div>

          <div className='yz-lock-copy'>
            <h2>这篇文章已开启密码保护</h2>
            <p>输入作者设置的访问密码即可解锁完整正文（对应 Notion 数据库的 password 字段）。</p>
          </div>

          <form onSubmit={handleSubmit} className='yz-lock-form'>
            <label className='yz-field'>
              <span className='yz-field-label'>访问密码</span>
              <div className='yz-password-wrap'>
                <input
                  id='yz-post-password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder='请输入文章密码…'
                  autoComplete='current-password'
                  className='yz-input yz-password-input'
                />
                <button
                  type='button'
                  aria-label={showPassword ? '隐藏密码' : '显示密码'}
                  onClick={() => setShowPassword(prev => !prev)}
                  className='yz-password-toggle'>
                  {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
                </button>
              </div>
              {errorMessage && (
                <span role='alert' className='yz-field-error'>
                  {errorMessage}
                </span>
              )}
            </label>

            <button
              type='submit'
              disabled={submitting}
              className='yz-btn yz-btn-primary yz-btn-full'>
              <KeyIcon size={16} />
              <span>{submitting ? '正在验证…' : '解锁阅读'}</span>
            </button>
          </form>

          <Link href={homeHref} className='yz-lock-back'>
            返回首页浏览公开文章
          </Link>
        </section>
      </div>
    </div>
  )
}

export default ArticleLock
