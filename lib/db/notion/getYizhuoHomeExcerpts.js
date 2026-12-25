import { getPostBlocks } from '@/lib/db/SiteDataApi'
import { getFullTextContent } from '@/lib/db/notion/getPageContentText'
import { adapterNotionBlockMap } from '@/lib/utils/notion.util'
import { getPublicPostBlockMap, normalizePostId } from '@/lib/utils/publicPost'
import pLimit from 'p-limit'

const TEXT_BLOCK_TYPES = new Set(['text', 'quote', 'bulleted_list', 'numbered_list'])
const EXCERPT_LIMIT = 160

function getOpeningParagraph(post, blockMap) {
  const blocks = blockMap.block || {}
  const root =
    blocks[post.id]?.value ||
    Object.entries(blocks).find(
      ([id]) => normalizePostId(id) === normalizePostId(post.id)
    )?.[1]?.value
  if (!root || root.alive === false) return ''

  for (const id of root.content || []) {
    const block = blocks[id]?.value
    if (!TEXT_BLOCK_TYPES.has(block?.type) || block.alive === false) continue

    const text = getFullTextContent(block.properties?.title).replace(/\s+/g, ' ').trim()
    if (!text) continue

    const characters = Array.from(text)
    return characters.length > EXCERPT_LIMIT
      ? characters.slice(0, EXCERPT_LIMIT).join('').trimEnd() + '…'
      : text
  }
  return ''
}

export async function getYizhuoHomeExcerpts(posts, allPages, concurrency = 5) {
  const limit = pLimit(Number.isSafeInteger(concurrency) && concurrency > 0 ? concurrency : 5)
  const targets = (posts || []).filter(
    post => post?.id && !post.password && !post.summary?.trim()
  )
  const excerpts = await Promise.all(
    targets.map(post => limit(async () => {
      try {
        const blockMap = post.blockMap || adapterNotionBlockMap(
          await getPostBlocks(post.id, 'yizhuo-home', {
            cacheVersion: post.lastEditedDate
          })
        )
        const publicBlocks = getPublicPostBlockMap(post, blockMap, allPages)
        const excerpt = getOpeningParagraph(post, publicBlocks)
        return excerpt ? [post.id, excerpt] : null
      } catch (error) {
        console.warn('[yizhuo] Unable to load article excerpt:', post.id, error?.message)
        return null
      }
    }))
  )
  return Object.fromEntries(excerpts.filter(Boolean))
}
