"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, MoveHorizontal, ScanLine } from "lucide-react";
import { useRef, useState } from "react";
import { drinks } from "../lib/drinks";

type PointerOrigin = {
  readonly x: number;
  readonly y: number;
};

export function DrinkLab() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerOriginRef = useRef<PointerOrigin | null>(null);
  const keyboardRotateRef = useRef(0);
  const keyboardTiltRef = useRef(0);
  const [activeDrink, setActiveDrink] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0);
  const [isExploded, setIsExploded] = useState(false);
  const drink = drinks[activeDrink];

  const selectDrink = (index: number) => {
    setActiveDrink(index);
    setActiveLayer(0);
    setIsExploded(false);
    keyboardRotateRef.current = 0;
    keyboardTiltRef.current = 0;
    stageRef.current?.style.setProperty("--drink-rotate", "0deg");
    stageRef.current?.style.setProperty("--drink-tilt", "0deg");
    stageRef.current?.style.setProperty("--drink-shift", "0px");
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button")) {
      return;
    }
    pointerOriginRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
  };

  const dragDrink = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = pointerOriginRef.current;
    const stage = stageRef.current;
    if (!origin || !stage) {
      return;
    }
    const rotate = Math.max(-18, Math.min(18, (event.clientX - origin.x) / 9));
    const tilt = Math.max(-7, Math.min(7, -(event.clientY - origin.y) / 18));
    stage.style.setProperty("--drink-rotate", `${rotate.toFixed(2)}deg`);
    stage.style.setProperty("--drink-tilt", `${tilt.toFixed(2)}deg`);
    stage.style.setProperty("--drink-shift", `${(rotate * 3).toFixed(2)}px`);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerOriginRef.current = null;
    event.currentTarget.dataset.dragging = "false";
  };

  const rotateWithKeyboard = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const horizontal = event.key === "ArrowLeft" ? -4 : event.key === "ArrowRight" ? 4 : 0;
    const vertical = event.key === "ArrowUp" ? -2 : event.key === "ArrowDown" ? 2 : 0;
    if (!horizontal && !vertical) {
      return;
    }
    event.preventDefault();
    keyboardRotateRef.current = Math.max(
      -18,
      Math.min(18, keyboardRotateRef.current + horizontal),
    );
    keyboardTiltRef.current = Math.max(-7, Math.min(7, keyboardTiltRef.current + vertical));
    stageRef.current?.style.setProperty("--drink-rotate", `${keyboardRotateRef.current}deg`);
    stageRef.current?.style.setProperty("--drink-tilt", `${keyboardTiltRef.current}deg`);
    stageRef.current?.style.setProperty("--drink-shift", `${keyboardRotateRef.current * 3}px`);
  };

  if (!drink) {
    return null;
  }

  return (
    <section className="drink-lab" id="drink" aria-labelledby="drink-title">
      <div className="section-heading section-reveal">
        <div>
          <p className="kicker">02 · THE REAL DRINK</p>
          <h2 className="drink-lab__title" id="drink-title">
            <span>把这杯，</span>
            <span>拆开来看。</span>
          </h2>
        </div>
        <p>
          先用真实照片建立可信度，再用拖拽与信息层把“看起来好喝”变成可理解、可传播、可确认的产品故事。
        </p>
      </div>

      <div className="drink-selector section-reveal" aria-label="选择饮品实拍">
        {drinks.map((item, index) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={activeDrink === index}
            onClick={() => selectDrink(index)}
          >
            <span>0{index + 1}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="drink-workbench section-reveal" data-exploded={isExploded}>
        <div
          className="drink-stage"
          ref={stageRef}
          role="group"
          tabIndex={0}
          aria-label={`${drink.label}可拖动查看区域，方向键也可旋转`}
          onPointerDown={startDrag}
          onPointerMove={dragDrink}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={rotateWithKeyboard}
        >
          <div className="drink-stage__orbit" aria-hidden="true" />
          <div className="drink-stage__media">
            <Image
              src={drink.image}
              alt={drink.alt}
              fill
              sizes="(max-width: 760px) 84vw, 42vw"
              priority={activeDrink === 0}
              draggable={false}
              unoptimized
            />
            <span className="drink-stage__reflection" aria-hidden="true" />
          </div>
          {drink.layers.map(([label, value], index) => (
            <button
              className="drink-layer"
              data-position={index}
              data-active={activeLayer === index}
              key={label}
              type="button"
              disabled={!isExploded}
              tabIndex={isExploded ? 0 : -1}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setActiveLayer(index)}
              aria-pressed={activeLayer === index}
            >
              <span>{label}</span>
              <strong>{value}</strong>
            </button>
          ))}
          <p className="drink-stage__hint">
            <MoveHorizontal size={17} strokeWidth={1.5} />
            按住并滑动，模拟旋转查看
          </p>
        </div>

        <aside className="drink-inspector">
          <p className="kicker">PRODUCT INSPECTION</p>
          <span className="drink-inspector__count">0{activeDrink + 1} / 02</span>
          <h3>{drink.label}</h3>
          <p>{drink.summary}</p>
          <div className="drink-inspector__focus" aria-live="polite">
            <span>{drink.layers[activeLayer]?.[0]}</span>
            <strong>{drink.layers[activeLayer]?.[1]}</strong>
          </div>
          <button
            className="button button--copper"
            type="button"
            onClick={() => setIsExploded((value) => !value)}
            aria-pressed={isExploded}
          >
            <ScanLine size={18} strokeWidth={1.5} />
            {isExploded ? "收拢信息层" : "拆开这杯饮品"}
          </button>
          <div className="drink-inspector__nav">
            <button
              type="button"
              aria-label="查看上一组饮品"
              onClick={() => selectDrink(activeDrink === 0 ? drinks.length - 1 : activeDrink - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            <span />
            <button
              type="button"
              aria-label="查看下一组饮品"
              onClick={() => selectDrink((activeDrink + 1) % drinks.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <small>页面不推断官方品名、配方或产地；品牌确认后可逐项替换。</small>
        </aside>
      </div>
    </section>
  );
}
