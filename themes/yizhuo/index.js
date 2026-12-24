import Comment from '@/components/Comment'
import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { uuidToId } from 'notion-utils'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { hasEnabledComments } from '@/lib/utils/comments'
import { Style } from './style'

const CONFIG = {}
const label = value => Array.isArray(value) ? value.join('、') : value || ''
const postHref = post => post?.href || (post?.slug ? `/${post.slug.replace(/^\//, '')}` : '/')

function LayoutBase({ children, customNav = [], customMenu = [] }) {
  const { isDarkMode, toggleDarkMode, isLiteMode } = useGlobal()
  const [menu, setMenu] = useState(false)
  const title = siteConfig('TITLE') || siteConfig('AUTHOR') || '亦琢'
  const configuredNav = siteConfig('CUSTOM_MENU') && customMenu.length ? customMenu : customNav
  const extraNav = Array.isArray(configuredNav) ? configuredNav.filter(item => item?.href && (item?.name || item?.title) && item.show !== false) : []
  return <div id='theme-yizhuo'>
    <Style />
    {!isLiteMode && <header className='yz-header'><div className='yz-header-inner'>
      <SmartLink href='/' className='yz-brand'>{title}</SmartLink>
      <nav aria-label='主导航' className={'yz-nav' + (menu ? ' is-open' : '')} onClick={() => setMenu(false)}>
        <SmartLink href='/'>首页</SmartLink><SmartLink href='/archive'>归档</SmartLink>{extraNav.map(item => <SmartLink key={item.href} href={item.href}>{item.name || item.title}</SmartLink>)}
      </nav>
      <div className='yz-actions'><SmartLink href='/search' aria-label='搜索文章'><i className='fas fa-search' aria-hidden='true' /></SmartLink>
        <button type='button' onClick={toggleDarkMode} aria-label={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}><i className={isDarkMode ? 'far fa-sun' : 'far fa-moon'} aria-hidden='true' /></button>
        <a className='yz-rss' href='/rss/feed.xml'>RSS 订阅</a><button className='yz-menu' type='button' aria-expanded={menu} aria-label='打开导航菜单' onClick={() => setMenu(!menu)}><i className='fas fa-bars' aria-hidden='true' /></button>
      </div>
    </div></header>}
    <main className='yz-main'>{children}</main>
    {!isLiteMode && <footer className='yz-footer'><div><span className='yz-brand'>{title}</span><span>{siteConfig('DESCRIPTION') || siteConfig('BIO')}</span><nav><SmartLink href='/archive'>文章归档</SmartLink></nav><span>© {new Date().getFullYear()} {title}</span></div></footer>}
  </div>
}
function PostRow({ post }) {
  return <article className='yz-post'><div className='yz-meta'><span className='yz-category'>{label(post.category) || '笔记'}</span><time>{post.publishDay || post.date?.start_date || ''}</time></div>
    <h2><SmartLink href={postHref(post)}>{post.title}</SmartLink></h2>{post.summary && <p>{post.summary}</p>}</article>
}
function Pagination({ page = 1, postCount = 0, NOTION_CONFIG }) {
  const router = useRouter()
  const perPage = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const total = Math.ceil(postCount / perPage)
  const current = Number(page) || 1
  const prefix = router.asPath.split('?')[0].replace(/\/page\/\d+\/?$/, '').replace(/\/$/, '')
  if (total <= 1 || siteConfig('POST_LIST_STYLE', 'page', NOTION_CONFIG) === 'scroll' || router.pathname === '/search') return null
  return <nav className='yz-pagination' aria-label='文章分页'>
    {current > 1 ? <SmartLink href={current === 2 ? (prefix || '/') : `${prefix}/page/${current - 1}`}>← 上一页</SmartLink> : <span />}
    <span>{current} / {total}</span>{current < total && <SmartLink href={`${prefix}/page/${current + 1}`}>下一页 →</SmartLink>}
  </nav>
}
function LayoutPostList(props) {
  const { posts = [], category, tag, postCount } = props
  return <section className='yz-column yz-list'><div className='yz-list-title'><h1>{category ? label(category) : tag ? `# ${tag}` : '全部笔记'}</h1>{typeof postCount === 'number' && <span>{postCount} 篇</span>}</div>
    {!category && !tag && <div className='yz-filters'><SmartLink href='/'>全部</SmartLink>{(props.categoryOptions || []).map(c => <SmartLink key={c.name} href={`/category/${encodeURIComponent(c.name)}`}>{c.name}</SmartLink>)}</div>}
    <div id='posts-wrapper'>{posts.length ? posts.map(p => <PostRow key={p.id} post={p} />) : <p className='yz-empty'>暂时没有笔记。</p>}</div>
    <Pagination {...props} /><SmartLink className='yz-more' href='/archive'>浏览文章归档 →</SmartLink>
  </section>
}
const LayoutIndex = LayoutPostList
function SearchForm({ keyword = '' }) {
  const router = useRouter()
  const [value, setValue] = useState(keyword)
  useEffect(() => setValue(keyword), [keyword])
  return <form className='yz-search' onSubmit={e => { e.preventDefault(); const q = value.trim(); router.push(q ? `/search?s=${encodeURIComponent(q)}` : '/search') }}><label className='yz-sr' htmlFor='yz-query'>搜索文章标题、摘要或标签</label><input id='yz-query' value={value} onChange={e => setValue(e.target.value)} placeholder='搜索文章标题、摘要或标签' /><button type='submit'>搜索</button></form>
}
function LayoutSearch(props) { return <section className='yz-column yz-list'><h1>站内搜索</h1><SearchForm keyword={props.keyword} /><div id='posts-wrapper'>{props.keyword ? (props.posts?.length ? props.posts.map(p => <PostRow key={p.id} post={p} />) : <p className='yz-empty'>没有找到相关笔记。</p>) : <p className='yz-empty'>输入关键词，查找笔记。</p>}</div><Pagination {...props} /></section> }
function LayoutArchive({ archivePosts = {}, tagOptions = [] }) {
  return <section className='yz-column yz-list'><h1>归档与标签索引</h1><p className='yz-muted'>按时间与标签浏览笔记。</p><SearchForm /><div className='yz-filters'><SmartLink href='/tag'>全部标签</SmartLink>{(tagOptions || []).map(t => <SmartLink key={t.name} href={`/tag/${encodeURIComponent(t.name)}`}># {t.name}{t.count ? ` (${t.count})` : ''}</SmartLink>)}</div>
    {Object.keys(archivePosts).map(date => <section className='yz-archive' key={date}><h2>{date}</h2>{archivePosts[date].map(p => <div className='yz-archive-row' key={p.id}><time>{p.publishDay}</time><SmartLink href={postHref(p)}>{p.title}</SmartLink></div>)}</section>)}
  </section>
}
function Lock({ validPassword }) {
  const [password, setPassword] = useState(''); const [error, setError] = useState(false); const [show, setShow] = useState(false)
  return <form className='yz-lock' onSubmit={async e => { e.preventDefault(); setError(!(await validPassword(password))) }}><h2>这篇文章已开启密码保护</h2><p>输入访问密码后继续阅读。</p><label htmlFor='yz-password'>访问密码</label><div className='yz-lock-input'><input id='yz-password' type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required /><button type='button' onClick={() => setShow(!show)}>{show ? '隐藏' : '显示'}</button></div><button className='yz-button' type='submit'>解锁阅读</button>{error && <p role='alert'>密码不正确，请重试。</p>}</form>
}
function Toc({ toc }) { if (!toc?.length) return null; return <details className='yz-toc' open><summary>文章目录</summary><nav>{toc.map(item => <a key={item.id} href={`#${uuidToId(item.id)}`} style={{ paddingLeft: `${(item.indentLevel || 0) * 12}px` }}>{item.text}</a>)}</nav></details> }
function LayoutSlug({ post, lock, validPassword, prev, next }) {
  if (!post && !lock) return <div className='yz-column yz-list'>正在加载文章…</div>
  return <div className='yz-article-layout'><article className='yz-column yz-article'><SmartLink className='yz-back' href='/'>← 返回文章列表</SmartLink>{post && <><div className='yz-meta'><span className='yz-category'>{label(post.category)}</span><time>{post.publishDay}</time></div><h1>{post.title}</h1><p className='yz-author'>{siteConfig('AUTHOR')}</p></>}
    {lock ? <Lock validPassword={validPassword} /> : post && <><div className='yz-mobile-toc'><Toc toc={post.toc} /></div><div id='article-wrapper'><NotionPage post={post} /></div>
      {(prev || next) && <nav className='yz-adjacent' aria-label='上下篇文章'>{prev && <SmartLink href={postHref(prev)}>← 上一篇<br />{prev.title}</SmartLink>}{next && <SmartLink href={postHref(next)}>下一篇 →<br />{next.title}</SmartLink>}</nav>}
      {post.type !== 'Page' && post.comment !== 'Hide' && hasEnabledComments(siteConfig) && <section className='yz-comments'><h2>读者讨论</h2><Comment frontMatter={post} /></section>}</>}
    </article>{!lock && post && <aside className='yz-desktop-toc'><Toc toc={post.toc} /></aside>}</div>
}
function Taxonomy({ items = [], type }) { return <section className='yz-column yz-list'><h1>{type === 'tag' ? '全部标签' : '全部分类'}</h1><div className='yz-filters'>{(items || []).map(item => <SmartLink key={item.name} href={`/${type}/${encodeURIComponent(item.name)}`}>{type === 'tag' ? '# ' : ''}{item.name} {item.count ? `(${item.count})` : ''}</SmartLink>)}</div></section> }
const LayoutTagIndex = props => <Taxonomy items={props.tagOptions} type='tag' />
const LayoutCategoryIndex = props => <Taxonomy items={props.categoryOptions} type='category' />
const Layout404 = () => <section className='yz-column yz-notfound'><div>404</div><h1>此处尚未琢磨成章</h1><p>你访问的页面可能已更改或不存在。</p><SmartLink className='yz-button' href='/'>返回博客首页</SmartLink> <SmartLink href='/archive'>浏览文章归档 →</SmartLink></section>
export { LayoutBase, LayoutIndex, LayoutPostList, LayoutSlug, LayoutSearch, LayoutArchive, LayoutTagIndex, LayoutCategoryIndex, Layout404, CONFIG as THEME_CONFIG }
