import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Finland AI Automation Agency",
  description:
    "마케팅 자동화, 데이터 파이프라인, AI 챗봇 — 핀란드 기업의 반복 업무를 AI가 처리합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fi" className={inter.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
