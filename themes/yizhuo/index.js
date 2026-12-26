import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import AboutPage from './components/AboutPage'
import ArchivePage from './components/ArchivePage'
import ArticleDetail from './components/ArticleDetail'
import ArticleLock from './components/ArticleLock'
import Footer from './components/Footer'
import Header from './components/Header'
import { ArrowEastIcon } from './components/Icons'
import NotFoundPage from './components/NotFoundPage'
import PostItem from './components/PostItem'
import SearchPage from './components/SearchPage'
import CONFIG from './config'
import { Style } from './style'
import { normalizeText, yzConfig } from './utils'

function LayoutBase({ children, customNav = [], customMenu = [], NOTION_CONFIG }) {
  const { isLiteMode } = useGlobal()

  return (
    <div id='theme-yizhuo' className='min-h-screen flex flex-col'>
      <Style />
      {!isLiteMode && (
        <Header
          customNav={customNav}
          customMenu={customMenu}
          NOTION_CONFIG={NOTION_CONFIG}
        />
      )}
      <main className='yz-main flex-1'>{children}</main>
      {!isLiteMode && (
        <Footer
          customNav={customNav}
          customMenu={customMenu}
          NOTION_CONFIG={NOTION_CONFIG}
        />
      )}
    </div>
  )
}

function Pagination({ page = 1, postCount = 0, NOTION_CONFIG }) {
  const router = useRouter()
  const perPage = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const total = Math.ceil(postCount / perPage)
  const current = Number(page) || 1
  const prefix = (router.asPath || '')
    .split('?')[0]
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')

  if (
    total <= 1 ||
    siteConfig('POST_LIST_STYLE', 'page', NOTION_CONFIG) === 'scroll' ||
    router.pathname === '/search'
  ) {
    return null
  }

  return (
    <nav className='yz-pagination' aria-label='文章分页'>
      {current > 1 ? (
        <SmartLink
          href={current === 2 ? prefix || '/' : `${prefix}/page/${current - 1}`}
          className='yz-btn yz-btn-secondary yz-page-btn'>
          ← 上一页
        </SmartLink>
      ) : (
        <span />
      )}

      <span className='yz-mono yz-muted-text'>
        {current} / {total}
      </span>

      {current < total ? (
        <SmartLink
          href={`${prefix}/page/${current + 1}`}
          className='yz-btn yz-btn-secondary yz-page-btn'>
          下一页 →
        </SmartLink>
      ) : (
        <span />
      )}
    </nav>
  )
}

