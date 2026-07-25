# 春咖咖 · 可进入的合作提案

这是一个以合作方案为主线的单页互动站。用户先拖动门头进入真实空间，再旋转、拆解真实饮品，最后查看空间叙事、饮品共创与 72H 场景小试方案。

## 当前内容边界

- 门店与饮品均使用用户提供的真实照片；建筑效果图只标记为“建筑意向图”。
- 发布图片已重新裁切，移除社交账号水印、手机 UI 和可识别人脸；原始附件不进入 `public/`。
- 未确认的官方品名、配方、价格和产地均明确写为“待品牌确认”。
- 页面不采集用户数据，不自动播放音频，不加载外部 3D 模型。

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev -- --port 3004
```

打开 `http://localhost:3004/`。

## 验证

```bash
npm run typecheck
npm run lint
npm test
npm audit
```

`npm test` 会运行旧推荐逻辑回归、V2 门头/饮品/提案交互测试、生产构建和服务端 HTML 验证。真实浏览器 QA 还覆盖 375、768、1280 三档视口、键盘路径、控制台与图片加载。

## 结构

- `DESIGN.md`：V2 视觉、动效、素材和内容边界。
- `app/components/ImmersiveEntrance.tsx`：门头拖拽、键盘解锁和入场。
- `app/components/SpaceProof.tsx`：真实空间证据。
- `app/components/DrinkLab.tsx`：饮品旋转、拆解、信息层和切换。
- `app/components/ProposalStory.tsx`：合作方向、机制、时间线与执行清单。
- `app/styles/v2-*.css`：按基础、入口、内容、提案、响应式拆分的设计系统。
- `docs/agentic/spring-coffee-interactive-experience/`：规格、计划、决策和验证记录。

## 技术

- React 19 / Vinext / TypeScript
- GSAP ScrollTrigger / Lenis
- Pointer Events / CSS 3D / Reduced Motion
- Lucide 图标
- Sites 私有托管
