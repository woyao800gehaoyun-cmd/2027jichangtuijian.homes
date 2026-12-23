export interface SectionMeta {
  slug: string;
  path: string;
  name: string;
  enLabel: string;
  title: string;
  description: string;
  shortDesc: string;
  accent: 'clay' | 'sage' | 'ink';
}

export const SITE = {
  domain: 'https://2027jichangtuijian.homes',
  brandZh: '2026-2027机场推荐',
  subBrandZh: '机场场景与网络体验指南',
  brandEn: 'AIRPORT EXPERIENCE JOURNAL',
  homeTitle: '2026-2027机场推荐｜AI机场、流媒体机场与日常网络使用指南',
  homeH1: '2026-2027机场推荐',
  homeDescription:
    '2026-2027机场推荐与梯子推荐指南，关注AI工具、ChatGPT、Claude、Gemini、流媒体、远程办公、多设备使用和网络体验，整理机场品牌资料、套餐信息及不同使用场景的网络选择知识。',
  verifiedDate: '2026-12-23',
  language: 'zh-CN',
  indexNowKey: 'a9f4c2e8b7d1403692e5f8a1c3d7b4e2',
  ogImage: '/images/og-cover.svg',
  disclosure:
    '编辑与商业披露：本站部分机场品牌入口包含推广合作链接（已标注 rel="nofollow sponsored noopener"）。推广信息与编辑说明严格区分；凡未获公开可核实来源的数据（如节点数量、IP类型、实测速度或客服响应时长），本站一律标注“待核实”，不虚构测速结果或主观承诺。',
};

