export function Style() {
  return <style jsx global>{`
    #theme-yizhuo { --yz-bg:#f7f9fc; --yz-surface:#fff; --yz-text:#172335; --yz-muted:#6d7b89; --yz-line:#dce4e9; --yz-accent:#194f4b; --yz-soft:#e8f1f1; min-height:100vh; display:flex; flex-direction:column; background:var(--yz-bg); color:var(--yz-text); font-family:'Noto Sans CJK SC','Source Han Sans SC',-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif; }
    .dark #theme-yizhuo { --yz-bg:#081625; --yz-surface:#102236; --yz-text:#e1eaf0; --yz-muted:#9aabb9; --yz-line:#293d4e; --yz-accent:#91c9bd; --yz-soft:#193a43; }
    #theme-yizhuo * { box-sizing:border-box; }
    #theme-yizhuo a { color:inherit; text-decoration:none; }
    #theme-yizhuo a:hover { color:var(--yz-accent); }
    #theme-yizhuo button { cursor:pointer; }
    #theme-yizhuo :focus-visible { outline:2px solid var(--yz-accent); outline-offset:4px; }
    #theme-yizhuo .yz-header { border-bottom:1px solid var(--yz-line); background:var(--yz-surface); }
    #theme-yizhuo .yz-header-inner { max-width:1120px; height:76px; padding:0 28px; margin:auto; display:flex; align-items:center; justify-content:space-between; gap:24px; position:relative; }
    #theme-yizhuo .yz-brand { font-family:'Noto Serif CJK SC','Source Han Serif SC','Songti SC',serif; font-weight:700; font-size:21px; color:var(--yz-accent); letter-spacing:.07em; }
    #theme-yizhuo .yz-nav,#theme-yizhuo .yz-actions { display:flex; gap:30px; align-items:center; font-size:14px; }
    #theme-yizhuo .yz-actions { gap:20px; }
    #theme-yizhuo .yz-actions button { border:0; background:none; color:inherit; }
    #theme-yizhuo .yz-rss { border:1px solid var(--yz-line); background:var(--yz-soft); border-radius:6px; padding:8px 12px; color:var(--yz-accent); }
    #theme-yizhuo .yz-menu { display:none; }
    #theme-yizhuo .yz-main { flex:1; }
    #theme-yizhuo .yz-column { width:min(100% - 48px,760px); margin:0 auto; }
    #theme-yizhuo .yz-list { padding-top:78px; padding-bottom:100px; min-height:65vh; }
    #theme-yizhuo h1,#theme-yizhuo .yz-post h2 { font-family:'Noto Serif CJK SC','Source Han Serif SC','Songti SC',serif; font-weight:700; letter-spacing:.01em; }
    #theme-yizhuo h1 { font-size:32px; line-height:1.4; margin:0; }
    #theme-yizhuo .yz-list-title { display:flex; align-items:baseline; justify-content:space-between; }
    #theme-yizhuo .yz-list-title span,#theme-yizhuo .yz-muted,#theme-yizhuo .yz-empty { color:var(--yz-muted); font-size:14px; }
    #theme-yizhuo .yz-filters { display:flex; flex-wrap:wrap; gap:10px; margin:30px 0 16px; }
    #theme-yizhuo .yz-filters a { padding:7px 12px; border-radius:5px; background:var(--yz-soft); color:var(--yz-accent); font-size:13px; white-space:nowrap; }
    #theme-yizhuo .yz-post { padding:32px 0; border-bottom:1px solid var(--yz-line); }
    #theme-yizhuo .yz-meta { display:flex; gap:14px; align-items:center; color:var(--yz-muted); font-size:13px; }
    #theme-yizhuo .yz-category { color:var(--yz-accent); font-weight:600; }
    #theme-yizhuo .yz-post h2 { font-size:22px; line-height:1.5; margin:12px 0 8px; }
    #theme-yizhuo .yz-post p { color:var(--yz-muted); font-size:15px; line-height:1.85; margin:0; }
    #theme-yizhuo .yz-more { color:var(--yz-accent); display:inline-block; margin-top:32px; font-size:14px; }
    #theme-yizhuo .yz-pagination { display:flex; justify-content:space-between; margin-top:28px; color:var(--yz-accent); font-size:14px; }
    #theme-yizhuo .yz-search { display:flex; gap:10px; margin:28px 0; }
    #theme-yizhuo input { min-width:0; padding:12px 14px; border:1px solid var(--yz-line); border-radius:6px; background:var(--yz-surface); color:var(--yz-text); }
    #theme-yizhuo .yz-search input { flex:1; }
    #theme-yizhuo .yz-search button,#theme-yizhuo .yz-button { border:0; border-radius:6px; padding:12px 20px; color:#fff; background:#194f4b; }
    #theme-yizhuo .yz-archive { margin-top:45px; }
    #theme-yizhuo .yz-archive h2 { font-size:21px; font-weight:700; }
    #theme-yizhuo .yz-archive-row { display:flex; gap:25px; border-bottom:1px solid var(--yz-line); padding:14px 0; }
    #theme-yizhuo .yz-archive-row time { color:var(--yz-muted); font-size:13px; white-space:nowrap; }
    #theme-yizhuo .yz-article-layout { position:relative; max-width:1200px; margin:auto; }
    #theme-yizhuo .yz-article { padding-top:64px; padding-bottom:90px; }
    #theme-yizhuo .yz-back { display:inline-block; color:var(--yz-muted); font-size:13px; margin-bottom:36px; }
    #theme-yizhuo .yz-article h1 { font-size:36px; margin:18px 0; }
    #theme-yizhuo .yz-author { color:var(--yz-muted); font-size:13px; margin-bottom:34px; }
    #theme-yizhuo #article-wrapper { border-top:1px solid var(--yz-line); padding-top:28px; font-size:17px; line-height:1.85; }
    #theme-yizhuo #article-wrapper .notion { width:100%; padding:0; color:var(--yz-text); background:transparent; }
    #theme-yizhuo #article-wrapper .notion-page { width:100%; padding:0; }
    #theme-yizhuo #article-wrapper .notion-text { line-height:1.9; }
    #theme-yizhuo #article-wrapper .notion-h1,#theme-yizhuo #article-wrapper .notion-h2,#theme-yizhuo #article-wrapper .notion-h3 { font-family:'Noto Serif CJK SC','Source Han Serif SC','Songti SC',serif; }
    #theme-yizhuo #article-wrapper a { color:var(--yz-accent); }
    #theme-yizhuo #article-wrapper img { max-width:100%; height:auto; border-radius:6px; }
    #theme-yizhuo #article-wrapper pre { overflow-x:auto; max-width:100%; }
    #theme-yizhuo .yz-desktop-toc { position:absolute; left:calc(50% + 410px); top:220px; width:170px; height:calc(100% - 220px); }
    #theme-yizhuo .yz-toc { position:sticky; top:30px; color:var(--yz-muted); font-size:13px; }
    #theme-yizhuo .yz-toc summary { color:var(--yz-text); font-weight:600; cursor:pointer; margin-bottom:14px; }
    #theme-yizhuo .yz-toc nav { display:flex; flex-direction:column; gap:10px; }
    #theme-yizhuo .yz-mobile-toc { display:none; }
    #theme-yizhuo .yz-adjacent { display:flex; gap:12px; margin-top:42px; }
    #theme-yizhuo .yz-adjacent a { flex:1; padding:18px; border:1px solid var(--yz-line); border-radius:7px; line-height:1.8; font-size:14px; }
    #theme-yizhuo .yz-comments { margin-top:50px; border:1px solid var(--yz-line); border-radius:8px; padding:24px; background:var(--yz-surface); }
    #theme-yizhuo .yz-comments h2 { font-size:20px; font-weight:700; margin-bottom:20px; }
    #theme-yizhuo .yz-lock { display:flex; flex-direction:column; gap:14px; align-items:stretch; padding:40px; background:var(--yz-surface); border:1px solid var(--yz-line); border-radius:8px; }
    #theme-yizhuo .yz-lock h2 { text-align:center; font-size:20px; font-weight:700; }
    #theme-yizhuo .yz-lock p { color:var(--yz-muted); text-align:center; }
    #theme-yizhuo .yz-lock label { font-size:13px; }
    #theme-yizhuo .yz-lock-input { display:flex; gap:8px; }
    #theme-yizhuo .yz-lock-input input { flex:1; }
    #theme-yizhuo .yz-notfound { text-align:center; padding:120px 0; }
    #theme-yizhuo .yz-notfound div { font-size:80px; color:var(--yz-accent); font-family:serif; }
    #theme-yizhuo .yz-notfound p { color:var(--yz-muted); margin:20px 0 38px; }
    #theme-yizhuo .yz-footer { border-top:1px solid var(--yz-line); background:var(--yz-surface); color:var(--yz-muted); font-size:12px; }
    #theme-yizhuo .yz-footer>div { max-width:1120px; padding:28px; margin:auto; display:flex; align-items:center; gap:20px; }
    #theme-yizhuo .yz-footer nav { margin-left:auto; display:flex; gap:20px; }
    #theme-yizhuo .yz-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0,0,0,0); }
    @media(max-width:1100px) { #theme-yizhuo .yz-desktop-toc { display:none; } #theme-yizhuo .yz-mobile-toc { display:block; margin:20px 0; padding:14px; background:var(--yz-soft); border-radius:6px; } }
    @media(max-width:640px) { #theme-yizhuo .yz-header-inner { height:64px; padding:0 20px; } #theme-yizhuo .yz-menu { display:block; } #theme-yizhuo .yz-rss { display:none; } #theme-yizhuo .yz-nav { display:none; position:absolute; z-index:20; left:0; right:0; top:64px; background:var(--yz-surface); border-bottom:1px solid var(--yz-line); padding:20px; flex-direction:column; align-items:flex-start; } #theme-yizhuo .yz-nav.is-open { display:flex; } #theme-yizhuo .yz-list { padding-top:48px; } #theme-yizhuo h1 { font-size:27px; } #theme-yizhuo .yz-article h1 { font-size:29px; } #theme-yizhuo .yz-post h2 { font-size:20px; } #theme-yizhuo .yz-filters { flex-wrap:nowrap; overflow-x:auto; padding-bottom:8px; } #theme-yizhuo .yz-article { padding-top:38px; } #theme-yizhuo .yz-adjacent { flex-direction:column; } #theme-yizhuo .yz-footer>div { flex-wrap:wrap; } #theme-yizhuo .yz-footer nav { margin-left:0; } #theme-yizhuo .yz-lock { padding:24px; } }
  `}</style>
}
