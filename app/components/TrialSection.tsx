"use client";

import { ArrowUp, Clock3 } from "lucide-react";
import { useState } from "react";

const trialSteps = [
  { value: "4", label: "支创意队伍入场" },
  { value: "≤2", label: "支方案进入场景小试" },
  { value: "¥1000", label: "每队最高支持" },
  { value: "72H", label: "完成咖啡场景小试" },
] as const;

const actionNotes = {
  报名概念共创: "报名时间与参与方式将在活动规则确认后开放。",
  了解合作: "品牌合作资料与对接方式将在正式版本接入。",
  到店体验: "真实门店地址、营业时间与可售菜单待品牌确认。",
} as const;

type TrialAction = keyof typeof actionNotes;

export function TrialSection() {
  const [selectedAction, setSelectedAction] = useState<TrialAction | null>(null);

  return (
    <section className="trial-section" id="trial" aria-labelledby="trial-title">
      <div className="trial-section__orbit" aria-hidden="true" />
      <div className="trial-content section-reveal">
        <p className="eyebrow">FINAL CHAPTER · 72H PILOT</p>
        <h2 id="trial-title">
          <span className="title-line">把一次设计提案，</span>
          <span className="title-line">变成 72 小时场景小试。</span>
        </h2>
        <p className="trial-content__lead">
          4 支队伍共同提出体验方案，最多 2 支获得场景小试机会；每支最高获得 1000
          元支持，在 72 小时内完成一次咖啡场景小试。
        </p>
        <div className="trial-grid">
          {trialSteps.map((step, index) => (
            <article className="trial-stat" key={step.value}>
              <span className="trial-stat__index">0{index + 1}</span>
              <strong>{step.value}</strong>
              <p>{step.label}</p>
            </article>
          ))}
        </div>
        <div className="trial-actions" aria-label="活动行动选项">
          {(Object.keys(actionNotes) as TrialAction[]).map((action) => (
            <button
              className="text-button"
              type="button"
              key={action}
              onClick={() => setSelectedAction(action)}
              aria-pressed={selectedAction === action}
            >
              {action}
            </button>
          ))}
        </div>
        {selectedAction ? (
          <p className="trial-action-note" aria-live="polite">
            <strong>{selectedAction}</strong>
            {actionNotes[selectedAction]}
          </p>
        ) : null}
        <a className="primary-button" href="#top">
          <ArrowUp size={18} />
          回到门头
        </a>
        <p className="trial-content__foot">
          <Clock3 size={15} />
          活动规则以最终发布版本为准
        </p>
      </div>
    </section>
  );
}
