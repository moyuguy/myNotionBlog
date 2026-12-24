import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { yzConfig } from '../utils'
import { CloseIcon, MenuIcon, MoonIcon, RssIcon, SearchIcon, SunIcon } from './Icons'

function normalizeHref(href) {
  if (!href || typeof href !== 'string') return ''
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
    return href
  }
  const clean = href.split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean || '/'
}

export default function Header({ customNav = [], customMenu = [], NOTION_CONFIG }) {
  const { isDarkMode, toggleDarkMode } = useGlobal()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [router.asPath])

  const brandTitle =
    siteConfig('TITLE', '', NOTION_CONFIG) ||
    siteConfig('AUTHOR', '', NOTION_CONFIG) ||
    '亦琢'
  const showRss =
    yzConfig('YIZHUO_SHOW_RSS', true, NOTION_CONFIG) &&
    siteConfig('ENABLE_RSS', true, NOTION_CONFIG)
  const showDarkToggle = yzConfig('YIZHUO_SHOW_DARK_TOGGLE', true, NOTION_CONFIG)
  const showAboutLink = yzConfig('YIZHUO_SHOW_ABOUT_LINK', true, NOTION_CONFIG)

  const currentPath = normalizeHref(router.asPath || router.pathname || '/')

  const rawCustom =
    siteConfig('CUSTOM_MENU', true, NOTION_CONFIG) &&
    Array.isArray(customMenu) &&
    customMenu.length > 0
      ? customMenu
      : Array.isArray(customNav)
        ? customNav
        : []

  const coreLinks = [
    { name: '首页', href: '/' },
    { name: '归档', href: '/archive' },
    ...(showAboutLink ? [{ name: '关于', href: '/about' }] : [])
  ]

  const seenHrefs = new Set(coreLinks.map(item => normalizeHref(item.href)))
  const seenNames = new Set(coreLinks.map(item => item.name))

  // Flatten and append extra Notion custom menu items without duplicating 首页 / 归档 / 关于 / 搜索
  const extraLinks = []
  rawCustom.forEach(item => {
    if (!item || item.show === false) return
    const href = item.href || item.to
    const name = item.name || item.title
    if (!href || !name) return
    const norm = normalizeHref(href)
    if (norm === '/search' || seenHrefs.has(norm) || seenNames.has(name)) return
    seenHrefs.add(norm)
    seenNames.add(name)
    extraLinks.push({ name, href })
  })

  const navLinks = [...coreLinks, ...extraLinks]

  const isNavActive = href => {
    const target = normalizeHref(href)
    if (target === '/') {
      return (
        currentPath === '/' ||
        currentPath.startsWith('/page/') ||
        currentPath.startsWith('/category')
      )
    }
    if (target === '/archive') {
      return currentPath === '/archive' || currentPath.startsWith('/tag')
    }
    return currentPath === target
  }

  const isSearchActive = currentPath === '/search' || currentPath.startsWith('/search/')
  const darkActive = mounted ? isDarkMode : false

  return (
    <header className='yz-header'>
      <div className='yz-container yz-header-inner'>
        <SmartLink href='/' className='yz-brand'>
          <span>{brandTitle}</span>
        </SmartLink>

        <nav aria-label='主导航' className='yz-nav-desktop'>
          {navLinks.map(item => {
            const active = isNavActive(item.href)
            return (
              <SmartLink
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`yz-nav-link${active ? ' is-active' : ''}`}>
                {item.name}
              </SmartLink>
            )
          })}
        </nav>

        <div className='yz-header-actions'>
          <SmartLink
            href='/search'
            aria-label='搜索文章'
            aria-current={isSearchActive ? 'page' : undefined}
            className={`yz-icon-btn${isSearchActive ? ' is-active' : ''}`}>
            <SearchIcon size={18} />
          </SmartLink>

          {showDarkToggle && (
            <button
              type='button'
              onClick={toggleDarkMode}
              aria-label={darkActive ? '切换到浅色模式' : '切换到深色模式'}
              title={darkActive ? '切换到浅色模式' : '切换到深色模式'}
              className='yz-icon-btn'>
              {darkActive ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
          )}

          {showRss && (
            <a
              href='/rss/feed.xml'
              target='_blank'
              rel='noopener noreferrer'
              className='yz-rss-btn yz-rss-desktop'>
              <RssIcon size={16} />
              <span>RSS 订阅</span>
            </a>
          )}

          <button
            type='button'
            aria-expanded={menuOpen}
            aria-controls='yz-mobile-nav'
            aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
            onClick={() => setMenuOpen(prev => !prev)}
            className='yz-icon-btn yz-mobile-menu-btn'>
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      <nav
        id='yz-mobile-nav'
        aria-label='手机端主导航'
        className={`yz-mobile-drawer${menuOpen ? ' is-open' : ''}`}>
        {navLinks.map(item => {
          const active = isNavActive(item.href)
          return (
            <SmartLink
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              className={`yz-mobile-link${active ? ' is-active' : ''}`}>
              {item.name}
            </SmartLink>
          )
        })}

        {showRss && (
          <div className='yz-mobile-drawer-footer'>
            <a
              href='/rss/feed.xml'
              target='_blank'
              rel='noopener noreferrer'
              className='yz-rss-btn yz-rss-full'>
              <RssIcon size={16} />
              <span>RSS 订阅</span>
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
