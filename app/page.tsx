import type { Metadata } from "next";
import { SpringExperience } from "./components/SpringExperience";

export const metadata: Metadata = {
  title: "春咖咖 · 从一场雨，进入一杯咖啡",
  description: "一段从雨林门头、味觉问答到咖啡风味与产地的互动概念体验。",
};

export default function Home() {
  return <SpringExperience />;
}
