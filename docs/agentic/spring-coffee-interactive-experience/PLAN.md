# Plan: spring coffee interactive experience

## Local Inventory

- Relevant files: `app/page.tsx`, `app/layout.tsx`, `app/v2.css`, `app/styles/v2-*.css`, V2 components, `public/images/spring-*-v2.webp`.
- Existing patterns: 已有 GSAP/Lenis 单页体验、Sites 部署和设计 token；保留技术栈，替换信息架构与交互主线。
- Commands: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
- Risks: Windows 脚本环境变量语法；缺少真实品牌素材；高强度动效导致移动端卡顿。

## Approach

1. 固化 V2 `DESIGN.md`、真实素材映射与合作事实边界。
2. 将原“菜单/问答/产地”主线改为“空间/饮品/方案”主线。
3. 用 Pointer Events + CSS 3D 实现门头拖拽和饮品旋转/拆解，不引入 WebGL 模型依赖。
4. 增加合作方向选择、交付物、分工与四步轨道；保留减少动效和键盘路径。
5. 对发布素材执行隐私裁切，完成类型、lint、交互测试、生产构建、真实浏览器验收和 Sites 私有部署。

## Data Or API Changes

- Schema: 无数据库。
- Migration: 无。
- External dependencies: 不新增运行时依赖；继续使用 `gsap`, `lenis`, `lucide-react`。

## Rollback

- Rollback path: Git 提交前保留 starter 历史；站点版本可在 Sites 中回退。
- Feature flag: `prefers-reduced-motion` 自动降级；无服务器开关。
