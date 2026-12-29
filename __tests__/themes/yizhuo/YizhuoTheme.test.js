import { act, fireEvent, render, screen } from '@testing-library/react'
import {
  Layout404,
  LayoutAbout,
  LayoutArchive,
  LayoutBase,
  LayoutIndex,
  LayoutSearch,
  LayoutSlug
} from '@/themes/yizhuo'

const mockRouter = {
  asPath: '/?theme=yizhuo',
  pathname: '/',
  query: { theme: 'yizhuo' },
  push: jest.fn(() => Promise.resolve(true)),
  replace: jest.fn(() => Promise.resolve(true))
}

jest.mock('next/router', () => ({
  useRouter: () => mockRouter
}))

jest.mock('@/lib/global', () => ({
  getGlobalSnapshot: () => ({}),
  useGlobal: () => ({
    isDarkMode: false,
    toggleDarkMode: jest.fn(),
    isLiteMode: false,
    locale: {
      COMMON: {
        PASSWORD_ERROR: '密码不正确，请重试。'
      }
    }
  })
}))

jest.mock('@/components/NotionPage', () => function MockNotionPage() {
  return <div data-testid='notion-page'>Notion 正文内容</div>
})

jest.mock('@/themes/yizhuo/style', () => ({
  Style: () => null
}))

jest.mock('@/components/Comment', () => function MockComment() {
  return <div data-testid='comment-box'>评论组件</div>
})

jest.mock('@/lib/db/SiteDataApi', () => ({
  fetchGlobalAllData: jest.fn()
}))

jest.mock('@/themes/theme', () => ({
  DynamicLayout: props => (
    <div data-testid='dynamic-search-count'>{props.postCount}</div>
  )
}))

const samplePosts = [
  {
    id: 'post-1',
    slug: 'notionnext-garden',
    title: '为什么我用 NotionNext 重构个人数字花园',
    summary: '当笔记工具与发布系统彻底解耦后，写作的阻力消失了。',
    category: '工程随笔',
    tags: ['NotionNext', '置顶'],
    publishDay: '2026-12-18',
    publishDate: new Date('2026-12-18').getTime()
  },
  {
    id: 'post-2',
    slug: 'cjk-typography',
    title: '中文字体排印中的行高、字距与留白哲学',
    summary: '方块字天然拥有较高的视觉密度，建立舒适的呼吸感节奏很关键。',
    category: '排版与设计',
    tags: ['字体排印'],
    publishDay: '2025-12-09',
    publishDate: new Date('2025-12-09').getTime()
  }
]

