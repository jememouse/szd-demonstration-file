# 从标准印品到非标智造 · 互动演示

“智印未来，印育新机”交流会（深圳职业技术大学，2026-12-04–05）演讲用的 32 页互动网页。

- 线上地址：https://ppt.packomni.com （备用 https://ppt.animae.cc ）
- 技术形态：单文件 `public/index.html` + 静态资源，托管于 Cloudflare Workers Static Assets
- 快捷键：`←/→` 翻页，`T` 切换主题，`F` 全屏，`M` 缩略图导航

## 本地预览与部署

```bash
# 本地预览（端口可自行调整）
pnpm --allow-build=esbuild --allow-build=workerd dlx wrangler dev --port 18787

# 部署
pnpm --allow-build=esbuild --allow-build=workerd dlx wrangler deploy
```

## 说明

- 所有图片统一为 WebP；增删图片后需同步 `index.html` 中的 `IMG_MANIFEST` 与 `public/sw.js` 的预缓存清单（并提升 `CACHE_NAME` 版本号）。
- 盒艺家相关运营数据为理想/标准电商示意数据，并非平台实际运营数据。
