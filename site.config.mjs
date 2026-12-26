// =============================================================
//  HLTH24 全站設定（改名、換網域、加 AdSense 都只需改呢個檔案）
//  Single source of truth for brand, URL, author and AdSense.
// =============================================================

export const SITE = {
  // 品牌名稱：改呢度，全站標題、Logo 文字、版權、JSON-LD 都會跟住變
  name: 'HLTH24',
  // 品牌副標題 / 口號
  tagline: '香港健康・飲食營養・生活實用指南',
  // 首頁及預設 meta description
  description:
    'HLTH24 整理香港常見疾病、飲食營養、身體指標、運動行山及日常護理資訊：甲型流感、BMI、eGFR 腎功能、城門水塘行山、西洋菜營養及凡士林用法，資料交叉核對衞生署、醫管局及國際權威來源。',
  // 正式網址（無尾斜線）。轉自訂網域時改呢度，並喺 public/ 加 CNAME
  url: 'https://hlth24.github.io',
  locale: 'zh-HK',
  ogLocale: 'zh_HK',
  // 聯絡電郵（聯絡我們、私隱政策會顯示）。
  // ⚠️ 暫用此地址，正式啟用前請改為 HLTH24 專用電郵；留空時聯絡頁只顯示 contactUrl（GitHub Issues）。
  contactEmail: 'vvotzs@gmail.com',
  contactUrl: 'https://github.com/hlth24/hlth24.github.io/issues',
  // 每頁文章數（首頁「最新」、分類、標籤、彙整分頁）
  postsPerPage: 9,
  // 預設分享圖（OG image）
  defaultOgImage: '/images/og-default.png',
  // 網站成立年份（版權用）
  foundedYear: 2026,
};

// =============================================================
//  品牌圖像（BRAND）：換品牌時換晒呢度嘅檔案路徑同 alt 就得，模板唔使改。
// =============================================================
export const BRAND = {
  logo: {
    alt: 'HLTH24 香港健康・飲食營養・生活實用指南',
    desktop: { webp: '/brand/logo-header.webp', png: '/brand/logo-header.png', width: 171, height: 44 },  // ≥640px
    mobile: { webp: '/brand/logo-header-m.webp', png: '/brand/logo-header-m.png', width: 125, height: 32 }, // <640px（無口號版）
  },
  // 所有品牌檔案放 public/brand/（/favicon.ico 例外：瀏覽器會直接搵根目錄）
  icon: '/brand/icon-512.png',            // JSON-LD publisher / Organization logo、manifest 512
  icon192: '/brand/icon-192.png',         // manifest 192
  favicon32: '/brand/favicon-32.png',
  appleTouchIcon: '/brand/apple-touch-icon.png', // 180×180，實色底
  footerIcon: '/brand/icon-72.png', // 頁尾細 icon（36px 顯示）
  footerBlurb: 'HLTH24 整理香港常見疾病、飲食營養、身體指標、運動行山同日常護理資訊。每篇返查衞生署、醫管局、食物安全中心、漁護署同國際權威機構，列明最後核對日期；內容只供一般參考，不構成醫療建議。',
};

// 頁尾連結（分類一欄自動由 CATEGORIES 生成）
export const FOOTER = {
  about: { title: '關於本站', links: [ ['關於我們', '/about/'], ['聯絡我們', '/contact/'], ['電郵訂閱', '/subscribe/'], ['文章彙整', '/archive/'], ['RSS', '/rss.xml'] ] },
  legal: { title: '法律資訊', links: [ ['私隱政策', '/privacy/'], ['免責聲明', '/disclaimer/'], ['使用條款', '/terms/'] ] }, // 「Cookie 設定」自動加喺最尾
};

