# Decisions: spring coffee interactive experience

| Date | Decision | Alternatives | Reason | Owner |
| --- | --- | --- | --- | --- |
| 2026-07-25 | 使用原创概念视觉，真实品牌素材后接 | 搜索图直接拼贴 | 搜索结果无法证明品牌归属，避免错用与侵权 | main-agent |
| 2026-07-25 | 推荐结果标记为概念风味 | 虚构为品牌真实产品 | 未获得菜单与溯源数据 | main-agent |
| 2026-07-25 | GSAP/Lenis + DOM 图层 | 整站 WebGL/Spline 嵌入 | 保留高级动效同时降低移动端性能和维护风险 | main-agent |
| 2026-07-25 | 默认私有部署 | 直接公开发布 | 便于先审美与内容确认 | main-agent |
| 2026-07-25 | V2 使用用户提供的真实门店与饮品照片 | 继续使用原创概念图 | 用户要求真实呈现，且已提供可用素材 | main-agent |
| 2026-07-25 | 合作提案成为主线，品牌展示成为证据 | 活动只作为尾章 | 当前目标是用互动网站展示合作方案 | main-agent |
| 2026-07-25 | 使用 Pointer Events + CSS 3D 做门头与饮品 | 引入 Three.js/Spline/WebGL | 真实照片没有 3D 模型；此方案可达成拖拽反馈并降低移动端成本 | main-agent |
| 2026-07-25 | 饮品只写实拍编号与可见元素 | 推断官方品名和配方 | 官方菜单与配方未提供，避免虚构 | main-agent |
