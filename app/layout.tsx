import type { Metadata } from "next";
import { DevTools } from "./components/DevTools";
import "./globals.css";

export const metadata: Metadata = {
  title: "春咖咖 · 雨林咖啡互动体验",
  description: "从一场雨，进入一杯咖啡。",
  openGraph: {
    title: "春咖咖 · 雨林咖啡互动体验",
    description: "从门头、味觉问答到咖啡风味与产地的一段互动体验。",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 805,
        alt: "雨林夜色中的咖啡馆与冰拿铁",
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
