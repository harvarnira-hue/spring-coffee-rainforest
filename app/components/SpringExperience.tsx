"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CoffeeMenu } from "./CoffeeMenu";
import { CoffeeReveal } from "./CoffeeReveal";
import { Hero } from "./Hero";
import { OriginStory } from "./OriginStory";
import { TastingQuiz } from "./TastingQuiz";
import { TrialSection } from "./TrialSection";
import {
  findCoffee,
  type CoffeeId,
  type CoffeeProfile,
} from "@/app/lib/coffee";

export function SpringExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<CoffeeId>("mist");
  const [answers, setAnswers] = useState<readonly number[]>([]);
  const [result, setResult] = useState<CoffeeProfile | null>(null);
  const activeProfile = result ?? findCoffee(activeId);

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
        ".hero__image",
        { scale: 1.06 },
        { scale: 1, duration: 2.1, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-reveal",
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
      gsap.to(".origin-media img", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".origin-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, rootRef);

    return () => {
      context.revert();
      lenis.destroy();
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollTo = (id: string) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const selectCoffee = (id: CoffeeId) => {
    setActiveId(id);
    setResult(null);
    window.setTimeout(() => scrollTo("reveal"), 120);
  };

  const completeQuiz = (profile: CoffeeProfile) => {
    setResult(profile);
    setActiveId(profile.id);
    window.setTimeout(() => scrollTo("reveal"), 900);
  };

  const resetQuiz = () => {
    setAnswers([]);
    setResult(null);
  };

  return (
    <main className="experience" ref={rootRef}>
      <Hero onEnter={() => scrollTo("menu")} />
      <CoffeeMenu
        activeId={activeId}
        onSelect={selectCoffee}
        onStartQuiz={() => scrollTo("quiz")}
      />
      <TastingQuiz
        answerIndexes={answers}
        result={result}
        onAnswersChange={setAnswers}
        onComplete={completeQuiz}
        onReset={resetQuiz}
      />
      <CoffeeReveal key={activeProfile.id} profile={activeProfile} />
      <OriginStory />
      <TrialSection />
    </main>
  );
}
