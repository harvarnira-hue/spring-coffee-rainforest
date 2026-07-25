# Tasks: spring coffee interactive experience

| ID | Task | Owner | Write Scope | Depends On | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- |
| T-1 | 固化验收标准与视觉系统 | main-agent | `DESIGN.md`, `docs/agentic` | none | SPEC/DESIGN 完整 | completed |
| T-2 | 建立菜单与推荐模型 | main-agent | `app/lib` | T-1 | 单元测试 | completed |
| T-3 | 实现六段互动体验 | main-agent | `app/components`, `app/page.tsx`, `app/globals.css` | T-2 | 浏览器关键路径 | completed |
| T-4 | 完成工程验证 | main-agent | tests/config | T-3 | typecheck/lint/test/build | completed |
| T-5 | 完成视觉 QA 与部署 | main-agent | read-only + Sites | T-4 | 375/768/1280 + production URL | completed |
| T-6 | 接入并安全裁切真实门店与饮品素材 | main-agent | `public/images`, `DESIGN.md` | T-5 | 来源映射完整，无水印/人脸/手机 UI | completed |
| T-7 | 重构为空间/饮品/合作提案主线 | main-agent | V2 components + `app/styles` | T-6 | 拖拽、键盘、拆解、信息层、方案选择可用 | completed |
| T-8 | 完成 V2 工程与浏览器 QA | main-agent | tests + read-only | T-7 | typecheck/lint/test/build + 375/768/1280 | completed |
| T-9 | 保存并部署 Sites V2 私有版本 | main-agent | Sites | T-8 | production deployment succeeded | pending |
