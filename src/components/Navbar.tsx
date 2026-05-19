"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060B18]/90 backdrop-blur-md border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-bold text-lg tracking-tight">
          <span className="gradient-text">Finland AI</span>
          <span className="text-white/70 text-sm font-normal ml-1">Automation Agency</span>
        </span>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#services" className="hover:text-white transition-colors">서비스</a>
          <a href="#testimonials" className="hover:text-white transition-colors">고객 후기</a>
          <a href="#cta" className="hover:text-white transition-colors">상담 신청</a>
        </div>

        <a
          href="#cta"
          className="glow-btn text-sm font-semibold px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-white"
        >
          무료 진단 신청
        </a>
      </div>
    </nav>
  );
}
