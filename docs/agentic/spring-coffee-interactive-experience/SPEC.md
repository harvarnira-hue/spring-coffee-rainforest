# Spec: spring coffee interactive experience

Status: approved
Owner: main-agent
Created: 2026-07-25

## Outcome

- User outcome: 从雨林咖啡馆门头进入，选择饮品或完成三道问答，获得个性化咖啡推荐，并查看杯体风味拆解、产地故事和活动机制。
- Business value: 用低成本互动概念站验证“咖啡品牌 × 设计 Agent × 72 小时试营业”的传播体验。
- Success signal: 首屏、菜单、问答、推荐、拆解、产地、活动六段均可在桌面与手机浏览器完成。

## Scope

- In scope: 单页 React 体验、三杯概念菜单、三题推荐、杯体拆解、产地滚动、活动结尾、响应式与减弱动效。
- Out of scope: 支付、下单、账号、真实库存、后台管理、外部 CRM、真实品牌数据写入。
- Must not change: 不虚构为品牌官方菜单；不添加自动播放音频；不使用错误品牌素材。

## Users And Scenarios

- Primary user: 对春咖咖项目、活动合作或新型咖啡体验感兴趣的访客。
- Scenario 1: 点击门头进入，直接浏览三杯概念风味。
- Scenario 2: 完成三题偏好问答，打开推荐咖啡的风味与产地解释。
- Scenario 3: 查看 72 小时咖啡馆试运营的队伍与资助机制。

## Acceptance Criteria

- AC-1: 首屏以真实感门头图为核心，点击“推门入境”滚动至菜单。
- AC-2: 菜单三项可展开，名称、短句和风味标签均可读。
- AC-3: 三题问答支持选择、后退、重新测试，并稳定映射至三种推荐之一。
- AC-4: 推荐后可触发杯体分层拆解，显示豆种/处理/香气/口感/余韵五类信息。
- AC-5: 产地故事随滚动显示三个节点，活动结尾完整呈现 4→最多2→1000元/队→72小时。
- AC-6: 375、768、1280 宽度无横向溢出，键盘焦点可见，减少动效设置生效。
- AC-7: 生产构建、类型检查、lint、行为测试通过，并用真实浏览器完成关键路径。

## Constraints

- Technical: Next/React/Vinext，部署到 Sites；组件 TSX 文件控制在 250 行以内。
- Product: 当前使用原创概念图，真实菜单与溯源数据接入后替换。
- Security/privacy: 无表单采集、无第三方追踪、无敏感信息。
- Rollout: 先发布私有预览，用户确认后再决定公开传播。

## Open Questions

- Q-1: 真实门头、Logo、菜单与产地批次素材待品牌方补充，不阻塞概念原型。
