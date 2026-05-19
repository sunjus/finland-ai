export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, #6366F130 0%, transparent 70%)",
          }}
        />
        <div
          className="orb orb-delay absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, #22D3EE25 0%, transparent 70%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Helsinki, Finland · AI Automation Agency
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up delay-100 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
          핀란드 기업의{" "}
          <span className="gradient-text">반복 업무</span>
          ,<br />
          이제 AI가 처리합니다.
        </h1>

        {/* Subheadline */}
        <p className="animate-fade-in-up delay-200 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-10">
          마케팅 자동화, 데이터 파이프라인, AI 챗봇 — 3가지 서비스로
          <br className="hidden md:block" />
          영업·마케팅·고객지원 팀의 주간 업무 시간을{" "}
          <span className="text-emerald-400 font-semibold">평균 14시간</span> 줄여드립니다.
        </p>

        {/* CTA */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="glow-btn inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-bold text-base"
          >
            → 무료 30분 진단 상담 신청하기
          </a>
          <p className="text-white/40 text-sm">
            신용카드 불필요 · 2영업일 내 회신
          </p>
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up delay-400 grid grid-cols-3 gap-6 mt-20 pt-12 border-t border-white/[0.06]">
          {[
            { value: "14h", label: "주간 절약 시간" },
            { value: "61%", label: "CS 티켓 자동 해결" },
            { value: "4주", label: "파일럿 결과 보장" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
