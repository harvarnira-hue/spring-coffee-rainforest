import type { Metadata } from "next";
import { DevTools } from "./components/DevTools";
import "./v2.css";

export const metadata: Metadata = {
  title: "春咖咖 · 把合作变成一段可体验的提案",
  description: "从真实门店、真实饮品到 72 小时咖啡场景小试的一段互动合作提案。",
  openGraph: {
    title: "春咖咖 · 互动合作提案",
    description: "从真实门店、真实饮品到 72 小时咖啡场景小试。",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "春咖咖互动合作提案预览",
      },
    ],
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        {process.env.NODE_ENV === "development" ? <DevTools /> : null}
      </body>
    </html>
  );
}
