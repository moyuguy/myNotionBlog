import SmartLink from '@/components/SmartLink'
import { formatIsoDate, getPostHref } from '../utils'
import { FolderOpenIcon, HomeIcon } from './Icons'

export default function NotFoundPage({ latestPosts = [] }) {
  const recommendations = Array.isArray(latestPosts) ? latestPosts.slice(0, 3) : []

  return (
    <div className='yz-container yz-section yz-notfound-shell'>
      <div className='yz-narrow-col'>
        <section aria-label='页面未找到' className='yz-card yz-notfound-card'>
          <div className='yz-notfound-copy'>
            <span className='yz-status-pill yz-mono'>状态码 404</span>
            <div className='yz-notfound-code yz-mono'>404</div>
            <h1 className='yz-notfound-title'>此处尚未琢磨成章</h1>
            <p className='yz-notfound-desc'>
              你访问的页面可能已被归档、更改了链接路径，或尚未从 Notion 工作区同步至此。
            </p>
          </div>

          <div className='yz-notfound-actions'>
            <SmartLink href='/' className='yz-btn yz-btn-primary'>
              <HomeIcon size={16} />
              <span>返回博客首页</span>
            </SmartLink>

            <SmartLink href='/archive' className='yz-btn yz-btn-secondary'>
              <FolderOpenIcon size={16} />
              <span>浏览文章归档</span>
            </SmartLink>
          </div>
        </section>

        {recommendations.length > 0 && (
          <section aria-label='近期推荐阅读' className='yz-notfound-recent'>
            <div className='yz-notfound-recent-head'>
              <h2>或者读读最近的几篇笔记</h2>
              <SmartLink href='/' className='yz-text-link'>
                查看全部
              </SmartLink>
            </div>

            <div className='yz-recent-grid'>
              {recommendations.map(post => (
                <SmartLink
                  key={post.id || post.slug}
                  href={getPostHref(post)}
                  className='yz-card yz-recent-card'>
                  <span className='yz-mono yz-muted-text'>{formatIsoDate(post)}</span>
                  <span className='yz-recent-card-title'>{post.title}</span>
                </SmartLink>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
