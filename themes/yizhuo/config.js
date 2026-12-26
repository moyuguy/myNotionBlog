const CONFIG = {
  // 站点导航与页脚
  YIZHUO_SHOW_RSS: true,
  YIZHUO_SHOW_DARK_TOGGLE: true,
  YIZHUO_SHOW_ABOUT_LINK: true,
  YIZHUO_FOOTER_TAGLINE: '基于 NotionNext 构建 · 琢磨文字与技术',
  YIZHUO_ARTICLE_AUTHOR_SUBTITLE: '同步自 Notion 工作区',
  YIZHUO_SHOW_POST_COVER: true,

  // 列表页文案
  YIZHUO_HOME_TITLE: '全部笔记',
  YIZHUO_ARCHIVE_TITLE: '归档与标签索引',
  YIZHUO_SEARCH_TITLE: '站内搜索',

  // 关于页面默认内容（可在 Notion_Config 中通过同名键覆盖，或在 Notion 创建 slug 为 about 的页面）
  YIZHUO_ABOUT_KICKER: '关于',
  YIZHUO_ABOUT_HEADLINE: '',
  YIZHUO_ABOUT_INTRO:
    '在算法推荐与信息流喧嚣的时代，我希望通过这个基于 NotionNext 搭建的个人站点，如切如磋、如琢如磨，沉淀真正经得起时间检验的技术笔记与生活思考。',
  YIZHUO_ABOUT_AVATAR: '',
  YIZHUO_ABOUT_CONTACT_LABEL: '写信给我',
  YIZHUO_ABOUT_NOTES_LABEL: '阅读近期笔记',

  // 关于页面：关于本站卡片
  YIZHUO_ABOUT_COLOPHON_TITLE: '关于本站',
  YIZHUO_ABOUT_COLOPHON_BODY:
    '本站基于开源项目 NotionNext 构建，内容全部托管于 Notion 数据库并通过 Vercel 自动增量更新。主题采用清冽瓷白与深玉青配色，搭配免费开源的思源宋体与思源黑体混排，刻意隐去冗余的侧边栏挂件，只保留最纯粹的阅读体验。',
  YIZHUO_ABOUT_TECH_STACK: [
    'Next.js',
    'Tailwind CSS',
    '思源宋体（开源免费）'
  ],

  // 关于页面：近期在琢磨卡片
  YIZHUO_ABOUT_NOW_TITLE: '近期在琢磨',
  YIZHUO_ABOUT_NOW_ITEMS: [
    '正在打磨这套 NotionNext 中文极简主题的阅读细节与排版体验',
    '持续整理日常技术实践、工具工作流与长期读书卡片',
    '保持慢写作的节奏，记录值得反复回看的思考与笔记'
  ],

  // 关于页面：开源与个人作品卡片
  YIZHUO_ABOUT_PROJECTS_TITLE: '开源与个人作品',
  YIZHUO_ABOUT_PROJECTS: [
    {
      title: '亦琢 · NotionNext 主题',
      tag: '开源主题',
      tone: 'primary',
      description:
        '专为中文长文阅读设计的 NotionNext 极简主题，支持悬浮目录大纲、暗色夜读与自适应排版。',
      href: '/archive'
    },
    {
      title: '个人数字花园与归档索引',
      tag: '知识沉淀',
      tone: 'secondary',
      description:
        '基于 Notion 与自动构建流程维护的个人笔记库，按年份时间轴与主题标签持续沉淀内容。',
      href: '/search'
    }
  ]
}

export default CONFIG
