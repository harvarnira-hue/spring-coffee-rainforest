# Tasks: spring coffee interactive experience

| ID | Task | Owner | Write Scope | Depends On | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- |
| T-1 | 固化验收标准与视觉系统 | main-agent | `DESIGN.md`, `docs/agentic` | none | SPEC/DESIGN 完整 | completed |
| T-2 | 建立菜单与推荐模型 | main-agent | `app/lib` | T-1 | 单元测试 | completed |
| T-3 | 实现六段互动体验 | main-agent | `app/components`, `app/page.tsx`, `app/globals.css` | T-2 | 浏览器关键路径 | completed |
| T-4 | 完成工程验证 | main-agent | tests/config | T-3 | typecheck/lint/test/build | completed |
| T-5 | 完成视觉 QA 与部署 | main-agent | read-only + Sites | T-4 | 375/768/1280 + production URL | in_progress |
