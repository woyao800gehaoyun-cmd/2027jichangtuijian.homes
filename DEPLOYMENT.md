# GitHub + Cloudflare Pages 部署指南

## 1. 基础构建参数

- 正式域名：`https://2027jichangtuijian.homes/`
- 推荐分支：`main`
- Node 版本：`22`（兼容 Node 22+ / 24）
- 构建命令：`npm run build`（自动串联 `astro build && pagefind --site dist --output-subdir pagefind`）
- 输出目录：`dist`

## 2. GitHub 仓库与 Actions 自动构建

工作流位于 `.github/workflows/deploy.yml`：
1. 每次推送到 `main` 或发起 Pull Request 时，自动执行 `npm ci`、`npm run build` 与 `npm run audit`。
2. 在 GitHub 仓库的 **Settings -> Secrets and variables -> Actions** 中配置以下 Secrets 后，`main` 分支通过审计后将自动部署至 Cloudflare Pages：
   - `CLOUDFLARE_API_TOKEN`（需包含 Cloudflare Pages Edit 权限）
   - `CLOUDFLARE_ACCOUNT_ID`
3. 严禁将 `.env`、真实密钥或 `node_modules/` 提交至 Git 仓库（已在 `.gitignore` 中排除）。

## 3. Cloudflare Pages 控制台直连部署（备选方式）

若直接在 Cloudflare Pages 控制台绑定 GitHub 仓库：
- Production branch：`main`
- Build command：`npm run build`
- Build output directory：`dist`
- Environment variables：`NODE_VERSION=22`
- Custom domains：绑定 `2027jichangtuijian.homes` 并开启 HTTPS 强制跳转。

## 4. IndexNow 推送

站点根目录已内置密钥文件 `public/a9f4c2e8b7d1403692e5f8a1c3d7b4e2.txt`。
正式上线并确认域名可访问后，可执行：

```bash
npm run indexnow -- --dry-run   # 预检将推送的 URL 列表
npm run indexnow -- --submit    # 向 api.indexnow.org 正式提交
```
