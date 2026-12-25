import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { resolvePostProps } from '@/lib/db/SiteDataApi'
import { isExport } from '@/lib/utils/buildMode'
import { DynamicLayout } from '@/themes/theme'

const isStaticExport = process.env.EXPORT === 'true'

/**
 * 独立关于页面路由
 * 仅在 Notion 中已配置并发布 slug 为 about 的页面时展示；未配置时返回 404 隐藏该页面
 */
const About = props => {
  const theme = siteConfig('THEME', BLOG.THEME, props.NOTION_CONFIG)
  if (!props.post) {
    return <DynamicLayout theme={theme} layoutName='Layout404' {...props} />
  }
  return <DynamicLayout theme={theme} layoutName='LayoutAbout' {...props} />
}

export async function getStaticProps({ locale, revalidateReason }) {
  const props = await resolvePostProps({
    prefix: 'about',
    locale,
    from: 'about-page',
    revalidateReason
  })

  const revalidate =
    isStaticExport || isExport()
      ? undefined
      : siteConfig(
          'NEXT_REVALIDATE_SECOND',
          BLOG.NEXT_REVALIDATE_SECOND,
          props.NOTION_CONFIG
        )

  if (!props.post) {
    return {
      notFound: true,
      revalidate
    }
  }

  return {
    props,
    revalidate
  }
}

export default About
