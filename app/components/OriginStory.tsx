"use client";

import Image from "next/image";
import { useState } from "react";

const originSteps = [
  {
    number: "01",
    title: "云雾高地",
    body: "昼夜温差把果实的甜感慢慢留住。",
    detail: "海拔、庄园与品种将在品牌批次确认后接入。",
  },
  {
    number: "02",
    title: "雨林共生",
    body: "咖啡树在多层植被的阴影里缓慢成熟。",
    detail: "遮荫树种与生态种植信息将在实地资料接入后展示。",
  },
  {
    number: "03",
    title: "风味入杯",
    body: "处理、烘焙与萃取，把产地线索重新展开。",
    detail: "处理法、烘焙曲线和萃取参数将在菜单定稿后关联。",
  },
] as const;

export function OriginStory() {
  const [activeStep, setActiveStep] = useState(0);
  const [showBatch, setShowBatch] = useState(false);
  const selected = originSteps[activeStep];
  if (!selected) {
    throw new Error(`Missing origin step ${activeStep + 1}.`);
  }

  return (
    <section className="origin-section" id="origin" aria-labelledby="origin-title">
      <div className="origin-media section-reveal">
        <Image
          src="/images/yunnan-origin.png"
          alt="晨雾中的云南山地咖啡园与成熟咖啡果"
          fill
          sizes="(max-width: 900px) 100vw, 53vw"
          unoptimized
        />
        <div className="origin-media__veil" aria-hidden="true" />
        <p className="origin-media__location">
          24°N
          <span>YUNNAN HIGHLANDS</span>
        </p>
      </div>

      <div className="origin-story section-reveal">
        <p className="eyebrow">CHAPTER 03 · FROM THE FOREST</p>
        <h2 id="origin-title">每一种风味，先是一段地形。</h2>
        <p className="origin-story__lead">
          这条概念路径把“气候—生长—入杯”连在一起。正式版本将接入品牌确认的庄园、海拔与批次数据。
        </p>
        <div className="origin-track">
          {originSteps.map((step, index) => (
            <article
              className="origin-step"
              data-active={selected.number === step.number}
              key={step.number}
            >
              <button
                className="origin-step__node"
                type="button"
                onClick={() => setActiveStep(index)}
                aria-label={`查看${step.title}节点`}
                aria-pressed={selected.number === step.number}
              >
                {step.number}
              </button>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
        <label className="origin-scrubber">
          <span>拖动产地路径</span>
          <input
            type="range"
            min="0"
            max={originSteps.length - 1}
            step="1"
            value={activeStep}
            onChange={(event) => setActiveStep(Number(event.target.value))}
            aria-label="拖动切换产地节点"
          />
        </label>
        <div className="origin-detail" aria-live="polite">
          <span>CONCEPT TRACE / {selected.number}</span>
          <strong>{selected.title}</strong>
          <p>{selected.detail}</p>
          <button
            className="text-button"
            type="button"
            onClick={() => setShowBatch((value) => !value)}
            aria-expanded={showBatch}
          >
            {showBatch ? "收起概念批次" : "查看概念批次"}
          </button>
          {showBatch ? (
            <p className="origin-detail__batch">
              批次编号、庄园、海拔与采收季待品牌实地资料确认后接入。
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
