export interface BrandRecord {
  id: string;
  rank: number;
  slug: string;
  name: string;
  tagline: string;
  featuredPlanNote: string;
  rankingReason: string;
  summary: string;
  scenarioTags: string[];
  routeInfo: string;
  stabilityFocus: string;
  supportFocus: string;
  supportedDevices: string;
  supportedClients: string;
  promoCode: string;
  registerUrl: string;
  isSponsored: boolean;
  promotionDisclosure: string;
  editorialNotes: string;
  verificationChecklist: string[];
  dataSource: string;
  verifiedAt: string;
  status: 'verified' | 'pending_verification';
}

export const BRANDS: BrandRecord[] = [
  {
    id: 'guangnianti',
    rank: 1,
    slug: 'guangnianti',
    name: '光年梯',
    tagline: '综合推荐第 1 名 · 稳健长期主力与轻量不限时兼顾',
    featuredPlanNote: '主推：限时年付小包（89元/年，每月50G）与不限时流量包（89元/200G，用完为止）',
    rankingReason:
      '把光年梯放在第一，并不是只看 18 元 120G 或 89 元年付小包的账面划算，而是站在普通消费者长期使用的角度看，它在日常稳定性、晚高峰线路抗压、连接速度和客服工单处理效率四个维度上最均衡。出问题时有人管、平时不用天天折腾换节点，再加上有 89 元 200G 不限时流量包兜底，不管是当主力还是当备用都很省心。',
    summary:
      '面向希望省心长期使用的消费者，兼顾月付常规档、89元年度轻量包与89元200G不限时流量包，综合稳定性、线路表现、速度与售后响应在本站 2026-2027 推荐序列中位列第一。',
    scenarioTags: ['日常使用', 'AI工具', '远程办公', '多设备'],
    routeInfo: '多地区常规与优化中转线路（具体节点分布以官网实时列表为准）',
    stabilityFocus: '日常与晚高峰波动小，适合作为长期主力或低维护成本方案',
    supportFocus: '工单与客服响应节奏及时，新手遇到订阅或客户端疑问容易得到明确处理',
    supportedDevices: '支持常见手机、电脑与平板多端订阅（并发条款以官网最新说明为准）',
    supportedClients: '兼容主流 Clash / Mihomo、Shadowrocket、Sing-box 等通用订阅客户端',
    promoCode: 'GNT80',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 GNT80 适用条件以结账页实时显示为准。',
    editorialNotes:
      '编辑与消费视角：如果你平时既要用 ChatGPT/Claude，又不想被每月清零的流量焦虑绑架，光年梯的 89 元 200G 不限时包和 89 元年付小包非常实用；重度用户也可以直接从 18 元 120G 或 34 元 220G 起步，先按月验证本地宽带体验再升级。',
    verificationChecklist: ['下单前核对优惠码 GNT80 实时折扣力度', '确认个人宽带晚高峰常用地区节点表现', '核对账户后台最新同时在线设备条款'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'jilianyun',
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    tagline: '综合推荐第 2 名 · 线路扎实、全档位清晰与高响应售后',
    featuredPlanNote: '首推：限时年付套餐（96元/年，每月60G）；另有不限时 399元/600G',
    rankingReason:
      '极连云排在第二，核心原因同样不止是 18 元 100G 或首推的 96 元年付（每月 60G）价格实在，而在于线路调校扎实、晚高峰速度回落控制得好，且客服处理问题的效率和态度在消费者口碑里很加分。套餐从 100G 一路覆盖到 1T 和 600G 不限时，无论是学生、AI 用户还是长期办公群体都能直接对号入座。',
    summary:
      '档位梯度完整、主打长期稳定与线路质量的综合型机场服务，首推 96 元/年（每月 60G）限时年付方案，同时提供 100G 至 1T 月付及 399 元 600G 不限时大流量包。',
    scenarioTags: ['远程办公', 'AI工具', '日常使用', '在线学习'],
    routeInfo: '多地区稳定中转与常用亚太/欧美线路（实时节点状态以官网为准）',
    stabilityFocus: '连接保持稳健，适合在线会议、长上下文 AI 对话与持续文档协作',
    supportFocus: '客服工单跟进快、排查指引清晰，减少消费者自己盲目折腾的时间成本',
    supportedDevices: '支持手机、电脑、平板等主流系统客户端',
    supportedClients: '兼容主流通用订阅协议客户端（以官网文档为准）',
    promoCode: 'JLY888',
    registerUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 JLY888 使用范围以官网结账页为准。',
    editorialNotes:
      '编辑与消费视角：极连云非常契合“先小额验证、满意后转长期”的思路。如果你每月用量在 60G 以内（查资料、用 AI、偶尔看视频），96 元限时年付折合每月仅 8 元左右，省钱又省心；若需要大量流媒体或办公同步，32 元 200G 和 60 元 500G 梯度也很平滑。',
    verificationChecklist: ['核对优惠码 JLY888 对年付/月付的适用规则', '确认所需节点地区与本地运营商晚高峰表现', '了解大流量档位与不限时包的流量倍率说明'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'kuaili',
    rank: 3,
    slug: 'kuaili',
    name: '快狸',
    tagline: '综合推荐第 3 名 · 15 元低门槛起步与流畅影音速度',
    featuredPlanNote: '热门档位：基础套餐 15元/月（50G）、小狸 22元/月（100G）、灵狸 35元/月（250G）',
    rankingReason:
      '快狸位列第三，胜在上手门槛低（15 元就能按月试水 50G）、档位命名清晰（基础/小狸/灵狸/夜狸/天狸），在日常网页打开和主流流媒体观影中的速度感很轻快。不过高端大流量档（如夜狸 95 元/500G、天狸 180 元/1T）单价相对偏高，因此更推荐给轻中度与 250G 以内的用户。',
    summary:
      '从 15 元 50G 入门到 1T 重度全覆盖的轻量至中重度服务商，兼顾低试错成本与流畅的日常及流媒体观影体验。',
    scenarioTags: ['流媒体', '日常使用', '在线学习'],
    routeInfo: '面向日常浏览与流媒体观影的多地区常规线路（以官网实时列表为准）',
    stabilityFocus: '轻中度日常与晚间视频播放体验顺滑，适合 50G–250G 区间用户',
    supportFocus: '常规工单与使用文档齐全，新手按教程导入订阅即可上手',
    supportedDevices: '支持常见桌面端与移动端设备',
    supportedClients: '兼容主流通用代理订阅客户端',
    promoCode: 'kl888',
    registerUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 kl888 实际减免以结账页为准。',
    editorialNotes:
      '编辑与消费视角：预算敏感的新手可以先拿 15 元 50G 跑一个月测测自家宽带；如果是日常追剧加刷 YouTube，35 元 250G 的“灵狸”档性价比最突出。',
    verificationChecklist: ['核对优惠码 kl888 实时可用性', '结合自身每月视频画质确认 100G 还是 250G 更合适', '核实目标流媒体平台近期地区策略'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'bianyuanjiedian',
    rank: 4,
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    tagline: '综合推荐第 4 名 · 偏重专业线路质感与开发者办公场景',
    featuredPlanNote: '热门档位：极界·标准 23.5元/月（120G）、极界·专享 35元/月（200G）、限时年付 89元/年（每月45G）',
    rankingReason:
      '边缘节点排在第四，主要因为它的产品定位偏向追求线路质感、AI 编程和远程协作的人群。基础档 23.5 元/120G 起步价略高于前三名，但在 120G–250G 区间配合 89 元年付轻量包，依然具备不错的实用性，适合对连接质感有一定要求、愿意为线路体验多付几元钱的用户。',
    summary:
      '以“极界”系列划分 120G 至 499G 套餐并辅以 89 元限时年付包的服务商，适合关注 AI 工具、远程协作与清晰档位结构的进阶用户。',
    scenarioTags: ['AI工具', '远程办公', '多设备'],
    routeInfo: '面向跨境协作与日常高频访问的多地区线路（以官网说明为准）',
    stabilityFocus: '注重长连接与办公/开发时段可用性',
    supportFocus: '提供常规售后工单与订阅支持',
    supportedDevices: '支持主流桌面及移动系统',
    supportedClients: '兼容主流通用订阅客户端',
    promoCode: 'xk808',
    registerUrl: 'https://wep.edgenovaaff.com/#/?code=usOeYuIj',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 xk808 折扣以官网结账页为准。',
    editorialNotes:
      '编辑与消费视角：如果你平时主要用 Codex、Claude、GitHub 与海外办公套件，边缘节点的极界·标准（23.5元/120G）和极界·专享（35元/200G）流量很实在；轻度用户可关注 89 元限时年付（每月 45G）。',
    verificationChecklist: ['核对优惠码 xk808 实时生效条件', '确认常用开发工具终端代理与节点地区匹配度', '查看官网最新设备并发规则'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'sujie',
    rank: 5,
    slug: 'sujie',
    name: '速界',
    tagline: '综合推荐第 5 名 · 15 元入门门槛与五档清晰阶梯',
    featuredPlanNote: '热门档位：基础 15元/月（50G）、极速版 25元/月（130G）、超速版 50元/月（260G）',
    rankingReason:
      '速界排在第五，亮点是 15 元 50G 与 25 元 130G 两个中低档位门槛友好，适合先低成本体验或作为日常备用线路；但在 550G（99元）和 1T（200元）等重度大包上价格偏高，且整体综合口碑与长期售后沉淀略逊于前两名，因此定位在第五顺位。',
    summary:
      '提供从 50G 到 1T 五档月付阶梯的机场服务，15 元基础档与 25 元 130G 极速版适合轻中度日常与多设备备用。',
    scenarioTags: ['流媒体', '多设备', '日常使用'],
    routeInfo: '多地区常规中转线路（具体节点以官网实时面板为准）',
    stabilityFocus: '轻中度浏览与视频观看表现均衡，适合按月灵活使用',
    supportFocus: '标准工单与公告渠道维护',
    supportedDevices: '支持常见手机、电脑与平板客户端',
    supportedClients: '兼容主流通用代理客户端',
    promoCode: 'sujie888',
    registerUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 sujie888 实时折扣以结账页为准。',
    editorialNotes:
      '编辑与消费视角：选速界建议重点看 15 元 50G 和 25 元 130G 这两档，配合优惠码 sujie888 入手压力小；若每月稳定需要 500G 以上，建议和前两名的大流量档位横向算一下单 GB 成本。',
    verificationChecklist: ['核对优惠码 sujie888 折扣规则', '确认晚高峰自家宽带的实际吞吐', '按需选择 130G 或 260G 档位避免过度付费'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'yunjiexian',
    rank: 6,
    slug: 'yunjiexian',
    name: '云界线',
    tagline: '精选候选品牌（随机顺位）· 300G–520G 中大流量性价比友好',
    featuredPlanNote: '热门档位：性价包 19.88元/月（100G）、进阶包 38.88元/月（300G）、年付特惠 96元/年（每月60G）',
    rankingReason:
      '前五名之后按随机顺位展示。云界线的特点是中大流量档位价格亲民——38.88 元给到 300G、68.88 元给到 520G，同时也有 96 元/年（每月 60G）的轻量年付特惠，适合流量需求在 150G–500G 区间、注重预算控制的用户作为备选对比。',
    summary:
      '覆盖 100G 至 520G 月付及 96 元年付特惠的均衡型候选品牌，适合多设备学习与中大流量日常场景。',
    scenarioTags: ['在线学习', '多设备', 'AI工具'],
    routeInfo: '常规多地区线路（实时节点信息以官网为准）',
    stabilityFocus: '满足常规学习、资料查阅与中度观影需求',
    supportFocus: '标准工单支持',
    supportedDevices: '支持常见手机、电脑与平板',
    supportedClients: '兼容主流通用订阅客户端',
    promoCode: 'yjx888',
    registerUrl: 'https://itxh888.yunjiexianaff.com/#/?code=jKaa9tWy',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 yjx888 以结账页为准。',
    editorialNotes:
      '编辑与消费视角：38.88 元 300G 的进阶包在同价位里流量给得比较大方，适合需要手机电脑共用、同时看 1080p 网课或视频的用户。',
    verificationChecklist: ['核对优惠码 yjx888 实时折扣', '优先按月测试晚高峰稳定性后再考虑年付'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'liulianyun',
    rank: 7,
    slug: 'liulianyun',
    name: '榴莲云',
    tagline: '精选候选品牌（随机顺位）· 140G 起步与 800G 大黑刺大包',
    featuredPlanNote: '热门档位：小榴莲 24元/月（140G）、猫山王 60元/月（420G）、金枕小包 96元/年（每月60G）',
    rankingReason:
      '前五名之后按随机顺位展示。榴莲云的套餐命名很有辨识度（小榴莲、好榴莲、猫山王、大黑刺），起步就是 24 元 140G，高档位 100 元给到 800G，适合平时看剧较多、觉得 100G 刚好不够用的流媒体群体参考。',
    summary:
      '以 140G 至 800G 大梯度月付和 96 元金枕年付小包为特色的候选品牌，偏向影音与中重度流量用户。',
    scenarioTags: ['流媒体', '日常使用', '在线学习'],
    routeInfo: '多地区常规线路（以官网实时节点列表为准）',
    stabilityFocus: '适合中大流量影音与日常浏览场景',
    supportFocus: '常规工单客服渠道',
    supportedDevices: '支持常见移动与桌面终端',
    supportedClients: '兼容主流通用订阅客户端',
    promoCode: 'll88',
    registerUrl: 'https://cuttlefishrose.liulianyunaff.com/#/?code=cyprZ6a1',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 ll88 以结账页为准。',
    editorialNotes:
      '编辑与消费视角：如果你每月固定消耗 200G–400G，好榴莲（40元/260G）与猫山王（60元/420G）的流量容错空间比较宽裕。',
    verificationChecklist: ['核对优惠码 ll88 适用范围', '按实际观影画质对照估算器选择档位'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'huanqiuti',
    rank: 8,
    slug: 'huanqiuti',
    name: '环球梯',
    tagline: '精选候选品牌（随机顺位）· 19 元 110G 起步与环球学生年付',
    featuredPlanNote: '热门档位：环球轻享 19元/月（110G）、环球畅享 29元/月（200G）、环球学生套餐 96元/年（每月60G）',
    rankingReason:
      '前五名之后按随机顺位展示。环球梯各档位定价非常平滑（19/29/39/52 元分别对应 110G/200G/280G/420G），并专门设置了 96 元/年（每月 60G）的环球学生套餐，对预算明确、希望单月开销控制在 30–50 元以内的用户很友好。',
    summary:
      '档位价格跨度紧凑、兼顾学生年付包与 420G 进阶档的候选品牌，适合日常办公、学习与中度影音。',
    scenarioTags: ['远程办公', '在线学习', '日常使用'],
    routeInfo: '多地区常规线路（实时地区覆盖以官网为准）',
    stabilityFocus: '档位衔接顺滑，适合预算可控的中度日常用户',
    supportFocus: '常规售后工单支持',
    supportedDevices: '支持主流多系统设备',
    supportedClients: '兼容主流通用代理订阅软件',
    promoCode: 'hq66',
    registerUrl: 'https://horizon.huanqiutiaff.com/#/?code=T2JU9Yom',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 hq66 以官网结账页为准。',
    editorialNotes:
      '编辑与消费视角：52 元 420G 的“环球进阶”在 50 元价位段里流量较充足，29 元 200G 的“环球畅享”也刚好踩中大多数人的月度主力区间。',
    verificationChecklist: ['核对优惠码 hq66 实时折扣', '确认常用办公和学术站点访问表现'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'shenxingjiasu',
    rank: 9,
    slug: 'shenxingjiasu',
    name: '神行加速',
    tagline: '精选候选品牌（随机顺位）· 68.88 元 666G 大流量尊享包',
    featuredPlanNote: '热门档位：性价比包 19.88元/月（100G）、进阶包 38.88元/月（300G）、尊享包 68.88元/月（666G）',
    rankingReason:
      '前五名之后按随机顺位展示。神行加速在 68.88 元档直接给到 666G 流量，同时保留了 19.88 元 100G、24.88 元 150G 与 96 元年付特惠版，对于家庭多设备或经常看高清视频的大流量需求者有一定吸引力。',
    summary:
      '主打清晰四档月付（100G 至 666G）与 96 元年付特惠的候选服务商，中大流量档位单 GB 成本较低。',
    scenarioTags: ['日常使用', '远程办公', '多设备'],
    routeInfo: '多地区常规线路（具体节点以官网最新公告为准）',
    stabilityFocus: '适合大流量需求或作为第二套备用订阅',
    supportFocus: '常规工单客服支持',
    supportedDevices: '支持手机、电脑、平板等主流终端',
    supportedClients: '兼容主流通用订阅协议客户端',
    promoCode: 'sx0077',
    registerUrl: 'https://horizon.shenxingaff.com/#/?code=NoIi63DT',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 sx0077 以结账页为准。',
    editorialNotes:
      '编辑与消费视角：如果家里有多台设备共享或者经常看 1080p/4K 视频，68.88 元 666G 的尊享包值得先买一个月实测本地宽带兼容度。',
    verificationChecklist: ['核对优惠码 sx0077 实时优惠', '留意大流量档位是否存在特定高倍率节点'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'dalaoyun',
    rank: 10,
    slug: 'dalaoyun',
    name: '大佬云',
    tagline: '精选候选品牌（随机顺位）· 100G 至 600G 梯度与 96 元福利小包',
    featuredPlanNote: '热门档位：财云·福利版 19.99元/月（100G）、凌云·基础版 43元/月（300G）、限时福利小包 96元/年（每月60G）',
    rankingReason:
      '前五名之后按随机顺位展示。大佬云提供 19.99 元 100G、25 元 150G、43 元 300G、73 元 600G 以及 96 元/年（每月 60G）限时福利小包，整体结构规整，适合预算明确、希望在主流价位段多做横向比较的用户。',
    summary:
      '覆盖 100G 到 600G 四档月付及 96 元年付小包的候选品牌，适合日常浏览、在线学习与家庭轻中度多设备。',
    scenarioTags: ['日常使用', '在线学习', '多设备'],
    routeInfo: '多地区常规线路（以官网面板实时展示为准）',
    stabilityFocus: '常规轻中度使用与备用线路备选',
    supportFocus: '标准工单支持',
    supportedDevices: '支持主流移动与桌面设备',
    supportedClients: '兼容主流通用订阅客户端',
    promoCode: 'dly88',
    registerUrl: 'https://horizon.dalaoyunaff.com/#/?code=KNc2nhx0',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 dly88 以官网实时规则为准。',
    editorialNotes:
      '编辑与消费视角：初云·进阶版（25元/150G）和财云·福利版（19.99元/100G）差价不大但多 50G，实际使用中容错率更高。',
    verificationChecklist: ['核对优惠码 dly88 适用套餐', '先按月验证常用网站与晚高峰表现'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
  {
    id: 'shandianshu',
    rank: 11,
    slug: 'shandianshu',
    name: '闪电鼠',
    tagline: '精选候选品牌（随机顺位）· 19.88 元起步与 500G 雷霆版',
    featuredPlanNote: '热门档位：性价版 19.88元/月（100G）、疾速版 38.88元/月（250G）、限时钜惠小包 96元/年（每月60G）',
    rankingReason:
      '前五名之后按随机顺位展示。闪电鼠覆盖 100G、150G、250G、500G 四档月付及 96 元年付小包，定价贴近市场常见区间，适合作为预算 20–40 元档位的横向备选之一。',
    summary:
      '提供 19.88 元至 68.88 元四档月付和 96 元年付小包的候选品牌，兼顾轻度日常与中度影音需求。',
    scenarioTags: ['流媒体', 'AI工具', '日常使用'],
    routeInfo: '多地区常规线路（具体节点分布以官网为准）',
    stabilityFocus: '常规浏览与日常多场景备选',
    supportFocus: '常规工单客服渠道',
    supportedDevices: '支持常见桌面端与移动端',
    supportedClients: '兼容主流通用订阅客户端',
    promoCode: 'sd88',
    registerUrl: 'https://horizo.shandianshuaff.com/#/?code=6EkHC3eo',
    isSponsored: true,
    promotionDisclosure: '合作推广链接（已标注 rel="nofollow sponsored noopener"），优惠码 sd88 以官网结账页为准。',
    editorialNotes:
      '编辑与消费视角：名称带有速度元素不代表免去本地宽带测试，建议依然先从 19.88 元性价版或 24.88 元进阶版按月体验。',
    verificationChecklist: ['核对优惠码 sd88 实时可用性', '结合本地运营商晚高峰表现决定是否长期续费'],
    dataSource: '2026-12-23 核实收录的公开套餐表、优惠码与跳转入口',
    verifiedAt: '2026-12-23',
    status: 'verified',
  },
];

export function getAllBrands(): BrandRecord[] {
  return [...BRANDS].sort((a, b) => a.rank - b.rank);
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getBrandsByScenario(tag: string): BrandRecord[] {
  const sorted = getAllBrands();
  if (!tag || tag === '全部') return sorted;
  return sorted.filter((b) => b.scenarioTags.includes(tag));
}
