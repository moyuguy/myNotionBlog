import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { findAboutNavItem, yzConfig } from '../utils'

export default function Footer({ customNav = [], customMenu = [], NOTION_CONFIG }) {
  const title =
    siteConfig('TITLE', '', NOTION_CONFIG) ||
    siteConfig('AUTHOR', '', NOTION_CONFIG) ||
    '亦琢'
  const tagline =
    siteConfig('DESCRIPTION', '', NOTION_CONFIG) ||
    yzConfig('YIZHUO_FOOTER_TAGLINE', '基于 NotionNext 构建 · 琢磨文字与技术', NOTION_CONFIG)
  const aboutItem = findAboutNavItem(customNav, customMenu)
  const aboutHref = aboutItem?.href || aboutItem?.to || ''
  const showAbout = Boolean(aboutHref) && yzConfig('YIZHUO_SHOW_ABOUT_LINK', true, NOTION_CONFIG)
  const beiAn = siteConfig('BEI_AN', '', NOTION_CONFIG)
  const beiAnLink = siteConfig('BEI_AN_LINK', 'https://beian.miit.gov.cn/', NOTION_CONFIG)
  const year = new Date().getFullYear()

  return (
    <footer className='yz-footer mt-auto shrink-0'>
      <div className='yz-container yz-footer-inner'>
        <div className='yz-footer-left'>
          <span className='yz-footer-brand'>{title}</span>
          <span className='yz-footer-tagline'>{tagline}</span>
        </div>

        <div className='yz-footer-right'>
          <SmartLink href='/archive' className='yz-footer-link'>
            文章归档
          </SmartLink>
          {showAbout && (
            <SmartLink href={aboutHref} className='yz-footer-link'>
              关于作者
            </SmartLink>
          )}
          {beiAn && (
            <a
              href={beiAnLink}
              target='_blank'
              rel='noopener noreferrer'
              className='yz-footer-link yz-mono'>
              {beiAn}
            </a>
          )}
          <span className='yz-footer-copy yz-mono'>
            © {year} {title}
          </span>
        </div>
      </div>
    </footer>
  )
}
