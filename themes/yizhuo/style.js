/* eslint-disable react/no-unknown-property */
import Head from 'next/head'

/**
 * 亦琢（Yizhuo）主题全局样式
 * 基于 Stitch 的浅色与暗色设计，采用无衬线标题。
 */
export function Style() {
  return (
    <>
      <Head>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin='anonymous'
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400..700&family=Red+Hat+Mono:wght@500&display=swap'
          rel='stylesheet'
        />
      </Head>
      <style jsx global>{`
        #theme-yizhuo {
        /* 浅色模式 Design Tokens */
        --yz-surface: #f8f9ff;
        --yz-surface-lowest: #ffffff;
        --yz-surface-low: #eff4ff;
        --yz-surface-container: #e5eeff;
        --yz-surface-high: #dce9ff;
        --yz-surface-variant: #dbe5e2;
        --yz-card: #ffffff;
        --yz-footer-bg: #eff4ff;
        --yz-toc-bg: #eff4ff;
        --yz-input-bg: #f8f9ff;
        --yz-input-card-bg: #ffffff;
        --yz-rss-bg: #eff4ff;
        --yz-rss-hover-bg: #dbe5e2;
        --yz-callout-bg: #eff4ff;
        --yz-code-bg: #213145;
        --yz-code-fg: #eaf1ff;
        --yz-code-accent: #90d3c8;
        --yz-code-border: #6f7977;

        --yz-on-surface: #0b1c30;
        --yz-on-surface-variant: #3f4947;
        --yz-primary: #00433d;
        --yz-on-primary: #ffffff;
        --yz-primary-container: #0f5c54;
        --yz-on-primary-container: #8fd2c7;
        --yz-secondary: #0051d5;
        --yz-outline: #6f7977;
        --yz-outline-variant: #bec9c6;
        --yz-error: #ba1a1a;

        --yz-font-sans: 'Noto Sans SC', 'Source Han Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
        --yz-font-mono: 'Red Hat Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;

        --yz-ease-state: 150ms ease-out;
        --yz-shadow-sm: 0 1px 2px rgba(11, 28, 48, 0.05);
        --yz-shadow-md: 0 8px 24px rgba(11, 28, 48, 0.08);

        min-height: 100vh;
        min-height: 100dvh;
        display: flex;
        flex-direction: column;
        background-color: var(--yz-surface);
        color: var(--yz-on-surface);
        font-family: var(--yz-font-sans);
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      .dark #theme-yizhuo {
        /* 暗色夜读 Design Tokens */
        --yz-surface: #031427;
        --yz-surface-lowest: #000f21;
        --yz-surface-low: #0b1c30;
        --yz-surface-container: #102034;
        --yz-surface-high: #1b2b3f;
        --yz-surface-variant: #3f4947;
        --yz-card: #0b1c30;
        --yz-footer-bg: #000f21;
        --yz-toc-bg: #0b1c30;
        --yz-input-bg: #000f21;
        --yz-input-card-bg: #0b1c30;
        --yz-rss-bg: #102034;
        --yz-rss-hover-bg: #1b2b3f;
        --yz-callout-bg: #102034;
        --yz-code-bg: #000f21;
        --yz-code-fg: #d3e4fe;
        --yz-code-accent: #90d3c8;
        --yz-code-border: #3f4947;

        --yz-on-surface: #d3e4fe;
        --yz-on-surface-variant: #bec9c6;
        --yz-primary: #90d3c8;
        --yz-on-primary: #003732;
        --yz-primary-container: #0f5c54;
        --yz-on-primary-container: #8fd2c7;
        --yz-secondary: #b4c5ff;
        --yz-outline: #899390;
        --yz-outline-variant: #3f4947;
        --yz-error: #ffb4ab;

        --yz-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.28);
        --yz-shadow-md: 0 10px 28px rgba(0, 0, 0, 0.36);
      }

      html,
      body,
      #__next {
        min-height: 100%;
      }

      html,
      body {
        background-color: #f8f9ff;
      }

      html.dark,
      html.dark body {
        background-color: #031427;
      }

      #theme-yizhuo * {
        box-sizing: border-box;
      }

      #theme-yizhuo ::selection {
        background: var(--yz-surface-variant);
        color: var(--yz-primary);
      }

      .dark #theme-yizhuo ::selection {
        background: var(--yz-surface-high);
        color: var(--yz-primary);
      }

      #theme-yizhuo a {
        color: inherit;
        text-decoration: none;
      }

      #theme-yizhuo button,
      #theme-yizhuo input,
      #theme-yizhuo textarea,
      #theme-yizhuo select {
        font-family: inherit;
      }

      #theme-yizhuo button {
        cursor: pointer;
      }

      #theme-yizhuo :focus-visible {
        outline: 2px solid var(--yz-primary);
        outline-offset: 2px;
      }

      #theme-yizhuo .yz-icon {
        display: inline-block;
        flex-shrink: 0;
        vertical-align: middle;
      }

      #theme-yizhuo .yz-icon-primary {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-icon-secondary {
        color: var(--yz-secondary);
      }

      #theme-yizhuo .yz-sr {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      /* 字体与基础语义类 */
      #theme-yizhuo .yz-mono {
        font-family: var(--yz-font-mono);
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }

      #theme-yizhuo .yz-mono-nums {
        font-variant-numeric: tabular-nums;
      }

      #theme-yizhuo .yz-muted-text {
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-main {
        flex: 1 0 auto;
        width: 100%;
        display: flex;
        flex-direction: column;
      }

      #theme-yizhuo .yz-container {
        width: 100%;
        max-width: 1152px;
        margin: 0 auto;
        padding-left: 32px;
        padding-right: 32px;
      }

      #theme-yizhuo .yz-section {
        padding-top: 56px;
        padding-bottom: 56px;
      }

      #theme-yizhuo .yz-list-col {
        width: 100%;
        margin: 0 auto;
      }

      #theme-yizhuo .yz-narrow-col {
        width: 100%;
        max-width: 768px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      #theme-yizhuo .yz-display-title {
        font-family: var(--yz-font-sans);
        font-size: 40px;
        line-height: 48px;
        letter-spacing: -0.02em;
        font-weight: 700;
        color: var(--yz-on-surface);
        margin: 0;
        text-wrap: balance;
      }

      #theme-yizhuo .yz-page-title {
        font-family: var(--yz-font-sans);
        font-size: 32px;
        line-height: 40px;
        letter-spacing: -0.02em;
        font-weight: 700;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-section-heading {
        font-family: var(--yz-font-sans);
        font-size: 24px;
        line-height: 32px;
        font-weight: 650;
        letter-spacing: -0.012em;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-section-subhead {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-lead-text {
        font-size: 17px;
        line-height: 30px;
        letter-spacing: 0.1px;
        color: var(--yz-on-surface-variant);
        margin: 0;
      }

      /* 共享组件：按钮、卡片、芯片、输入框 */
      #theme-yizhuo .yz-card {
        border-radius: 12px;
        background-color: var(--yz-card);
        border: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 8px 24px;
        border-radius: 8px;
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.1px;
        font-weight: 500;
        transition:
          background-color var(--yz-ease-state),
          color var(--yz-ease-state),
          border-color var(--yz-ease-state);
        white-space: nowrap;
      }

      #theme-yizhuo .yz-btn-primary {
        border: 1px solid transparent;
        background-color: var(--yz-primary);
        color: var(--yz-on-primary);
      }

      #theme-yizhuo .yz-btn-primary:hover {
        background-color: var(--yz-primary-container);
        color: var(--yz-on-primary);
      }

      .dark #theme-yizhuo .yz-btn-primary:hover {
        color: var(--yz-on-primary-container);
      }

      #theme-yizhuo .yz-btn-primary:disabled {
        opacity: 0.65;
        cursor: not-allowed;
      }

      #theme-yizhuo .yz-btn-secondary {
        border: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-card);
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-btn-secondary:hover {
        background-color: var(--yz-surface-low);
      }

      .dark #theme-yizhuo .yz-btn-secondary:hover {
        background-color: var(--yz-surface-high);
      }

      #theme-yizhuo .yz-btn-full {
        width: 100%;
      }

      #theme-yizhuo .yz-chip,
      #theme-yizhuo .yz-chip-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 16px;
        border-radius: 9999px;
        background-color: var(--yz-surface-container);
        color: var(--yz-on-surface-variant);
        border: 1px solid var(--yz-outline-variant);
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        white-space: nowrap;
        flex-shrink: 0;
        transition:
          background-color var(--yz-ease-state),
          color var(--yz-ease-state),
          border-color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-chip-btn:hover,
      #theme-yizhuo a.yz-chip:hover {
        background-color: var(--yz-surface-high);
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-chip-btn.is-active {
        background-color: var(--yz-primary);
        color: var(--yz-on-primary);
        border-color: var(--yz-primary);
      }

      #theme-yizhuo .yz-chip-lock {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      #theme-yizhuo .yz-field-label {
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-input {
        width: 100%;
        min-width: 0;
        border-radius: 8px;
        border: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-input-card-bg);
        padding: 9px 16px;
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface);
        transition:
          border-color var(--yz-ease-state),
          box-shadow var(--yz-ease-state);
      }

      #theme-yizhuo .yz-input::placeholder {
        color: var(--yz-on-surface-variant);
        opacity: 0.85;
      }

      #theme-yizhuo .yz-input:focus {
        outline: none;
        border-color: var(--yz-primary);
        box-shadow: 0 0 0 1px var(--yz-primary);
      }

      #theme-yizhuo .yz-input-lg {
        font-size: 17px;
        line-height: 28px;
        padding-top: 9px;
        padding-bottom: 9px;
      }

      #theme-yizhuo .yz-input-icon-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }

      #theme-yizhuo .yz-input-icon {
        position: absolute;
        left: 14px;
        color: var(--yz-on-surface-variant);
        pointer-events: none;
      }

      #theme-yizhuo .yz-input-with-icon {
        padding-left: 42px;
      }

      #theme-yizhuo .yz-mark {
        background-color: var(--yz-surface-high);
        color: var(--yz-on-surface);
        padding: 0 4px;
        border-radius: 4px;
      }

      #theme-yizhuo .yz-mark-title {
        color: var(--yz-primary);
      }

      /* 顶部导航栏 */
      #theme-yizhuo .yz-header {
        position: sticky;
        top: var(--tangly-matrix-bar-offset, 0px);
        z-index: 30;
        background-color: var(--yz-surface);
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-header-inner {
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
      }

      #theme-yizhuo .yz-brand {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        transition: color var(--yz-ease-state);
        white-space: nowrap;
      }

      #theme-yizhuo .yz-brand:hover {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-nav-desktop {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        gap: 32px;
      }

      #theme-yizhuo .yz-nav-link {
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.1px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
        padding: 4px 0;
        border-bottom: 2px solid transparent;
        transition:
          color var(--yz-ease-state),
          border-color var(--yz-ease-state);
        white-space: nowrap;
      }

      #theme-yizhuo .yz-nav-link:hover {
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-nav-link.is-active {
        color: var(--yz-primary);
        border-bottom-color: var(--yz-primary);
      }

      #theme-yizhuo .yz-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      #theme-yizhuo .yz-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 9999px;
        border: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-card);
        color: var(--yz-on-surface);
        transition:
          background-color var(--yz-ease-state),
          border-color var(--yz-ease-state),
          color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-icon-btn:hover,
      #theme-yizhuo .yz-icon-btn.is-active {
        background-color: var(--yz-surface-low);
        color: var(--yz-primary);
      }

      .dark #theme-yizhuo .yz-icon-btn:hover,
      .dark #theme-yizhuo .yz-icon-btn.is-active {
        background-color: var(--yz-surface-high);
      }

      #theme-yizhuo .yz-rss-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 8px;
        background-color: var(--yz-rss-bg);
        color: var(--yz-primary);
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.1px;
        font-weight: 500;
        transition: background-color var(--yz-ease-state);
        white-space: nowrap;
      }

      #theme-yizhuo .yz-rss-btn:hover {
        background-color: var(--yz-rss-hover-bg);
      }

      #theme-yizhuo .yz-rss-full {
        width: 100%;
      }

      #theme-yizhuo .yz-mobile-menu-btn {
        display: none;
      }

      #theme-yizhuo .yz-mobile-drawer {
        display: none;
        flex-direction: column;
        flex-wrap: nowrap;
        gap: 8px;
        border-top: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-card);
        padding: 16px;
      }

      #theme-yizhuo .yz-mobile-drawer.is-open {
        display: flex;
      }

      #theme-yizhuo .yz-mobile-link {
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
        padding: 6px 0 6px 10px;
        border-left: 2px solid transparent;
      }

      #theme-yizhuo .yz-mobile-link.is-active {
        color: var(--yz-primary);
        border-left-color: var(--yz-primary);
      }

      #theme-yizhuo .yz-mobile-drawer-footer {
        padding-top: 10px;
        margin-top: 4px;
        border-top: 1px solid var(--yz-outline-variant);
      }

      /* 首页与文章列表 */
      #theme-yizhuo .yz-list-section {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      #theme-yizhuo .yz-list-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-list-title-group {
        display: flex;
        align-items: baseline;
        gap: 10px;
      }

      #theme-yizhuo .yz-filter-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      #theme-yizhuo .yz-post-list {
        display: flex;
        flex-direction: column;
      }

      #theme-yizhuo .yz-post-row {
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-post-row:last-child {
        border-bottom: 0;
      }

      #theme-yizhuo .yz-post-link {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 24px 0;
        transition: color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-post-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      #theme-yizhuo .yz-post-meta-left {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex-wrap: wrap;
      }

      #theme-yizhuo .yz-badge-pinned {
        font-size: 12px;
        line-height: 16px;
        font-weight: 500;
        color: var(--yz-secondary);
      }

      #theme-yizhuo .yz-meta-dot {
        font-family: var(--yz-font-mono);
        font-size: 12px;
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-post-category {
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-post-date {
        color: var(--yz-on-surface-variant);
        white-space: nowrap;
        flex-shrink: 0;
      }

      #theme-yizhuo .yz-post-title {
        font-family: var(--yz-font-sans);
        font-size: 24px;
        line-height: 33px;
        font-weight: 650;
        letter-spacing: -0.015em;
        color: var(--yz-on-surface);
        margin: 0;
        transition: color var(--yz-ease-state);
        text-wrap: balance;
      }

      #theme-yizhuo .yz-post-link:hover .yz-post-title {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-post-summary {
        font-size: 15px;
        line-height: 24px;
        letter-spacing: 0.1px;
        color: var(--yz-on-surface-variant);
        margin: 2px 0 0;
        max-width: 65ch;
      }

      #theme-yizhuo .yz-home-list .yz-post-link {
        gap: 4px;
      }

      #theme-yizhuo .yz-home-list .yz-post-summary {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        overflow-wrap: anywhere;
        margin: 0;
      }

      #theme-yizhuo .yz-pagination {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-top: 12px;
        border-top: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-page-btn {
        padding: 7px 16px;
      }

      #theme-yizhuo .yz-list-cta {
        display: flex;
        justify-content: flex-start;
        padding-top: 8px;
      }

      /* 文章详情页（8:4 双栏 + 悬浮目录） */
      #theme-yizhuo .yz-back-wrap {
        margin-bottom: 24px;
      }

      #theme-yizhuo .yz-back-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
        transition: color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-back-link:hover {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-article-grid {
        display: grid;
        grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
        gap: 32px;
        align-items: start;
      }

      #theme-yizhuo .yz-article-grid.is-single-col {
        grid-template-columns: minmax(0, 1fr);
        max-width: 780px;
      }

      #theme-yizhuo .yz-article-main {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      #theme-yizhuo .yz-article-header {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding-bottom: 24px;
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-article-meta-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 16px;
      }

      #theme-yizhuo .yz-article-title {
        font-family: var(--yz-font-sans);
        font-size: 40px;
        line-height: 50px;
        letter-spacing: -0.02em;
        font-weight: 700;
        color: var(--yz-on-surface);
        margin: 0;
        text-wrap: balance;
      }

      #theme-yizhuo .yz-author-row {
        display: flex;
        align-items: center;
        gap: 14px;
        padding-top: 4px;
      }

      #theme-yizhuo .yz-author-avatar,
      #theme-yizhuo .yz-author-monogram {
        width: 40px;
        height: 40px;
        border-radius: 9999px;
        object-fit: cover;
        border: 1px solid var(--yz-outline-variant);
        flex-shrink: 0;
      }

      #theme-yizhuo .yz-author-monogram {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background-color: var(--yz-surface-container);
        color: var(--yz-primary);
        font-family: var(--yz-font-sans);
        font-weight: 700;
        font-size: 16px;
      }

      #theme-yizhuo .yz-author-info {
        display: flex;
        flex-direction: column;
      }

      #theme-yizhuo .yz-author-name {
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-author-sub {
        font-size: 13px;
        line-height: 20px;
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-article-cover {
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      #theme-yizhuo .yz-article-cover img {
        width: 100%;
        max-height: 360px;
        object-fit: cover;
        border-radius: 12px;
        border: 1px solid var(--yz-outline-variant);
      }

      /* 右侧悬浮目录 & 手机端折叠目录 */
      #theme-yizhuo .yz-toc-aside {
        position: sticky;
        top: 96px;
      }

      #theme-yizhuo .yz-toc-card {
        border-radius: 12px;
        background-color: var(--yz-toc-bg);
        border: 1px solid var(--yz-outline-variant);
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      #theme-yizhuo .yz-toc-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--yz-outline-variant);
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-toc-progress {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-toc-nav {
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        gap: 8px;
        max-height: calc(100vh - 200px);
        overflow-y: auto;
      }

      #theme-yizhuo .yz-toc-link {
        flex-shrink: 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--yz-on-surface-variant);
        padding: 2px 0 2px 10px;
        border-left: 2px solid transparent;
        transition:
          color var(--yz-ease-state),
          border-color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-toc-link:hover {
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-toc-link.is-active {
        color: var(--yz-primary);
        border-left-color: var(--yz-primary);
        font-weight: 500;
      }

      #theme-yizhuo .yz-toc-mobile {
        display: none;
        border-radius: 12px;
        background-color: var(--yz-toc-bg);
        border: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-toc-mobile-summary {
        list-style: none;
        cursor: pointer;
        padding: 12px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        line-height: 16px;
        font-weight: 500;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-toc-mobile-summary::-webkit-details-marker {
        display: none;
      }

      #theme-yizhuo .yz-toc-mobile-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      #theme-yizhuo .yz-toc-chevron {
        color: var(--yz-primary);
        transition: transform var(--yz-ease-state);
      }

      #theme-yizhuo .yz-toc-mobile[open] .yz-toc-chevron {
        transform: rotate(90deg);
      }

      #theme-yizhuo .yz-toc-mobile-body {
        padding: 8px 16px 16px;
        border-top: 1px solid var(--yz-outline-variant);
      }

      /* Notion 正文排版系统（完整覆盖 react-notion-x 变量与块样式） */
      #theme-yizhuo #article-wrapper {
        width: 100%;
        --fg-color: var(--yz-on-surface) !important;
        --fg-color-0: rgba(11, 28, 48, 0.08);
        --fg-color-1: rgba(11, 28, 48, 0.14);
        --fg-color-2: rgba(11, 28, 48, 0.45);
        --fg-color-3: var(--yz-on-surface-variant);
        --fg-color-4: var(--yz-on-surface);
        --fg-color-6: var(--yz-on-surface);
        --fg-color-icon: var(--yz-on-surface);
        --bg-color: transparent;
        --bg-color-0: var(--yz-surface-container);
        --bg-color-1: var(--yz-surface-low);
      }

      #theme-yizhuo #article-wrapper .notion,
      #theme-yizhuo #article-wrapper .notion-page {
        width: 100% !important;
        max-width: 100% !important;
        padding: 0 !important;
        margin: 0 !important;
        color: var(--yz-on-surface) !important;
        background: transparent !important;
        font-family: var(--yz-font-sans) !important;
        font-size: 17px;
        line-height: 30px;
        letter-spacing: 0.1px;
      }

      #theme-yizhuo #article-wrapper .notion-page-content {
        width: 100%;
        gap: 6px;
      }

      #theme-yizhuo #article-wrapper .notion-text {
        font-size: 17px;
        line-height: 30px;
        letter-spacing: 0.1px;
        color: var(--yz-on-surface);
        padding: 6px 0;
      }

      #theme-yizhuo #article-wrapper .notion-h1,
      #theme-yizhuo #article-wrapper .notion-h2,
      #theme-yizhuo #article-wrapper .notion-h3 {
        font-family: var(--yz-font-sans) !important;
        letter-spacing: -0.012em;
        color: var(--yz-on-surface);
        scroll-margin-top: 88px;
      }

      #theme-yizhuo #article-wrapper .notion-h1 {
        font-size: 28px;
        line-height: 40px;
        font-weight: 700;
        margin-top: 28px;
        margin-bottom: 10px;
      }

      #theme-yizhuo #article-wrapper .notion-h2 {
        font-size: 24px;
        line-height: 34px;
        font-weight: 600;
        margin-top: 24px;
        margin-bottom: 8px;
      }

      #theme-yizhuo #article-wrapper .notion-h3 {
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        margin-top: 18px;
        margin-bottom: 6px;
      }

      #theme-yizhuo #article-wrapper .notion-link {
        color: var(--yz-secondary);
        border-bottom: 1px solid var(--yz-outline-variant);
        opacity: 1;
        transition: border-color var(--yz-ease-state);
      }

      #theme-yizhuo #article-wrapper .notion-link:hover {
        border-bottom-color: var(--yz-secondary);
      }

      #theme-yizhuo #article-wrapper .notion-inline-code {
        font-family: var(--yz-font-mono);
        font-size: 13px;
        background-color: var(--yz-surface-container);
        color: var(--yz-primary);
        border: 1px solid var(--yz-outline-variant);
        border-radius: 4px;
        padding: 2px 6px;
      }

      #theme-yizhuo #article-wrapper .notion-quote {
        border-left: 2px solid var(--yz-primary);
        padding: 6px 0 6px 24px;
        margin: 14px 0;
        color: var(--yz-on-surface-variant);
        font-style: italic;
        font-size: 17px;
        line-height: 30px;
      }

      #theme-yizhuo #article-wrapper .notion-callout {
        border-radius: 12px;
        background-color: var(--yz-callout-bg);
        border: 1px solid var(--yz-outline-variant);
        padding: 20px 24px;
        margin: 14px 0;
      }

      #theme-yizhuo #article-wrapper .notion-toggle {
        border-radius: 12px;
        border: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-card);
        padding: 12px 18px;
        margin: 10px 0;
      }

      #theme-yizhuo #article-wrapper .notion-code,
      #theme-yizhuo #article-wrapper pre {
        border-radius: 12px;
        background-color: var(--yz-code-bg) !important;
        color: var(--yz-code-fg);
        border: 1px solid var(--yz-code-border);
        font-family: var(--yz-font-mono);
        font-size: 13px;
        overflow-x: auto;
        max-width: 100%;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table {
        display: block !important;
        width: 100% !important;
        overflow-x: auto !important;
        white-space: normal !important;
        border: 1px solid var(--yz-outline-variant) !important;
        border-radius: 12px !important;
        background-color: var(--yz-card) !important;
        border-collapse: separate !important;
        border-spacing: 0 !important;
        margin: 16px 0;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tbody,
      #theme-yizhuo #article-wrapper .notion-simple-table thead {
        display: table !important;
        width: 100% !important;
        border-collapse: separate !important;
        border-spacing: 0 !important;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr {
        display: table-row !important;
        width: auto !important;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table td,
      #theme-yizhuo #article-wrapper .notion-simple-table th {
        display: table-cell !important;
        border-top: 0 !important;
        border-left: 0 !important;
        border-right: 1px solid var(--yz-outline-variant) !important;
        border-bottom: 1px solid var(--yz-outline-variant) !important;
        padding: 12px 16px !important;
        font-size: 14px;
        line-height: 22px;
        vertical-align: top;
        white-space: normal !important;
        word-break: break-word;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table td:last-child,
      #theme-yizhuo #article-wrapper .notion-simple-table th:last-child {
        border-right: 0 !important;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child td,
      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child th {
        border-bottom: 0 !important;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr:first-child td:first-child,
      #theme-yizhuo #article-wrapper .notion-simple-table tr:first-child th:first-child {
        border-top-left-radius: 11px;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr:first-child td:last-child,
      #theme-yizhuo #article-wrapper .notion-simple-table tr:first-child th:last-child {
        border-top-right-radius: 11px;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child td:first-child,
      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child th:first-child {
        border-bottom-left-radius: 11px;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child td:last-child,
      #theme-yizhuo #article-wrapper .notion-simple-table tr:last-child th:last-child {
        border-bottom-right-radius: 11px;
      }

      #theme-yizhuo #article-wrapper .notion-simple-table-header {
        background-color: var(--yz-surface-low) !important;
        font-weight: 500;
        color: var(--yz-on-surface);
      }

      .dark #theme-yizhuo #article-wrapper .notion-simple-table-header {
        background-color: var(--yz-surface-container) !important;
      }

      #theme-yizhuo #article-wrapper .notion-bookmark {
        border-radius: 12px;
        border: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-card);
        color: var(--yz-on-surface);
        transition: background-color var(--yz-ease-state);
      }

      #theme-yizhuo #article-wrapper .notion-bookmark:hover {
        background-color: var(--yz-surface-low);
      }

      #theme-yizhuo #article-wrapper .notion-equation-block {
        border-radius: 12px;
        background-color: var(--yz-callout-bg);
        border: 1px solid var(--yz-outline-variant);
        padding: 24px;
        margin: 14px 0;
        overflow-x: auto;
      }

      #theme-yizhuo #article-wrapper .notion-hr {
        border-top: 1px solid var(--yz-outline-variant);
        margin: 20px 0;
      }

      #theme-yizhuo #article-wrapper img {
        max-width: 100%;
        height: auto;
        border-radius: 12px;
      }

      #theme-yizhuo #article-wrapper .notion-asset-caption {
        color: var(--yz-on-surface-variant);
        font-size: 13px;
        text-align: center;
      }

      #theme-yizhuo .yz-article-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      /* 上下篇导航卡 */
      #theme-yizhuo .yz-adjacent-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        padding-top: 24px;
        border-top: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-adjacent-card {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: background-color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-adjacent-card:hover {
        background-color: var(--yz-surface-low);
      }

      .dark #theme-yizhuo .yz-adjacent-card:hover {
        background-color: var(--yz-surface-container);
      }

      #theme-yizhuo .yz-adjacent-card.is-next {
        align-items: flex-end;
        text-align: right;
      }

      #theme-yizhuo .yz-adjacent-title {
        font-family: var(--yz-font-sans);
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
        color: var(--yz-on-surface);
      }

      /* 评论区（与正文严格对齐） */
      #theme-yizhuo .yz-comments-section {
        padding-top: 32px;
        border-top: 1px solid var(--yz-outline-variant);
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      #theme-yizhuo .yz-comments-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      #theme-yizhuo .yz-comments-head h2 {
        font-family: var(--yz-font-sans);
        font-size: 24px;
        line-height: 34px;
        font-weight: 600;
        margin: 0;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-comments-card {
        padding: 32px;
      }

      /* 归档与标签页 */
      #theme-yizhuo .yz-archive-stack {
        display: flex;
        flex-direction: column;
        gap: 56px;
      }

      #theme-yizhuo .yz-archive-header {
        display: grid;
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        gap: 32px;
        align-items: end;
        padding-bottom: 32px;
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-archive-intro {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      #theme-yizhuo .yz-tag-cloud-section {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      #theme-yizhuo .yz-chip-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      #theme-yizhuo .yz-timeline-section {
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      #theme-yizhuo .yz-year-group {
        display: grid;
        grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
        gap: 24px;
        align-items: start;
      }

      #theme-yizhuo .yz-year-label {
        display: flex;
        align-items: baseline;
        gap: 10px;
      }

      #theme-yizhuo .yz-year-heading {
        font-family: var(--yz-font-sans);
        font-size: 32px;
        line-height: 40px;
        letter-spacing: -0.02em;
        font-weight: 700;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-year-list {
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      #theme-yizhuo .yz-archive-item {
        padding: 20px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        border-bottom: 1px solid var(--yz-outline-variant);
        transition: background-color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-archive-item:last-child {
        border-bottom: 0;
      }

      #theme-yizhuo .yz-archive-item:hover {
        background-color: var(--yz-surface-low);
      }

      .dark #theme-yizhuo .yz-archive-item:hover {
        background-color: var(--yz-surface-container);
      }

      #theme-yizhuo .yz-archive-item-main {
        display: flex;
        align-items: baseline;
        gap: 16px;
        min-width: 0;
      }

      #theme-yizhuo .yz-archive-date {
        flex-shrink: 0;
      }

      #theme-yizhuo .yz-archive-item-title {
        font-family: var(--yz-font-sans);
        font-size: 18px;
        line-height: 26px;
        font-weight: 600;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-archive-item:hover .yz-archive-item-title {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-archive-item-meta {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-shrink: 0;
      }

      /* 站内搜索页 */
      #theme-yizhuo .yz-search-stack {
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      #theme-yizhuo .yz-search-head-section {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      #theme-yizhuo .yz-search-title-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
      }

      #theme-yizhuo .yz-search-form {
        display: flex;
        align-items: stretch;
        gap: 8px;
      }

      #theme-yizhuo .yz-search-input-label {
        position: relative;
        flex: 1;
        display: flex;
        align-items: center;
      }

      #theme-yizhuo .yz-search-submit {
        padding-left: 24px;
        padding-right: 24px;
      }

      #theme-yizhuo .yz-quick-queries {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      #theme-yizhuo .yz-quick-label {
        font-size: 12px;
        line-height: 16px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-search-results {
        border-top: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-search-guide-card {
        padding: 32px;
        text-align: center;
      }

      /* 空状态卡片 */
      #theme-yizhuo .yz-empty-card {
        padding: 40px 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 12px;
      }

      #theme-yizhuo .yz-empty-icon {
        color: var(--yz-outline);
      }

      #theme-yizhuo .yz-empty-title {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-empty-desc {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
        margin: 0;
        max-width: 460px;
      }

      #theme-yizhuo .yz-empty-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding-top: 6px;
      }

      /* 关于我页面 */
      #theme-yizhuo .yz-about-stack {
        display: flex;
        flex-direction: column;
        gap: 56px;
      }

      #theme-yizhuo .yz-about-hero {
        display: grid;
        grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
        gap: 32px;
        align-items: center;
        padding-bottom: 56px;
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-about-avatar-col {
        display: flex;
        justify-content: flex-start;
      }

      #theme-yizhuo .yz-about-portrait {
        width: 224px;
        height: 224px;
        border-radius: 24px;
        object-fit: cover;
        border: 1px solid var(--yz-outline-variant);
        box-shadow: var(--yz-shadow-sm);
      }

      #theme-yizhuo .yz-about-monogram {
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(
          135deg,
          var(--yz-surface-low) 0%,
          var(--yz-surface-container) 100%
        );
        color: var(--yz-primary);
        font-family: var(--yz-font-sans);
        font-size: 72px;
        font-weight: 700;
      }

      #theme-yizhuo .yz-about-intro-col {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      #theme-yizhuo .yz-about-kicker {
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-about-bio {
        max-width: 65ch;
      }

      #theme-yizhuo .yz-about-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        padding-top: 6px;
      }

      #theme-yizhuo .yz-about-notion-card {
        padding: 32px;
      }

      #theme-yizhuo .yz-about-bento {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 32px;
        align-items: stretch;
      }

      #theme-yizhuo .yz-bento-card {
        padding: 32px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        height: 100%;
      }

      #theme-yizhuo .yz-bento-shadow {
        box-shadow: var(--yz-shadow-sm);
      }

      #theme-yizhuo .yz-bento-head {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      #theme-yizhuo .yz-bento-head h2 {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-bento-body {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
        margin: 0;
      }

      #theme-yizhuo .yz-bento-tech {
        margin-top: auto;
        padding-top: 12px;
        border-top: 1px solid var(--yz-outline-variant);
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      #theme-yizhuo .yz-now-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      #theme-yizhuo .yz-now-item {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-now-item.is-lead {
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-about-projects {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      #theme-yizhuo .yz-projects-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
      }

      #theme-yizhuo .yz-project-card {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        transition:
          transform var(--yz-ease-state),
          box-shadow var(--yz-ease-state);
      }

      #theme-yizhuo .yz-project-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--yz-shadow-md);
      }

      #theme-yizhuo .yz-project-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      #theme-yizhuo .yz-project-head h3 {
        font-family: var(--yz-font-sans);
        font-size: 18px;
        line-height: 26px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
        transition: color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-project-card:hover .yz-project-head h3 {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-project-tag {
        color: var(--yz-primary);
        white-space: nowrap;
      }

      #theme-yizhuo .yz-project-tag.is-secondary {
        color: var(--yz-secondary);
      }

      #theme-yizhuo .yz-project-desc {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
        margin: 0;
      }

      /* 密码解锁卡片 */
      #theme-yizhuo .yz-lock-card {
        padding: 36px 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 24px;
      }

      #theme-yizhuo .yz-lock-badge {
        width: 56px;
        height: 56px;
        border-radius: 9999px;
        background-color: var(--yz-surface-low);
        border: 1px solid var(--yz-outline-variant);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-lock-copy {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-width: 440px;
      }

      #theme-yizhuo .yz-lock-copy h2 {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-lock-copy p {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
        margin: 0;
      }

      #theme-yizhuo .yz-lock-form {
        width: 100%;
        max-width: 384px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        text-align: left;
      }

      #theme-yizhuo .yz-password-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }

      #theme-yizhuo .yz-password-input {
        background-color: var(--yz-input-bg);
        padding-right: 44px;
      }

      #theme-yizhuo .yz-password-toggle {
        position: absolute;
        right: 8px;
        padding: 6px;
        border: 0;
        background: transparent;
        color: var(--yz-on-surface-variant);
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      #theme-yizhuo .yz-password-toggle:hover {
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-field-error {
        font-size: 13px;
        line-height: 20px;
        color: var(--yz-error);
      }

      #theme-yizhuo .yz-lock-back {
        font-size: 12px;
        line-height: 16px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
        transition: color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-lock-back:hover {
        color: var(--yz-primary);
      }

      /* 404 页面 */
      #theme-yizhuo .yz-notfound-shell {
        display: flex;
        align-items: center;
        min-height: 68vh;
      }

      #theme-yizhuo .yz-notfound-card {
        padding: 40px 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 24px;
      }

      #theme-yizhuo .yz-notfound-copy {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }

      #theme-yizhuo .yz-status-pill {
        padding: 4px 16px;
        border-radius: 9999px;
        background-color: var(--yz-surface-low);
        border: 1px solid var(--yz-outline-variant);
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-notfound-code {
        font-family: var(--yz-font-sans);
        font-size: 60px;
        line-height: 1;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-notfound-title {
        font-family: var(--yz-font-sans);
        font-size: 32px;
        line-height: 40px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-notfound-desc {
        font-size: 15px;
        line-height: 24px;
        color: var(--yz-on-surface-variant);
        max-width: 448px;
        margin: 0;
      }

      #theme-yizhuo .yz-notfound-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 16px;
      }

      #theme-yizhuo .yz-notfound-recent {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      #theme-yizhuo .yz-notfound-recent-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--yz-outline-variant);
      }

      #theme-yizhuo .yz-notfound-recent-head h2 {
        font-family: var(--yz-font-sans);
        font-size: 20px;
        line-height: 28px;
        font-weight: 600;
        color: var(--yz-on-surface);
        margin: 0;
      }

      #theme-yizhuo .yz-text-link {
        font-size: 12px;
        line-height: 16px;
        font-weight: 500;
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-text-link:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
      }

      #theme-yizhuo .yz-recent-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }

      #theme-yizhuo .yz-recent-card {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: background-color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-recent-card:hover {
        background-color: var(--yz-surface-low);
      }

      .dark #theme-yizhuo .yz-recent-card:hover {
        background-color: var(--yz-surface-container);
      }

      #theme-yizhuo .yz-recent-card-title {
        font-family: var(--yz-font-sans);
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
        color: var(--yz-on-surface);
      }

      /* 分类与标签总览页 */
      #theme-yizhuo .yz-taxonomy-stack {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      #theme-yizhuo .yz-taxonomy-card {
        padding: 28px;
      }

      #theme-yizhuo .yz-reading-loading {
        color: var(--yz-on-surface-variant);
        font-size: 15px;
      }

      /* 共享页脚 */
      #theme-yizhuo .yz-footer {
        margin-top: auto;
        flex-shrink: 0;
        width: 100%;
        border-top: 1px solid var(--yz-outline-variant);
        background-color: var(--yz-footer-bg);
      }

      #theme-yizhuo .yz-footer-inner {
        padding-top: 32px;
        padding-bottom: 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }

      #theme-yizhuo .yz-footer-left {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }

      #theme-yizhuo .yz-footer-brand {
        font-family: var(--yz-font-sans);
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
        color: var(--yz-on-surface);
      }

      #theme-yizhuo .yz-footer-tagline {
        font-size: 13px;
        line-height: 20px;
        color: var(--yz-on-surface-variant);
      }

      #theme-yizhuo .yz-footer-right {
        display: flex;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
      }

      #theme-yizhuo .yz-footer-link {
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.2px;
        font-weight: 500;
        color: var(--yz-on-surface-variant);
        transition: color var(--yz-ease-state);
      }

      #theme-yizhuo .yz-footer-link:hover {
        color: var(--yz-primary);
      }

      #theme-yizhuo .yz-footer-copy {
        color: var(--yz-on-surface-variant);
      }

      /* 响应式断点：平板与窄桌面 (<= 1024px) */
      @media (max-width: 1024px) {
        #theme-yizhuo .yz-article-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        #theme-yizhuo .yz-toc-aside {
          display: none;
        }

        #theme-yizhuo .yz-toc-mobile {
          display: block;
        }

        #theme-yizhuo .yz-archive-header,
        #theme-yizhuo .yz-year-group,
        #theme-yizhuo .yz-about-hero {
          grid-template-columns: minmax(0, 1fr);
        }

        #theme-yizhuo .yz-about-avatar-col {
          justify-content: center;
        }
      }

      /* 响应式断点：中等屏幕 (<= 768px) */
      @media (max-width: 768px) {
        #theme-yizhuo .yz-about-bento,
        #theme-yizhuo .yz-projects-grid,
        #theme-yizhuo .yz-recent-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        #theme-yizhuo .yz-nav-desktop,
        #theme-yizhuo .yz-rss-desktop {
          display: none;
        }

        #theme-yizhuo .yz-mobile-menu-btn {
          display: inline-flex;
        }
      }

      /* 响应式断点：手机端 (<= 640px, 对齐 390px 原型稿) */
      @media (max-width: 640px) {
        #theme-yizhuo .yz-container {
          padding-left: 16px;
          padding-right: 16px;
        }

        #theme-yizhuo .yz-section {
          padding-top: 24px;
          padding-bottom: 32px;
        }

        #theme-yizhuo .yz-header-inner {
          height: 56px;
          gap: 8px;
        }

        #theme-yizhuo .yz-icon-btn {
          width: 36px;
          height: 36px;
        }

        #theme-yizhuo .yz-list-header {
          flex-direction: column;
          align-items: stretch;
          gap: 12px;
          padding-bottom: 12px;
        }

        #theme-yizhuo .yz-list-title-group {
          justify-content: space-between;
          width: 100%;
        }

        #theme-yizhuo .yz-page-title {
          font-size: 24px;
          line-height: 34px;
          font-weight: 600;
        }

        #theme-yizhuo .yz-display-title,
        #theme-yizhuo .yz-article-title {
          font-size: 28px;
          line-height: 38px;
          letter-spacing: -0.015em;
        }

        #theme-yizhuo .yz-filter-bar {
          width: 100%;
          flex-wrap: nowrap;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        #theme-yizhuo .yz-filter-bar::-webkit-scrollbar {
          display: none;
        }

        #theme-yizhuo .yz-post-link {
          padding: 16px 0;
        }

        #theme-yizhuo .yz-post-title {
          font-size: 20px;
          line-height: 28px;
        }

        #theme-yizhuo .yz-archive-cta {
          width: 100%;
        }

        #theme-yizhuo .yz-article-main {
          gap: 24px;
        }

        #theme-yizhuo .yz-article-cover img {
          max-height: 210px;
        }

        #theme-yizhuo #article-wrapper .notion,
        #theme-yizhuo #article-wrapper .notion-text {
          font-size: 15px;
          line-height: 26px;
        }

        #theme-yizhuo .yz-adjacent-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        #theme-yizhuo .yz-adjacent-card.is-next {
          align-items: flex-start;
          text-align: left;
        }

        #theme-yizhuo .yz-comments-card,
        #theme-yizhuo .yz-bento-card,
        #theme-yizhuo .yz-lock-card,
        #theme-yizhuo .yz-notfound-card,
        #theme-yizhuo .yz-about-notion-card {
          padding: 20px 16px;
        }

        #theme-yizhuo .yz-archive-item {
          flex-direction: column;
          align-items: flex-start;
          padding: 16px;
          gap: 8px;
        }

        #theme-yizhuo .yz-search-form {
          flex-direction: column;
        }

        #theme-yizhuo .yz-footer-inner {
          padding-top: 24px;
          padding-bottom: 24px;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }

        #theme-yizhuo .yz-footer-left {
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #theme-yizhuo *,
        #theme-yizhuo *::before,
        #theme-yizhuo *::after {
          transition-duration: 0.01ms !important;
          animation-duration: 0.01ms !important;
        }
      }
      `}</style>
    </>
  )
}
