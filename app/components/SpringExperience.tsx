"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { DrinkLab } from "./DrinkLab";
import { ImmersiveEntrance } from "./ImmersiveEntrance";
import { ProposalStory } from "./ProposalStory";
import { SpaceProof } from "./SpaceProof";

function scrollTo(id: string) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

export function SpringExperience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frameId = 0;
    const frame = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(frame);
    };
    frameId = window.requestAnimationFrame(frame);
    lenis.on("scroll", ScrollTrigger.update);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".entrance__copy > *, .entrance__control",
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.15,
        },
      );
      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 54 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
              once: true,
            },
          },
        );
      });
      gsap.to(".entrance__garden", {
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: ".entrance",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, rootRef);

    return () => {
      context.revert();
      lenis.destroy();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <main className="experience" ref={rootRef}>
      <ImmersiveEntrance onEnter={() => scrollTo("proposal-intro")} />
      <SpaceProof />
      <DrinkLab />
      <ProposalStory />
    </main>
  );
}
