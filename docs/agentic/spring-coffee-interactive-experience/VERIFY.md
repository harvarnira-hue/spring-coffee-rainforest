# Verification: spring coffee interactive experience

## Planned Checks

- Unit: 三种推荐分支和题目顺序。
- Typecheck: `npm run typecheck`。
- Lint: `npm run lint`。
- Build: `npm run build`。
- Integration: 渲染 HTML 包含关键章节和图片。
- Browser/manual: 进入、菜单展开、三题、后退、推荐、拆解、重测；375/768/1280。
- Security or permission: 无数据采集；私有部署。

## Evidence Log

| Check | Command or Method | Result | Notes |
| --- | --- | --- | --- |
| 推荐逻辑 | `npm run test:unit` | pass | Vitest 1 文件、4 用例通过 |
| 类型检查 | `npm run typecheck` | pass | TypeScript 零错误 |
| Lint | `npm run lint` | pass | ESLint 零错误 |
| 完整测试 | `npm test` | pass | 单元、生产构建、渲染 HTML 全部通过 |
| 代码规则 | `check-no-excuse-rules.ts .` | pass | 17 个 TS/TSX 文件无违规 |
| 依赖审计 | `npm audit --audit-level=low` | pass | 0 个漏洞 |
| 桌面关键路径 | in-app browser `http://localhost:3002/` | pass | 门头转场、菜单、三题/返回/结果、拆解、产地、行动入口 |
| 响应式 | 375 / 768 / 1280 浏览器视口 | pass | 三档均 `scrollWidth == clientWidth`，无横向溢出 |
| 资源加载 | 浏览器检查所有关键图片 | pass | 门头、室内、产品主图、拆解图、产地图均完整加载 |
| 私有生产预览 | Sites 部署与线上浏览器复核 | pending | 完成版本保存后补录 |

## Gaps

- Not verified: 真实品牌菜单与产地批次。
- Why: 用户尚未提供官方素材。
- Follow-up: 品牌确认后替换 `app/lib/coffee.ts` 与 `public/images`。
