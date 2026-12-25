import { getPostBlocks } from '@/lib/db/SiteDataApi'
import { getYizhuoHomeExcerpts } from '@/lib/db/notion/getYizhuoHomeExcerpts'

jest.mock('@/lib/db/SiteDataApi', () => ({
  getPostBlocks: jest.fn()
}))

jest.mock('p-limit', () => () => task => task())

it('reads the first visible body paragraph in page order and skips locked or summarized posts', async () => {
  const posts = [
    { id: 'public', summary: ' ', lastEditedDate: 123 },
    { id: 'summarized', summary: '手写摘要' },
    { id: 'locked', password: 'protected' },
    { id: 'empty' }
  ]
  getPostBlocks.mockImplementation(id => Promise.resolve({
    block: id === 'public' ? {
      later: { value: { type: 'text', properties: { title: [['后面的段落']] } } },
      public: { value: { type: 'page', content: ['heading', 'locked', 'blank', 'opening', 'later'] } },
      heading: { value: { type: 'header', properties: { title: [['小标题']] } } },
      locked: { value: { type: 'text', properties: { title: [['受保护的正文']] } } },
      blank: { value: { type: 'text', properties: { title: [[' ']] } } },
      opening: { value: { type: 'text', properties: { title: [['第一段\n'], ['开头文字', [['b']]]] } } }
    } : {}
  }))

  const excerpts = await getYizhuoHomeExcerpts(posts, posts, 2)

  expect(excerpts).toEqual({ public: '第一段 开头文字' })
  expect(getPostBlocks).toHaveBeenCalledTimes(2)
  expect(getPostBlocks).toHaveBeenCalledWith('public', 'yizhuo-home', { cacheVersion: 123 })
})