// =============================================================
//  首頁（HOME）：所有首頁文案同區塊都由呢度控制，模板係通用內容版面
//  （hero → 最新（頭條＋2）→ 精選指南 → 分類區塊 → 更多文章 → 按範疇瀏覽）。
// =============================================================
export const HOME = {
  hero: {
    eyebrow: '香港健康指南・指標、疾病、營養、運動',
    title: ['血壓、BMI、流感、關節痛，', '數字同症狀自己睇得明。'], // 每個元素一行（桌面換行）
    sub: '甲型流感、BMI、eGFR 腎功能、退化性膝關節炎、長者防跌、城門水塘行山、西洋菜營養——每篇對照衞生署、醫管局同國際權威來源，寫成香港人睇得明嘅健康重點。',
    note: 'HLTH24 唔係醫院、診所或註冊醫護機構；內容只供一般參考，唔構成診斷、治療或用藥建議。如有不適，請諮詢醫生。',
    primary: { label: '瀏覽全部指南', href: '/archive/' },
    secondary: { label: '關於 HLTH24', href: '/about/' },
  },
  latestTitle: '最新健康指南',
  moreTitle: '更多疾病・營養・身體指標文章',
  moreCount: 6,
  // 精選指南（留空陣列 = 唔顯示呢個區塊）。slug = 文章檔名；icon = 24×24 SVG path（stroke 線條）。
  highlightsTitle: '最常查嘅健康題目',
  highlights: [],
  // 分類區塊：按 CATEGORIES 次序，喺「最新」以外仲有 ≥ categoryBlockMin 篇嘅分類先出（每個 3 篇）；[] = 自動，填 key 陣列 = 指定。
  categoryBlocks: [],
  categoryBlockMin: 3,
  categoryBlockMax: 3, // 最多幾多個分類區塊
  browseTitle: '按健康題目瀏覽',
};

// 作者（誠實編輯身份；可自由修改；slug 會成為 /author/<slug>/ 網址）
export const AUTHORS = {
  'editor': {
    name: '小曼',
    slug: 'siu-man',
    title: 'HLTH24 健康主筆',
    bio: '小曼專寫香港常見疾病、飲食營養、身體指標、運動行山同日常護理題目，整理衞生署衞生防護中心、醫院管理局、食物安全中心、漁農自然護理署同世衞、NHS 等公開資料，並標明核對日期；會變動嘅數字會寫明「以官方最新公布為準」。小曼唔係醫生、營養師、藥劑師或註冊中醫師，文章只供一般參考，不能代替專業診斷或治療。',
  },
};
export const DEFAULT_AUTHOR = 'editor';

// 分類：key = 網址 slug（/category/<key>/），name = 顯示名稱
export const CATEGORIES = {
  conditions: {
    name: '常見疾病',
    description: '流感、發燒、常見慢性病同都市病，講清病徵、潛伏期、幾時要睇醫生同用藥須知。',
    icon: '<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v3a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="13" r="2"/>',
  },
  nutrition: {
    name: '飲食營養',
    description: '食物營養、湯水食譜、飲食禁忌同選購貼士，幫你食得健康又安心。',
    icon: '<path d="M12 8c-3-4-8-3-8 2 0 5 5 10 8 11 3-1 8-6 8-11 0-5-5-6-8-2z"/><path d="M12 8c0-3 2-5 5-5 0 3-2 5-5 5z"/>',
  },
  metrics: {
    name: '身體指標',
    description: 'BMI、血壓、血糖、eGFR 腎功能等身體指標嘅正常範圍、計法同常見誤讀。',
    icon: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  },
  fitness: {
    name: '運動行山',
    description: '香港行山路線、運動入門同健身貼士，按體能同季節揀啱路線。',
    icon: '<path d="M3 19l6-11 4 7 2-4 6 8z"/><path d="M9 8l2 3"/>',
  },
  care: {
    name: '日常護理',
    description: '皮膚護理、家居藥箱、常見急救同健康習慣，處理日常生活中嘅小毛病。',
    icon: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/><path d="M12 10v5M9.5 12.5h5"/>',
  },
};

// =============================================================
//  Google AdSense
//  ⚠️ publisherId 留空 = 全站唔會載入任何廣告程式碼，所有廣告位都唔會輸出，
//     亦唔會產生 ads.txt。AdSense 批核後，填入 "ca-pub-XXXXXXXXXXXXXXXX"。
//  slots：喺 AdSense 建立「廣告單元」後，把各自嘅 data-ad-slot 數字填入；
//         留空嘅位置會用「自動尺寸」單元但無 slot ID（建議逐個填好）。
// =============================================================
// Google Analytics 4 + Consent Mode v2：ga4Id 留空 = 唔載入任何 GA4；填好後只喺 productionHost 上報。
export const ANALYTICS = {
  ga4Id: 'G-NZY7QDVHKR', // 留空佔位；GSC / GA4 建好屬性後先填入，例如 'G-XXXXXXXXXX'
  productionHost: 'hlth24.github.io',
  // 呢啲地區預設 denied（EEA + 英國 + 瑞士），其他地區預設 granted
  deniedRegions: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
};

export const ADSENSE = {
  publisherId: '', // 例如 'ca-pub-1234567890123456'（現時刻意留空）
  slots: {
    inArticleTop: '', // 文章引言之後
    inArticleMid: '', // 文章中段（約一半 H2 位置）
    afterContent: '', // 文章完結後
    sidebar: '', // 桌面版側欄
  },
};

