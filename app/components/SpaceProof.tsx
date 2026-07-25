import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

const spaces = [
  {
    image: "/images/spring-garden-v2.webp",
    title: "雨林庭院",
    note: "苔藓、水面与木构形成天然的沉浸叙事场。",
    className: "space-card--garden",
  },
  {
    image: "/images/spring-bar-v2.webp",
    title: "炭化木吧台",
    note: "深色材质、暖光与制作动作，适合承接饮品故事。",
    className: "space-card--bar",
  },
  {
    image: "/images/spring-tree-seat-v2.webp",
    title: "树上座席",
    note: "真实停留感让活动不只是观看，而是发生。",
    className: "space-card--seat",
  },
] as const;

export function SpaceProof() {
  return (
    <section className="space-proof" id="proposal-intro" aria-labelledby="space-title">
      <div className="proposal-bridge section-reveal">
        <p className="kicker">THE PREMISE</p>
        <p className="proposal-bridge__statement">
          这不是再做一个“展示网站”，而是把门店、饮品和合作机制变成一条能被体验的提案。
        </p>
        <a href="#proposal">
          直接看方案
          <ArrowDownRight size={18} strokeWidth={1.5} />
        </a>
      </div>

      <div className="section-heading section-reveal">
        <div>
          <p className="kicker">01 · THE REAL PLACE</p>
          <h2 id="space-title">真实空间，是合作的第一份材料。</h2>
        </div>
        <p>
          不重新发明春咖咖。我们从现有庭院、木构、水景和吧台出发，把空间本身变成互动内容与活动舞台。
        </p>
      </div>

      <div className="space-grid" id="space-gallery">
        {spaces.map((space, index) => (
          <article className={`space-card section-reveal ${space.className}`} key={space.title}>
            <Image
              src={space.image}
              alt={`春咖咖${space.title}实拍`}
              fill
              sizes="(max-width: 760px) 92vw, (max-width: 1100px) 48vw, 34vw"
              unoptimized
            />
            <div className="space-card__shade" aria-hidden="true" />
            <div className="space-card__copy">
              <span>0{index + 1} / 实拍</span>
              <h3>{space.title}</h3>
              <p>{space.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
