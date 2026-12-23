# 2026-2027机场推荐｜AIRPORT EXPERIENCE JOURNAL

正式域名：`https://2027jichangtuijian.homes/`

本站是围绕 **2026-2027机场推荐**、AI 网络体验、流媒体使用、远程办公、在线学习、多设备使用与网络体验知识构建的编辑部风格静态内容站与工具库（Astro + TypeScript + MDX + Content Collections + Pagefind）。

## 技术栈与目录结构

- `src/pages/`：首页（12 屏不同布局）、12 大栏目索引页、文章详情页、品牌档案页、Pagefind 站内搜索页、RSS 与 404 页。
- `src/components/`：5 大独立交互工具（`ScenarioSelector`、`TrafficEstimator`、`ExperienceCards`/`NetworkGlossary`、`BrandDirectory`、`BrandComparison`）与文章组件。
- `src/data/brands/index.ts`：动态机场品牌数据库（初始收录 11 家品牌，支持无限扩展）。
- `src/data/packages/index.ts`：动态套餐数据库。
- `src/data/keywords.ts`：关键词归属数据库。
- `src/content/articles/`：40+ 篇独立专题文章（Markdown Content Collections）。
- `scripts/audit-site.mjs`：全站 SEO、关键词归属、字数、内链、推广链接与 Pagefind 自动化审计脚本。

## 本地开发与构建

```bash
npm install
npm run dev
npm run build      # 执行 Astro 构建 + Pagefind 全文索引
npm run preview    # 本地预览 dist（含 Pagefind 搜索）
npm run audit      # 运行全站自动化审计
```

## 动态新增机场品牌

只需在 `src/data/brands/index.ts` 的 `BRANDS` 数组中追加一条 `BrandRecord`（并在 `src/data/packages/index.ts` 中维护对应套餐），首页、品牌资料库、品牌详情页、对比工具、Sitemap 与 Pagefind 索引均会自动同步更新。

详细部署说明请查阅 [DEPLOYMENT.md](./DEPLOYMENT.md)。