export const SECTIONS: Record<string, SectionMeta> = {
  '2026-2027': {
    slug: '2026-2027',
    path: '/2026-2027/',
    name: '2026-2027年度指南',
    enLabel: 'ANNUAL EDITION',
    title: '2026-2027机场推荐年度总览｜品牌资料、套餐框架与场景选择',
    description:
      '系统梳理2026-2027机场推荐核心框架，按AI工具、流媒体、远程办公、在线学习与日常使用拆解评估维度与品牌公开资料。',
    shortDesc: '年度核心总览、选型方法与长期使用评估框架',
    accent: 'clay',
  },
  scenarios: {
    slug: 'scenarios',
    path: '/scenarios/',
    name: '使用场景总览',
    enLabel: 'SCENARIO INDEX',
    title: '机场使用场景指南｜按AI、流媒体、办公、学习与多设备分类',
    description:
      '告别盲目看排行榜，从真实使用场景出发理解不同网络需求对应的机场选择重点与使用条件。',
    shortDesc: '六大真实使用场景入口与交互式需求筛选',
    accent: 'sage',
  },
  'ai-experience': {
    slug: 'ai-experience',
    path: '/ai-experience/',
    name: 'AI网络体验',
    enLabel: 'AI WORKFLOW',
    title: 'AI机场推荐与网络体验指南｜ChatGPT、Claude、Gemini与Codex',
    description:
      '深入解析ChatGPT、Claude、Gemini、Codex及AI绘画工具的网络连接条件，区分网络链路、地区限制、账号权限与平台风控。',
    shortDesc: 'ChatGPT、Claude、Gemini、Codex 与 AI 创作网络环境',
    accent: 'clay',
  },
  streaming: {
    slug: 'streaming',
    path: '/streaming/',
    name: '流媒体指南',
    enLabel: 'STREAMING',
    title: '流媒体机场推荐与观影体验指南｜Netflix、YouTube、Disney+与4K带宽',
    description:
      '梳理Netflix、Disney+、YouTube与TikTok等流媒体平台的带宽需求、缓冲成因、地区版权机制与观影体验常识。',
    shortDesc: 'Netflix、YouTube、Disney+ 与 4K 观影缓冲排查',
    accent: 'sage',
  },
  'remote-work': {
    slug: 'remote-work',
    path: '/remote-work/',
    name: '远程办公',
    enLabel: 'REMOTE WORK',
    title: '远程办公机场推荐与跨境协作网络要求｜视频会议、云盘与远程桌面',
    description:
      '聚焦海外办公、跨国视频会议、代码仓库同步、云端文档与远程桌面连接对低抖动、低丢包与稳定路由的真实需求。',
    shortDesc: '在线会议、云端协作、文件同步与远程桌面稳定性',
    accent: 'ink',
  },
  'online-learning': {
    slug: 'online-learning',
    path: '/online-learning/',
    name: '在线学习',
    enLabel: 'ONLINE LEARNING',
    title: '在线学习与留学生网络指南｜海外课程、学术资料与跨设备学习',
    description:
      '为留学生与自学者整理在线课程、学术文献检索、视频讲座缓冲排查与预算友好型流量规划方法。',
    shortDesc: '留学生工具、海外网课、学术检索与跨设备学习',
    accent: 'sage',
  },
  'multi-device': {
    slug: 'multi-device',
    path: '/multi-device/',
    name: '多设备使用',
    enLabel: 'MULTI-DEVICE',
    title: '多设备机场推荐与管理指南｜手机、电脑、平板与家庭网络共用',
    description:
      '解析手机、电脑、平板与家庭多终端共用机场服务时的并发连接、订阅管理、协议兼容与流量分配策略。',
    shortDesc: '手机电脑共用、多终端并发与家庭设备流量分配',
    accent: 'clay',
  },
  'network-experience': {
    slug: 'network-experience',
    path: '/network-experience/',
    name: '网络体验知识',
    enLabel: 'NETWORK LITERACY',
    title: '网络体验知识库｜延迟、丢包、抖动、晚高峰与节点地区选择',
    description:
      '用通俗易懂的语言讲清延迟、带宽、丢包、抖动、DNS与晚高峰拥塞，帮助你理性理解网络体验与机场线路信息。',
    shortDesc: '延迟、丢包、抖动、晚高峰拥塞与线路术语解读',
    accent: 'ink',
  },
  'traffic-guide': {
    slug: 'traffic-guide',
    path: '/traffic-guide/',
    name: '流量与套餐指南',
    enLabel: 'TRAFFIC & PLANS',
    title: '机场套餐流量使用指南｜50GB到1TB够用吗与流量估算器',
    description:
      '从50GB、100GB、200GB到1TB，结合视频画质、AI工具与远程办公场景估算每月合理流量区间。',
    shortDesc: '50GB—1TB 档位分析、视频耗流模型与流量估算器',
    accent: 'clay',
  },
  brands: {
    slug: 'brands',
    path: '/brands/',
    name: '品牌资料库',
    enLabel: 'BRAND ARCHIVE',
    title: '机场品牌资料库｜2026-2027机场套餐、线路资料与透明对比',
    description:
      '结构化收录机场品牌公开资料、套餐结构、计费周期、优惠信息与待核实字段，明确区分推广信息与编辑说明。',
    shortDesc: '动态品牌档案、套餐结构与透明字段对比工具',
    accent: 'sage',
  },
  'daily-guide': {
    slug: 'daily-guide',
    path: '/daily-guide/',
    name: '日常网络指南',
    enLabel: 'DAILY ROUTINE',
    title: '日常使用机场推荐与长期维护指南｜轻度浏览、长期稳定与排错',
    description:
      '面向日常资讯阅读、社交浏览、长期使用与预算平衡的实用指南，帮助建立稳定省心的日常网络习惯。',
    shortDesc: '日常轻量浏览、长期使用评估与常见连接排查',
    accent: 'ink',
  },
  faq: {
    slug: 'faq',
    path: '/faq/',
    name: '常见问题与原则',
    enLabel: 'FAQ & EDITORIAL',
    title: '常见问题与编辑原则｜关于机场选择、核实口径与商业披露',
    description:
      '集中解答机场看视频卡顿、AI连接不稳定、远程办公适配、学生预算与本站资料核实原则等高频疑问。',
    shortDesc: '高频故障问答、资料核实口径与独立编辑声明',
    accent: 'sage',
  },
};

export const PRIMARY_NAV = [
  { label: '2026-2027推荐', href: '/2026-2027/' },
  { label: '使用场景', href: '/scenarios/' },
  { label: 'AI体验', href: '/ai-experience/' },
  { label: '流媒体', href: '/streaming/' },
  { label: '网络知识', href: '/network-experience/' },
  { label: '流量指南', href: '/traffic-guide/' },
  { label: '品牌资料', href: '/brands/' },
  { label: '站内搜索', href: '/search/' },
];

export const SECTION_LIST = Object.values(SECTIONS);
