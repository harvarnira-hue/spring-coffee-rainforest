"use client";

import Image from "next/image";
import { ArrowDown, MoveHorizontal, Rotate3D } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ImmersiveEntranceProps = {
  readonly onEnter: () => void;
};

type PointerOrigin = {
  readonly x: number;
  readonly y: number;
};

export function ImmersiveEntrance({ onEnter }: ImmersiveEntranceProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pointerOriginRef = useRef<PointerOrigin | null>(null);
  const unlockedRef = useRef(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const applyView = (x: number, y: number, progress: number) => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    stage.style.setProperty("--entry-x", `${x.toFixed(2)}deg`);
    stage.style.setProperty("--entry-y", `${y.toFixed(2)}deg`);
    stage.style.setProperty("--entry-shift-x", `${(y * 6).toFixed(2)}px`);
    stage.style.setProperty("--entry-shift-y", `${(x * 6).toFixed(2)}px`);
    stage.style.setProperty("--entry-progress", `${progress}%`);
    stage.closest<HTMLElement>(".entrance")?.style.setProperty(
      "--entry-progress",
      `${progress}%`,
    );
    stage.setAttribute("aria-valuenow", String(Math.round(progress)));
    if (progressRef.current) {
      progressRef.current.textContent = `${Math.round(progress)}%`;
    }
    if (progress >= 72) {
      unlockedRef.current = true;
      setIsUnlocked(true);
    }
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!query.matches) {
      return;
    }
    const frameId = window.requestAnimationFrame(() => {
      setIsUnlocked(true);
      applyView(0, 0, 100);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerOriginRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
  };

  const dragView = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = pointerOriginRef.current;
    if (!origin) {
      return;
    }
    const deltaX = event.clientX - origin.x;
    const deltaY = event.clientY - origin.y;
    const rotateY = Math.max(-8, Math.min(8, deltaX / 22));
    const rotateX = Math.max(-5, Math.min(5, -deltaY / 28));
    const progress = Math.min(100, Math.abs(deltaX) * 0.72 + Math.abs(deltaY) * 0.35);
    applyView(rotateX, rotateY, progress);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerOriginRef.current = null;
    event.currentTarget.dataset.dragging = "false";
    if (!unlockedRef.current) {
      applyView(0, 0, 0);
    }
  };

  const moveWithKeyboard = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      return;
    }
    event.preventDefault();
    applyView(
      event.key === "ArrowUp" ? 3 : event.key === "ArrowDown" ? -3 : 0,
      event.key === "ArrowLeft" ? -6 : event.key === "ArrowRight" ? 6 : 0,
      100,
    );
  };

  return (
    <section className="entrance" id="top" aria-labelledby="entrance-title">
      <div
        className="entrance__stage"
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label="拖动观察春咖咖门头，达到百分之七十二后进入合作提案"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        data-unlocked={isUnlocked}
        onPointerDown={startDrag}
        onPointerMove={dragView}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={moveWithKeyboard}
      >
        <Image
          className="entrance__garden"
          src="/images/spring-garden-v2.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          draggable={false}
          unoptimized
        />
        <div className="entrance__architecture" aria-hidden="true">
          <Image
            src="/images/spring-storefront-entrance.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 92vw, 68vw"
            draggable={false}
            unoptimized
          />
        </div>
        <div className="entrance__foliage entrance__foliage--left" aria-hidden="true" />
        <div className="entrance__foliage entrance__foliage--right" aria-hidden="true" />
        <div className="entrance__water" aria-hidden="true" />
        <div className="entrance__shade" aria-hidden="true" />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到春咖咖合作提案首页">
          <span>春咖咖</span>
          <small>SPRING COFFEE · COOPERATION PROPOSAL</small>
        </a>
        <span className="material-label">建筑意向图 × 门店实拍素材</span>
      </header>

      <div className="entrance__copy">
        <p className="kicker">A PROPOSAL YOU CAN ENTER</p>
        <h1 id="entrance-title">
          <span>把合作，</span>
          <span>做成一段</span>
          <span>可以走进去的体验。</span>
        </h1>
        <p>
          先拖动门头，看看空间如何响应你。互动完成后，再进入春咖咖的真实场景、饮品与合作方案。
        </p>
      </div>

      <div className="entrance__control">
        <div className="drag-meter" aria-hidden="true">
          <span className="drag-meter__line" />
          <MoveHorizontal size={18} strokeWidth={1.5} />
          <span ref={progressRef}>0%</span>
        </div>
        <p>
          <Rotate3D size={16} strokeWidth={1.5} />
          拖动门头，进入提案
        </p>
        <button
          className="button button--light"
          type="button"
          disabled={!isUnlocked}
          onClick={onEnter}
        >
          {isUnlocked ? "进入合作提案" : "继续拖动以解锁"}
          <ArrowDown size={18} strokeWidth={1.5} />
        </button>
      </div>

      <p className="entrance__status" aria-live="polite">
        {isUnlocked ? "入口已解锁，可以进入合作提案。" : "也可使用方向键完成互动。"}
      </p>
    </section>
  );
}