export const adsEnabled = () => /^ca-pub-\d{10,20}$/.test(ADSENSE.publisherId.trim());

// =============================================================
//  配色主題（THEME）
//  改 THEME 一個字就換晒全站顏色。所有顏色會變成 CSS 變數（--c-primary、--c-accent…），
//  衍生色（淺色底、文字用嘅深色 accent、accent 按鈕上嘅字色）由 src/lib/theme.mjs
//  按 WCAG AA（4.5:1）自動計算，唔使手動調。
//  HLTH24 主題（2026-12-24 全站改版，用戶拍板「都改」）：公立專科手冊風 — 薄霧紙底 + 深海青 + 鼠尾草綠。
//    primary #0F5C6E = 深海青（白字 7.56:1、薄霧底 7.11:1）；頁頭頂線、H1/H2、連結、表格標題列
//    accent  #3A8E6B = 鼠尾草綠，只作狀態圓點／裝飾（薄霧底 3.75:1，唔可以放細字或白字）
//    accentInk #1F6B50 = 細字用深鼠尾草（白底 6.41:1、薄霧底 6.03:1）
//    bg #F4F9F8 = 薄霧白；text #14262B = 深海墨（14.72:1）
//    cta #0F5C6E = 全站唯一實色白字按鈕（深海青），hover #0B4755、active #083743
// =============================================================
export const THEMES = {
  'hlth24-seaside-clinic': {
    label: '公立專科・深海青',
    primary: '#0F5C6E', accent: '#3A8E6B', bg: '#F4F9F8', alt: '#E8F2F1',
    text: '#14262B', muted: '#4E6068',
    accentInk: '#1F6B50', success: '#2E8A6E', successInk: '#1F6B50',
    cta: '#0F5C6E', ctaHover: '#0B4755', ctaActive: '#083743',
    dealBg: '#E7F2F1', dealFg: '#0F5C6E', dealBorder: '#BFD9DD',
    tagBg: '#E5F1EA', tagFg: '#1F6B50',
  },
};
// 現用主題。build 時可用環境變數 HLTH24_THEME 臨時覆蓋（只供預覽）。
export const THEME = 'hlth24-seaside-clinic';

// =============================================================
//  電郵訂閱（Newsletter）
//  provider 留空 = 全站唔顯示任何訂閱表格（首頁、文章尾、頁尾都唔出），
//  /subscribe/ 頁只顯示「電郵訂閱即將推出」+ RSS，並設 noindex；唔會有壞咗嘅表格。
//  開通方法（揀一個，填好對應欄位）：
//   • buttondown：provider: 'buttondown'，buttondown.username = 你嘅 Buttondown 用戶名
//   • mailerlite：provider: 'mailerlite'，mailerlite.action = MailerLite 嵌入表格 <form action="…"> 完整網址
//   • formspree：provider: 'formspree'，formspree.formId = Formspree 表格 ID
//  ⚠️ 唔好作一個用戶名／ID；未開帳戶就保持留空。
// =============================================================
export const NEWSLETTER = {
  provider: '', // '' | 'buttondown' | 'mailerlite' | 'formspree'
  buttondown: { username: '' },
  mailerlite: { action: '' },
  formspree: { formId: '' },
  heading: '每周一封，香港健康實用提醒',
  blurb: '流感季節、營養新知同日常護理貼士有新更新，第一時間話你知。免費訂閱，隨時一撳取消。',
};

/** 根據 NEWSLETTER 設定，回傳表格設定；未設定好就回傳 null（即唔顯示表格） */
export function newsletterForm() {
  const n = NEWSLETTER;
  const p = (n.provider || '').trim();
  if (p === 'buttondown' && /^[A-Za-z0-9_-]+$/.test(n.buttondown.username.trim()))
    return { provider: p, action: `https://buttondown.com/api/emails/embed-subscribe/${n.buttondown.username.trim()}`, emailName: 'email', hidden: { embed: '1' }, mode: 'no-cors' };
  if (p === 'mailerlite' && /^https:\/\/[^\s"]+$/.test(n.mailerlite.action.trim()))
    return { provider: p, action: n.mailerlite.action.trim(), emailName: 'fields[email]', hidden: { 'ml-submit': '1', anticsrf: 'true' }, mode: 'no-cors' };
  if (p === 'formspree' && /^[A-Za-z0-9]+$/.test(n.formspree.formId.trim()))
    return { provider: p, action: `https://formspree.io/f/${n.formspree.formId.trim()}`, emailName: 'email', hidden: {}, mode: 'cors', honeypotName: '_gotcha' };
  return null;
}
