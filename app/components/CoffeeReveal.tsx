"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveDown } from "lucide-react";
import type { CoffeeProfile } from "@/app/lib/coffee";

type CoffeeRevealProps = {
  readonly profile: CoffeeProfile;
};

export function CoffeeReveal({ profile }: CoffeeRevealProps) {
  const [isExploded, setIsExploded] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const focusedLayer = profile.layers[activeLayer];

  if (!focusedLayer) {
    throw new Error(`Missing flavor layer ${activeLayer + 1}.`);
  }

  return (
    <section className="section reveal-section" id="reveal" aria-labelledby="reveal-title">
      <div className="section-heading section-reveal">
        <div>
          <p className="eyebrow">CHAPTER 02 · INSIDE THE CUP</p>
          <h2 id="reveal-title">把这一杯，拆给你看</h2>
        </div>
        <p className="section-heading__copy">
          当前展示为创意风味方向，真实豆种、处理法与批次信息待品牌确认。
        </p>
      </div>

      <div className="coffee-stage section-reveal" data-exploded={isExploded}>
        <div className="coffee-stage__media">
          <div className="coffee-stage__halo" aria-hidden="true" />
          <Image
            className="coffee-stage__base"
            src={`/images/${profile.id}-portrait.png`}
            alt={`以雨林氛围呈现的${profile.name}概念产品图`}
            width={1080}
            height={1350}
            sizes="(max-width: 900px) 82vw, 42vw"
            unoptimized
          />
          <Image
            className="coffee-stage__exploded"
            src={`/images/${profile.id}-exploded.png`}
            alt={`${profile.name}的冰、液体与风味原料悬浮拆解图`}
            width={1080}
            height={1350}
            sizes="(max-width: 900px) 82vw, 42vw"
            unoptimized
          />
          <p className="coffee-stage__caption">
            {profile.englishName}
            <strong>{profile.name}</strong>
          </p>
          <span className="coffee-stage__mode" aria-hidden="true">
            {isExploded ? "VISUAL DECONSTRUCTION" : "PRODUCT PORTRAIT"}
          </span>
        </div>

        <div className="layer-list">
          {profile.layers.map((layer, index) => (
            <button
              className="flavor-layer"
              data-layer={index}
              data-active={activeLayer === index}
              key={layer.label}
              type="button"
              onClick={() => setActiveLayer(index)}
              aria-label={`聚焦${layer.label}：${layer.value}`}
              aria-pressed={activeLayer === index}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{layer.label}</p>
                <strong>{layer.value}</strong>
              </div>
            </button>
          ))}
          <p className="layer-focus" aria-live="polite">
            FOCUS / {String(activeLayer + 1).padStart(2, "0")}
            <strong>{focusedLayer.label}</strong>
            <span>{focusedLayer.value}</span>
          </p>
        </div>

        <button
          className="primary-button coffee-stage__action"
          type="button"
          onClick={() => setIsExploded((value) => !value)}
          aria-pressed={isExploded}
        >
          <MoveDown size={18} />
          {isExploded ? "收拢风味层" : "展开这杯咖啡"}
        </button>
      </div>
    </section>
  );
}
