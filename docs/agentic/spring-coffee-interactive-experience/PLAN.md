# Plan: spring coffee interactive experience

## Local Inventory

- Relevant files: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/components/*`, `app/lib/coffee.ts`, `public/images/*`.
- Existing patterns: Sites Vinext starter only；无可复用业务组件。
- Commands: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
- Risks: Windows 脚本环境变量语法；缺少真实品牌素材；高强度动效导致移动端卡顿。

## Approach

1. 固化 `DESIGN.md`、内容边界与原创视觉资产。
2. 建立类型安全的菜单和问答映射，完成首屏、菜单、问答、拆解、产地、活动结尾。
3. 接入 GSAP/Lenis，提供减弱动效分支与键盘可访问性。
4. 完成类型、lint、测试、生产构建和真实浏览器验收。
5. 保存 Sites 版本并部署私有预览。

## Data Or API Changes

- Schema: 无数据库。
- Migration: 无。
- External dependencies: `gsap`, `lenis`, `lucide-react`；仅在开发环境接入 React 调试工具。

## Rollback

- Rollback path: Git 提交前保留 starter 历史；站点版本可在 Sites 中回退。
- Feature flag: `prefers-reduced-motion` 自动降级；无服务器开关。
