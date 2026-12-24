import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { resolvePostProps } from '@/lib/db/SiteDataApi'
import { isExport } from '@/lib/utils/buildMode'
import { getQueryParam } from '@/lib/utils'
import { DynamicLayout } from '@/themes/theme'
import { useRouter } from 'next/router'

const isStaticExport = process.env.EXPORT === 'true'

/**
 * 独立关于页面路由
 * 若 Notion 中存在 slug 为 about 的页面则附带正文数据；否则由支持 LayoutAbout 的主题渲染默认关于页
 */
const About = props => {
  const router = useRouter()
  const baseTheme = siteConfig('THEME', BLOG.THEME, props.NOTION_CONFIG)
  const queryTheme =
    router?.query?.theme || getQueryParam(router?.asPath, 'theme')
  const activeTheme = String(queryTheme || baseTheme || '')
    .split(',')[0]
    .trim()
    .toLowerCase()

  if (!props.post && activeTheme !== 'yizhuo') {
    return <DynamicLayout theme={baseTheme} layoutName='Layout404' {...props} />
  }
  return <DynamicLayout theme={baseTheme} layoutName='LayoutAbout' {...props} />
}

export async function getStaticProps({ locale, revalidateReason }) {
  const props = await resolvePostProps({
    prefix: 'about',
    locale,
    from: 'about-page',
    revalidateReason
  })

  return {
    props,
    revalidate:
      isStaticExport || isExport()
        ? undefined
        : siteConfig(
            'NEXT_REVALIDATE_SECOND',
            BLOG.NEXT_REVALIDATE_SECOND,
            props.NOTION_CONFIG
          )
  }
}

export default About