describe('Yizhuo theme', () => {
  beforeEach(() => {
    mockRouter.push.mockClear()
    mockRouter.replace.mockClear()
  })

  it('uses configured author and bio with the database icon on article pages', () => {
    render(<LayoutSlug post={samplePosts[0]} siteInfo={{ icon: '/database.png' }} NOTION_CONFIG={{ AUTHOR: '作者', BIO: '作者简介' }} />)
    expect(screen.getByText('作者简介')).toBeInTheDocument()
    expect(screen.getByAltText('作者')).toHaveAttribute('src', '/database.png')
  })

  it('prefers an article-specific subtitle and falls back to the database icon', () => {
    render(<LayoutSlug post={samplePosts[0]} siteInfo={{ icon: '/database.png' }} NOTION_CONFIG={{ AUTHOR: '作者', BIO: '简介', YIZHUO_ARTICLE_AUTHOR_SUBTITLE: '专属说明' }} />)
    expect(screen.getByText('专属说明')).toBeInTheDocument()
    expect(screen.getByAltText('作者')).toHaveAttribute('src', '/database.png')
  })

  it('hides About link in Header and Footer when Notion has no about page configured', () => {
    render(
      <LayoutBase customNav={[]} customMenu={null}>
        <div>页面内容</div>
      </LayoutBase>
    )

    expect(screen.getAllByText('首页').length).toBeGreaterThan(0)
    expect(screen.getAllByText('归档').length).toBeGreaterThan(0)
    expect(screen.queryByText('关于')).not.toBeInTheDocument()
    expect(screen.queryByText('关于作者')).not.toBeInTheDocument()
    expect(screen.getByLabelText('搜索文章')).toBeInTheDocument()
  })

  it('shows About link in Header and Footer when Notion configures an about page', () => {
    render(
      <LayoutBase
        customNav={[{ name: '关于', href: '/about', show: true }]}
        customMenu={[]}>
        <div>页面内容</div>
      </LayoutBase>
    )

    expect(screen.getAllByText('关于').length).toBeGreaterThan(0)
    expect(screen.getByText('关于作者')).toBeInTheDocument()
  })

  it('renders Home post list with category filter chips and pinned badge', () => {
    render(
      <LayoutIndex
        posts={samplePosts}
        postCount={2}
        categoryOptions={[
          { name: '工程随笔', count: 1 },
          { name: '排版与设计', count: 1 }
        ]}
      />
    )

    expect(screen.getByText('全部笔记')).toBeInTheDocument()
    expect(screen.getByText('2 篇')).toBeInTheDocument()
    expect(screen.getByText('置顶')).toBeInTheDocument()
    expect(screen.getByText('为什么我用 NotionNext 重构个人数字花园')).toBeInTheDocument()
    expect(screen.getByText('浏览全部 2 篇归档文章')).toBeInTheDocument()
  })

  it('shows the authored summary first and uses the opening for public posts without one', () => {
    render(
      <LayoutIndex
        posts={[
          samplePosts[0],
          { ...samplePosts[1], summary: '  ' },
          { id: 'locked', slug: 'locked', title: '加密文章', password: 'protected' }
        ]}
        yizhuoHomeExcerpts={{
          'post-1': '不需要这段开头',
          'post-2': '公开文章的第一段',
          locked: '受保护的正文'
        }}
      />
    )

    expect(screen.getByText(samplePosts[0].summary)).toBeInTheDocument()
    expect(screen.getByText('公开文章的第一段')).toBeInTheDocument()
    expect(screen.queryByText('不需要这段开头')).not.toBeInTheDocument()
    expect(screen.queryByText('受保护的正文')).not.toBeInTheDocument()
  })

  it('renders About page with hero, colophon, now, and projects sections', () => {
    render(<LayoutAbout post={null} siteInfo={{ icon: '' }} />)

    expect(screen.getByText('关于本站')).toBeInTheDocument()
    expect(screen.getByText('近期在琢磨')).toBeInTheDocument()
    expect(screen.getByText('开源与个人作品')).toBeInTheDocument()
    expect(screen.getByText('阅读近期笔记')).toBeInTheDocument()
  })

  it('supports instant search on string categories without throwing', () => {
    render(
      <LayoutSearch
        allSearchPosts={samplePosts}
        posts={[]}
        keyword=''
        tagOptions={[{ name: 'NotionNext', count: 1 }]}
        categoryOptions={[{ name: '工程随笔', count: 1 }]}
      />
    )

    const input = screen.getByPlaceholderText('输入关键词搜索标题、摘要或标签…')
    fireEvent.change(input, { target: { value: '工程随笔' } })

    expect(screen.getByText('找到 1 篇相关笔记', { exact: false })).toBeInTheDocument()
    expect(screen.getByText('为什么我用 NotionNext 重构个人数字花园')).toBeInTheDocument()

    fireEvent.change(input, { target: { value: '不存在的关键词xyz' } })
    expect(screen.getByText('没有找到匹配的文章')).toBeInTheDocument()
  })

  it('groups archive posts by year and filters by search query', () => {
    render(
      <LayoutArchive
        archivePosts={{
          '2026-12': [samplePosts[0]],
          '2025-12': [samplePosts[1]]
        }}
        posts={samplePosts}
        tagOptions={[
          { name: 'NotionNext', count: 1 },
          { name: '字体排印', count: 1 }
        ]}
      />
    )

    expect(screen.getByText('2026')).toBeInTheDocument()
    expect(screen.getByText('2025')).toBeInTheDocument()

    const searchInput = screen.getByPlaceholderText('输入关键词，如 NotionNext、排印…')
    fireEvent.change(searchInput, { target: { value: '排印' } })
    expect(screen.queryByText('2026')).not.toBeInTheDocument()
    expect(screen.getByText('2025')).toBeInTheDocument()
  })

  it('renders locked article and handles async password rejection', async () => {
    let finish
    const validPassword = jest.fn(
      () => new Promise(resolve => { finish = resolve })
    )
    const { container } = render(
      <LayoutSlug
        post={samplePosts[0]}
        lock
        validPassword={validPassword}
      />
    )

    const input = container.querySelector('#yz-post-password')
    fireEvent.change(input, { target: { value: 'bad-pass' } })
    fireEvent.submit(input.closest('form'))
    await act(async () => finish(false))

    expect(screen.getByRole('alert')).toHaveTextContent('密码不正确，请重试。')
  })

  it('renders 404 page with recent post recommendations', () => {
    render(<Layout404 latestPosts={samplePosts} />)

    expect(screen.getByText('状态码 404')).toBeInTheDocument()
    expect(screen.getByText('此处尚未琢磨成章')).toBeInTheDocument()
    expect(screen.getByText('或者读读最近的几篇笔记')).toBeInTheDocument()
  })

  it('does not crash in pages/search when post.category is a string', () => {
    const SearchPageRoute = require('@/pages/search/index').default
    mockRouter.query = { s: '工程随笔', theme: 'yizhuo' }
    expect(() =>
      render(<SearchPageRoute posts={samplePosts} NOTION_CONFIG={{ THEME: 'yizhuo' }} />)
    ).not.toThrow()
    mockRouter.query = { theme: 'yizhuo' }
  })
})
