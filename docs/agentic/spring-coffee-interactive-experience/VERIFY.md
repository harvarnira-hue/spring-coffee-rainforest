# Verification: spring coffee interactive experience V2

## Planned Checks

- Unit: 旧推荐逻辑回归；门头键盘解锁；饮品键盘旋转、拆解与信息层；提案方向与清单。
- Engineering: `npm run typecheck`, `npm run lint`, `npm test`, `npm audit`.
- Integration: 服务端 HTML 包含 V2 门头、真实空间、饮品实验室、合作方案与安全裁切图片。
- Browser/manual: 指针门头、键盘门头、进入真实空间、饮品旋转/拆解/逐层点击/前后切换、提案方向/数字/清单/回顶。
- Responsive: 375 × 812、768 × 900、1280 × 900，无横向溢出或中文孤字。
- Security: 公开素材无社交账号、手机 UI、可识别人脸；无数据采集和外部请求；生产/开发依赖审计均为 0。

## Evidence Log

| Check | Command or Method | Result | Notes |
| --- | --- | --- | --- |
| 初始 V2 工程检查 | typecheck / lint / test / build | pass | V2 主体首次实现后通过 |
| 初始真实浏览器 QA | in-app browser `http://localhost:3004/` | revise | 发现移动标题断行、饮品信息层点击命中和素材隐私问题 |
| 视觉双审查 | 12 个新鲜截图 | revise | 已修语义分行、遮罩、提案停稳捕获、信息层位置与负字距 |
| 代码/安全审查 | 5 路独立 review | revise | 已修 CSS 单位、拆分样式、V2 交互测试、图片水印/人脸、完整依赖审计 |
| 最终 V2 工程检查 | `npm run typecheck`; `npm run lint`; `npm run test:unit`; `npm run build`; `npm audit --json`; no-excuse checker; React Doctor | pass | 7 项单元/交互测试通过；完整依赖审计 0；React Doctor 0 error，8 个 V1/平台遗留 warning |
| 最终真实浏览器 QA | in-app browser `http://localhost:3004/` + 12 张最终 PNG + 参考并置图 | pass | 门头键盘解锁、饮品键盘旋转/拆解/配方层点击、提案方向切换均实测；375/768/1280 已复核；控制台 0 error |
| 最终独立复审 | code / context / security / manual QA / goal / visual A / visual B | pass | 7 路最终结论均为 PASS，无阻断项 |
| Sites V2 部署 | pending | pending | 通过全部闸门后保存 |

## Boundaries

- 未验证品牌正式品名、配方、价格和产地；页面明确标为待确认。
- 当前数字只按已确认方案表达：4 支团队、最多 2 支、每队最高 ¥1000、72H 小试。
- 生产 URL 为私有 Sites 页面；自动浏览器可验证登录闸门和平台部署状态，生产域内完整互动需要所有者会话。
