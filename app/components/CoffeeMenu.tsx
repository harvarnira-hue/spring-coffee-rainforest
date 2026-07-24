"use client";

import { ArrowUpRight } from "lucide-react";
import { coffeeProfiles, type CoffeeId } from "@/app/lib/coffee";

type CoffeeMenuProps = {
  readonly activeId: CoffeeId;
  readonly onSelect: (id: CoffeeId) => void;
  readonly onStartQuiz: () => void;
};

export function CoffeeMenu({
  activeId,
  onSelect,
  onStartQuiz,
}: CoffeeMenuProps) {
  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <div className="section-heading section-reveal">
        <div>
          <p className="eyebrow">CHAPTER 01 · THE MENU</p>
          <h2 id="menu-title">三种雨林性格</h2>
        </div>
        <button className="text-link" type="button" onClick={onStartQuiz}>
          不知道选哪杯？先做味觉测试
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="coffee-accordion section-reveal">
        {coffeeProfiles.map((coffee) => {
          const isActive = coffee.id === activeId;
          return (
            <article
              className="coffee-card"
              data-active={isActive}
              key={coffee.id}
            >
              <button
                type="button"
                className="coffee-card__button"
                onClick={() => onSelect(coffee.id)}
                aria-expanded={isActive}
              >
                <span className="coffee-card__index">{coffee.index}</span>
                <span className="coffee-card__vertical">{coffee.name}</span>
                <span className="coffee-card__content" aria-hidden={!isActive}>
                  <span className="coffee-card__english">
                    {coffee.englishName}
                  </span>
                  <strong>{coffee.name}</strong>
                  <span className="coffee-card__line">{coffee.line}</span>
                  <span className="tag-list">
                    {coffee.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                  <span className="coffee-card__cta">
                    选择这杯
                    <ArrowUpRight size={17} />
                  </span>
                </span>
              </button>
            </article>
          );
        })}
      </div>
      <p className="data-note">概念风味名与配方，仅用于体验演示。</p>
    </section>
  );
}
