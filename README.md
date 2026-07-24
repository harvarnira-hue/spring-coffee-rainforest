# 春咖咖 · 雨林咖啡互动体验

一个从雨夜门头进入、经过概念菜单与三题味觉测试，再展开咖啡风味、云南产地和 72 小时场景小试机制的单页互动站。

## 当前内容边界

- 门头、产品与产地图均为本项目原创概念视觉。
- 三杯饮品名称、配方和溯源信息是体验演示，不代表品牌官方菜单。
- 正式上线前需要用品牌确认的 Logo、实拍门头、真实菜单和批次数据替换。
- 页面不采集用户数据，不自动播放音频。

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
```

打开 `http://localhost:3000/`。

## 验证

```bash
npm run typecheck
npm run lint
npm test
```

`npm test` 会运行推荐逻辑单元测试、生产构建和服务端 HTML 渲染测试。

> Windows 上 `vinext start` 0.0.50 的本地静态文件缓存会保留反斜杠，可能导致生产资源 404。开发服务器与 Sites 的 Linux 生产部署不受此本机路径问题影响。

## 结构

- `DESIGN.md`：视觉系统、动效语言和响应式约束。
- `app/components/`：首屏、菜单、问答、杯体拆解、产地与活动章节。
- `app/lib/coffee.ts`：类型安全的概念菜单与推荐规则。
- `public/images/`：原创主视觉与产品/产地图片。
- `docs/agentic/spring-coffee-interactive-experience/`：需求、计划、决策与验证记录。

## 设计与技术

- React 19 / Vinext / TypeScript
- GSAP ScrollTrigger / Lenis
- Lucide 图标
- Sites 托管
