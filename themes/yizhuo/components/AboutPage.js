import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import {
  decodeContactEmail,
  normalizeList,
  normalizeProjects,
  yzConfig
} from '../utils'
import { EditNoteIcon, MailIcon, ScheduleIcon } from './Icons'

export default function AboutPage({ post, siteInfo, NOTION_CONFIG }) {
  const author =
    siteConfig('AUTHOR', '', NOTION_CONFIG) ||
    siteConfig('TITLE', '', NOTION_CONFIG) ||
    '亦琢'
  const kickerBase = yzConfig('YIZHUO_ABOUT_KICKER', '关于', NOTION_CONFIG)
  const headline =
    yzConfig('YIZHUO_ABOUT_HEADLINE', '', NOTION_CONFIG) ||
    post?.title ||
    `你好，我是${author}。一个相信慢写作与好排版的独立创作者。`
  const intro =
    post?.summary ||
    siteConfig('BIO', '', NOTION_CONFIG) ||
    yzConfig('YIZHUO_ABOUT_INTRO', '', NOTION_CONFIG)
  const avatar =
    yzConfig('YIZHUO_ABOUT_AVATAR', '', NOTION_CONFIG) ||
    post?.pageCoverThumbnail ||
    siteInfo?.icon ||
    ''

  const email = decodeContactEmail(siteConfig('CONTACT_EMAIL', '', NOTION_CONFIG))
  const github = siteConfig('CONTACT_GITHUB', '', NOTION_CONFIG)
  const contactHref = email ? `mailto:${email}` : github || '/archive'
  const contactIsExternal = Boolean(!email && github)
  const contactLabel = email
    ? yzConfig('YIZHUO_ABOUT_CONTACT_LABEL', '写信给我', NOTION_CONFIG)
    : github
      ? '访问 GitHub'
      : '浏览文章归档'
  const notesLabel = yzConfig('YIZHUO_ABOUT_NOTES_LABEL', '阅读近期笔记', NOTION_CONFIG)

  const colophonTitle = yzConfig('YIZHUO_ABOUT_COLOPHON_TITLE', '关于本站', NOTION_CONFIG)
  const colophonBody = yzConfig('YIZHUO_ABOUT_COLOPHON_BODY', '', NOTION_CONFIG)
  const techStack = normalizeList(
    yzConfig('YIZHUO_ABOUT_TECH_STACK', undefined, NOTION_CONFIG),
    ['Next.js', 'Tailwind CSS', '思源宋体（开源免费）']
  )

  const nowTitle = yzConfig('YIZHUO_ABOUT_NOW_TITLE', '近期在琢磨', NOTION_CONFIG)
  const nowItems = normalizeList(
    yzConfig('YIZHUO_ABOUT_NOW_ITEMS', undefined, NOTION_CONFIG),
    []
  )

  const projectsTitle = yzConfig(
    'YIZHUO_ABOUT_PROJECTS_TITLE',
    '开源与个人作品',
    NOTION_CONFIG
  )
  const projects = normalizeProjects(
    yzConfig('YIZHUO_ABOUT_PROJECTS', undefined, NOTION_CONFIG),
    []
  )

  const hasNotionBody = Boolean(post?.blockMap?.block && Object.keys(post.blockMap.block).length > 0)

  return (
    <div className='yz-container yz-section yz-about-stack'>
      <section className='yz-about-hero'>
        <div className='yz-about-avatar-col'>
          {avatar ? (
            <img src={avatar} alt={`${author} 个人肖像`} className='yz-about-portrait' />
          ) : (
            <div className='yz-about-portrait yz-about-monogram' aria-hidden='true'>
              <span>{author.slice(0, 1)}</span>
            </div>
          )}
        </div>

        <div className='yz-about-intro-col'>
          <span className='yz-about-kicker'>
            {kickerBase} · {author}
          </span>
          <h1 className='yz-display-title'>{headline}</h1>
          {intro && <p className='yz-lead-text yz-about-bio'>{intro}</p>}
          <div className='yz-about-actions'>
            {contactIsExternal ? (
              <a
                href={contactHref}
                target='_blank'
                rel='noopener noreferrer'
                className='yz-btn yz-btn-primary'>
                <MailIcon size={16} />
                <span>{contactLabel}</span>
              </a>
            ) : email ? (
              <a href={contactHref} className='yz-btn yz-btn-primary'>
                <MailIcon size={16} />
                <span>{contactLabel}</span>
              </a>
            ) : (
              <SmartLink href={contactHref} className='yz-btn yz-btn-primary'>
                <MailIcon size={16} />
                <span>{contactLabel}</span>
              </SmartLink>
            )}

            <SmartLink href='/' className='yz-btn yz-btn-secondary'>
              <span>{notesLabel}</span>
            </SmartLink>
          </div>
        </div>
      </section>

      {hasNotionBody && (
        <section aria-label='个人介绍正文' className='yz-card yz-about-notion-card'>
          <div id='article-wrapper' className='yz-prose'>
            <NotionPage post={post} />
          </div>
        </section>
      )}

      <section className='yz-about-bento'>
        <article className='yz-card yz-bento-card'>
          <div className='yz-bento-head'>
            <EditNoteIcon size={18} className='yz-icon-primary' />
            <h2>{colophonTitle}</h2>
          </div>
          <p className='yz-bento-body'>{colophonBody}</p>
          {techStack.length > 0 && (
            <div className='yz-bento-tech'>
              {techStack.map((item, idx) => (
                <span key={`${item}-${idx}`} className='yz-mono yz-muted-text'>
                  {idx > 0 ? '· ' : ''}
                  {item}
                </span>
              ))}
            </div>
          )}
        </article>

        <article className='yz-card yz-bento-card yz-bento-shadow'>
          <div className='yz-bento-head'>
            <ScheduleIcon size={18} className='yz-icon-secondary' />
            <h2>{nowTitle}</h2>
          </div>
          <ul className='yz-now-list'>
            {nowItems.map((item, idx) => (
              <li
                key={`${item}-${idx}`}
                className={idx === 0 ? 'yz-now-item is-lead' : 'yz-now-item'}>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      {projects.length > 0 && (
        <section className='yz-about-projects'>
          <h2 className='yz-section-heading'>{projectsTitle}</h2>
          <div className='yz-projects-grid'>
            {projects.map((project, idx) => {
              const isExternal =
                typeof project.href === 'string' &&
                (project.href.startsWith('http://') || project.href.startsWith('https://'))
              const content = (
                <>
                  <div className='yz-project-head'>
                    <h3>{project.title}</h3>
                    {project.tag && (
                      <span
                        className={`yz-mono yz-project-tag${project.tone === 'secondary' ? ' is-secondary' : ''}`}>
                        {project.tag}
                      </span>
                    )}
                  </div>
                  <p className='yz-project-desc'>{project.description}</p>
                </>
              )

              if (isExternal) {
                return (
                  <a
                    key={`${project.title}-${idx}`}
                    href={project.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='yz-card yz-project-card'>
                    {content}
                  </a>
                )
              }

              return (
                <SmartLink
                  key={`${project.title}-${idx}`}
                  href={project.href || '/archive'}
                  className='yz-card yz-project-card'>
                  {content}
                </SmartLink>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
