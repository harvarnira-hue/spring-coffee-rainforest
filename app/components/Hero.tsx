"use client";

import Image from "next/image";
import { ArrowDown, CloudRain } from "lucide-react";
import { useEffect, useState } from "react";

type HeroProps = {
  readonly onEnter: () => void;
};

export function Hero({ onEnter }: HeroProps) {
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    if (!isEntering) {
      return;
    }
    const timer = window.setTimeout(onEnter, 1400);
    return () => window.clearTimeout(timer);
  }, [isEntering, onEnter]);

  return (
    <section
      className="hero"
      data-entering={isEntering}
      aria-labelledby="hero-title"
    >
      <Image
        className="hero__image"
        src="/images/storefront.png"
        alt="雨夜雨林中亮着暖光的咖啡馆门头"
        fill
        priority
        sizes="100vw"
        unoptimized
      />
      <Image
        className="hero__interior"
        src="/images/coffee-interior.png"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        unoptimized
      />
      <div className="hero__veil" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="回到春咖咖首页">
          <span className="wordmark__main">春咖咖</span>
          <span className="wordmark__sub">RAINFOREST COFFEE</span>
        </a>
        <span className="concept-badge">
          <CloudRain size={14} strokeWidth={1.5} />
          互动概念预览
        </span>
      </header>

      <div className="hero__content" id="top">
        <p className="eyebrow hero-reveal">YUNNAN · AFTER THE RAIN</p>
        <h1 className="hero-reveal" id="hero-title">
          <span className="title-line">从一场雨，</span>
          <span className="title-line">进入一杯咖啡。</span>
        </h1>
        <p className="hero__lead hero-reveal">
          推开门。让你的味觉偏好，带你穿过云南雨林。
        </p>
      </div>

      <button
        className="door-trigger hero-reveal"
        type="button"
        onClick={() => setIsEntering(true)}
        disabled={isEntering}
      >
        <span className="door-trigger__line" aria-hidden="true" />
        <span>推门入境</span>
        <ArrowDown size={18} strokeWidth={1.5} />
      </button>

      <p className="hero__note">
        原创视觉概念。真实门头、菜单与溯源数据将在品牌确认后替换。
      </p>
      <p className="entrance-status" aria-live="polite">
        {isEntering ? "穿过门廊，正在进入雨林吧台…" : ""}
      </p>
    </section>
  );
}
