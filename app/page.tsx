import type { Metadata } from "next";
import { SpringExperience } from "./components/SpringExperience";

export const metadata: Metadata = {
  title: "春咖咖 · 把合作变成一段可体验的提案",
  description: "从真实门店、真实饮品到 72 小时咖啡场景小试的一段互动合作提案。",
};

export default function Home() {
  return <SpringExperience />;
}