function LayoutPostList(props) {
  const {
    posts = [],
    category,
    tag,
    postCount,
    categoryOptions = [],
    isHome = false,
    yizhuoHomeExcerpts = {},
    NOTION_CONFIG
  } = props

  const safePosts = Array.isArray(posts) ? posts : []
  const safeCategories = Array.isArray(categoryOptions) ? categoryOptions : []
  const topTag = siteConfig('TOP_TAG', '', NOTION_CONFIG)
  const activeCategory = normalizeText(category)
  const activeTag = normalizeText(tag)
  const homeTitle = yzConfig('YIZHUO_HOME_TITLE', '全部笔记', NOTION_CONFIG)
  const heading = activeCategory
    ? activeCategory
    : activeTag
      ? `# ${activeTag}`
      : homeTitle
  const displayCount =
    typeof postCount === 'number' ? postCount : safePosts.length

  return (
    <div className='yz-container yz-section'>
      <div className='yz-list-col'>
        <section aria-label='笔记列表' className='yz-list-section'>
          <div className='yz-list-header'>
            <div className='yz-list-title-group'>
              <h1 className='yz-page-title'>{heading}</h1>
              <span className='yz-mono yz-muted-text'>{displayCount} 篇</span>
            </div>

            {!activeTag && safeCategories.length > 0 && (
              <div
                className='yz-filter-bar'
                role='navigation'
                aria-label='文章分类筛选'>
                <SmartLink
                  href='/'
                  aria-current={!activeCategory ? 'page' : undefined}
                  className={`yz-chip-btn${!activeCategory ? ' is-active' : ''}`}>
                  全部
                </SmartLink>
                {safeCategories.map(c => {
                  const isActive = activeCategory === c.name
                  return (
                    <SmartLink
                      key={c.name}
                      href={`/category/${encodeURIComponent(c.name)}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`yz-chip-btn${isActive ? ' is-active' : ''}`}>
                      {c.name}
                    </SmartLink>
                  )
                })}
              </div>
            )}
          </div>

          <div
            id='posts-wrapper'
            className={isHome ? 'yz-post-list yz-home-list' : 'yz-post-list'}>
            {safePosts.length > 0 ? (
              safePosts.map(post => (
                <PostItem
                  key={post.id || post.slug}
                  post={post}
                  topTag={topTag}
                  opening={isHome ? yizhuoHomeExcerpts[post.id] : undefined}
                />
              ))
            ) : (
              <div className='yz-card yz-empty-card'>
                <p className='yz-empty-title'>暂时没有笔记</p>
                <p className='yz-empty-desc'>
                  当前分类或标签下还没有已发布内容，你可以回到首页查看全部文章。
                </p>
                <SmartLink href='/' className='yz-btn yz-btn-secondary'>
                  返回全部笔记
                </SmartLink>
              </div>
            )}
          </div>

          <Pagination {...props} />

          <div className='yz-list-cta'>
            <SmartLink href='/archive' className='yz-btn yz-btn-secondary yz-archive-cta'>
              <span>
                {displayCount > 0
                  ? `浏览全部 ${displayCount} 篇归档文章`
                  : '浏览文章归档'}
              </span>
              <ArrowEastIcon size={16} />
            </SmartLink>
          </div>
        </section>
      </div>
    </div>
  )
}

const LayoutIndex = props => <LayoutPostList {...props} isHome />

function LayoutSlug(props) {
  const { post, lock, validPassword, NOTION_CONFIG } = props
  const router = useRouter()

  if (lock) {
    const author =
      siteConfig('AUTHOR', '', NOTION_CONFIG) ||
      siteConfig('TITLE', '', NOTION_CONFIG) ||
      '亦琢'
    const homeHref = router?.query?.theme
      ? `/?theme=${encodeURIComponent(String(router.query.theme))}`
      : '/'
    return (
      <ArticleLock
        post={post}
        validPassword={validPassword}
        siteInfo={props.siteInfo}
        author={author}
        homeHref={homeHref}
      />
    )
  }

  if (post?.slug === 'about') {
    return <AboutPage {...props} />
  }

  return <ArticleDetail {...props} />
}

const LayoutAbout = props => <AboutPage {...props} />

const LayoutSearch = props => <SearchPage {...props} />

const LayoutArchive = props => <ArchivePage {...props} />

function TaxonomyIndex({ items = [], type }) {
  const safeItems = Array.isArray(items) ? items : []
  const isTag = type === 'tag'
  return (
    <div className='yz-container yz-section'>
      <div className='yz-list-col yz-taxonomy-stack'>
        <div className='yz-list-header'>
          <div className='yz-list-title-group'>
            <h1 className='yz-page-title'>{isTag ? '全部标签' : '全部分类'}</h1>
            <span className='yz-mono yz-muted-text'>{safeItems.length} 项</span>
          </div>
        </div>

        <div className='yz-card yz-taxonomy-card'>
          {safeItems.length > 0 ? (
            <div className='yz-chip-wrap'>
              {safeItems.map(item => (
                <SmartLink
                  key={item.name}
                  href={`/${type}/${encodeURIComponent(item.name)}`}
                  className='yz-chip-btn'>
                  {isTag ? '# ' : ''}
                  {item.name}
                  {item.count ? ` (${item.count})` : ''}
                </SmartLink>
              ))}
            </div>
          ) : (
            <p className='yz-empty-desc'>暂无{isTag ? '标签' : '分类'}数据。</p>
          )}
        </div>
      </div>
    </div>
  )
}

const LayoutTagIndex = props => (
  <TaxonomyIndex items={props.tagOptions} type='tag' />
)

const LayoutCategoryIndex = props => (
  <TaxonomyIndex items={props.categoryOptions} type='category' />
)

const Layout404 = props => <NotFoundPage {...props} />

export {
  LayoutBase,
  LayoutIndex,
  LayoutPostList,
  LayoutSlug,
  LayoutAbout,
  LayoutSearch,
  LayoutArchive,
  LayoutTagIndex,
  LayoutCategoryIndex,
  Layout404,
  CONFIG as THEME_CONFIG
}
