"use client";

import { ArrowUp, Check, ChevronRight, ClipboardList, Clock3, Sparkles } from "lucide-react";
import { useState } from "react";

const directions = [
  {
    id: "space",
    name: "空间叙事",
    line: "把门店动线、建筑和真实质感做成可进入的数字提案。",
    deliverables: ["真实素材梳理", "互动提案站", "桌面与移动端私有预览"],
  },
  {
    id: "drink",
    name: "饮品共创",
    line: "用实拍、拆解和品牌确认流程，把饮品变成可传播内容。",
    deliverables: ["饮品信息确认表", "产品互动拆解", "内容传播素材框架"],
  },
  {
    id: "pilot",
    name: "72H 场景小试",
    line: "把设计提案放进真实门店，以小投入验证一次现场体验。",
    deliverables: ["团队方案筛选", "小试执行清单", "现场复盘与后续建议"],
  },
] as const;

const facts = [
  ["4", "支创意团队"],
  ["≤2", "支进入场景小试"],
  ["¥1000", "每队最高启动支持"],
  ["72H", "咖啡场景小试"],
] as const;

const timeline = [
  ["01", "确认", "门店素材、饮品信息、合作边界"],
  ["02", "共创", "完成互动原型与方案评审"],
  ["03", "小试", "最多两支方案进入 72 小时场景"],
  ["04", "复盘", "沉淀可继续、需调整与不继续的证据"],
] as const;

export function ProposalStory() {
  const [activeDirection, setActiveDirection] = useState(0);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const direction = directions[activeDirection];

  if (!direction) {
    return null;
  }

  return (
    <section className="proposal" id="proposal" aria-labelledby="proposal-title">
      <div className="proposal__header section-reveal">
        <p className="kicker">03 · THE PROPOSAL</p>
        <h2 id="proposal-title">
          <span>合作方案，</span>
          <span>不放在最后。</span>
        </h2>
        <p>
          前面的空间和饮品互动不是附加展示，而是方案本身的第一版证明：真实素材可被重组，产品可被解释，活动可被小步验证。
        </p>
      </div>

      <div className="direction-switcher section-reveal" aria-label="选择合作方向">
        {directions.map((item, index) => (
          <button
            type="button"
            key={item.id}
            data-active={activeDirection === index}
            aria-pressed={activeDirection === index}
            onClick={() => setActiveDirection(index)}
          >
            <span>0{index + 1}</span>
            <strong>{item.name}</strong>
            <small>{item.line}</small>
            <ChevronRight size={19} strokeWidth={1.5} />
          </button>
        ))}
      </div>

      <div className="direction-detail section-reveal" aria-live="polite">
        <div>
          <p>当前聚焦</p>
          <h3>{direction.name}</h3>
          <span>{direction.line}</span>
        </div>
        <ul>
          {direction.deliverables.map((item) => (
            <li key={item}>
              <Check size={16} strokeWidth={1.7} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="proposal-facts section-reveal" aria-label="合作机制">
        {facts.map(([value, label], index) => (
          <article key={value}>
            <span>0{index + 1}</span>
            <strong>{value}</strong>
            <p>{label}</p>
          </article>
        ))}
      </div>

      <div className="proposal-timeline section-reveal">
        <div className="proposal-timeline__intro">
          <ClipboardList size={24} strokeWidth={1.4} />
          <p className="kicker">HOW WE MOVE</p>
          <h3>从确认素材，到完成一次可复盘的小试。</h3>
        </div>
        <ol>
          {timeline.map(([index, title, detail]) => (
            <li key={index}>
              <span>{index}</span>
              <strong>{title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="proposal-roles section-reveal">
        <article>
          <p className="kicker">春咖咖提供</p>
          <h3>真实与判断</h3>
          <p>确认门店与饮品素材、品牌边界、现场可执行条件，并对最终内容做审批。</p>
        </article>
        <article>
          <p className="kicker">共创方负责</p>
          <h3>体验与落地</h3>
          <p>完成互动提案、内容结构、技术实现、小试执行与复盘材料。</p>
        </article>
      </div>

      <div className="proposal-close section-reveal">
        <Sparkles size={28} strokeWidth={1.3} />
        <p className="kicker">THE NEXT STEP</p>
        <h3>让这间店，不只被看见，也被体验、被理解、被合作。</h3>
        <div>
          <button
            className="button button--light"
            type="button"
            onClick={() => setIsChecklistOpen((value) => !value)}
            aria-expanded={isChecklistOpen}
          >
            {isChecklistOpen ? "收起执行清单" : "展开执行清单"}
            <ChevronRight size={18} />
          </button>
          <a className="text-action" href="#top">
            回到门头
            <ArrowUp size={18} />
          </a>
        </div>
        {isChecklistOpen ? (
          <div className="proposal-checklist" aria-live="polite">
            <p><Check size={15} /> 第 1 步：确认品牌名、Logo、饮品正式名称与可用素材。</p>
            <p><Check size={15} /> 第 2 步：确认合作方向与 72 小时小试的时间窗口。</p>
            <p><Check size={15} /> 第 3 步：在私有预览中审完文案、交互和移动端表现。</p>
          </div>
        ) : null}
        <small>
          <Clock3 size={14} />
          当前为初步合作提案；不承诺销售、流量、正式采购或长期合作结果。
        </small>
      </div>
    </section>
  );
}
