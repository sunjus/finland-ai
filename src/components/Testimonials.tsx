const testimonials = [
  {
    quote:
      "처음엔 반신반의했어요. 근데 파이프라인 구축 4주 만에 월말 리포트 작업이 진짜로 사라졌습니다. 팀이 그 시간에 분기 전략을 짜고 있으니 솔직히 아직도 좀 어색해요. 좋은 의미로.",
    name: "Mikael Järvinen",
    role: "Head of Operations",
    company: "Nordia Logistics Oy",
    location: "Tampere",
    detail: "물류 소프트웨어 기업 · 직원 55명",
    service: "데이터 파이프라인",
    serviceColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    initial: "MJ",
    gradientFrom: "#22D3EE",
    gradientTo: "#6366F1",
  },
  {
    quote:
      "CS 팀 2명이 주말에도 나와서 같은 질문에 답하던 게 6개월 전 일이에요. 지금은 챗봇이 주말 문의의 70%를 처리하고, 두 분은 VIP 고객 관리에만 집중하고 있습니다. 이직률도 줄었고요.",
    name: "Sanna Korhonen",
    role: "Customer Experience Director",
    company: "Lumio Commerce",
    location: "Helsinki",
    detail: "이커머스 플랫폼 · 월 주문 8,000건",
    service: "AI 챗봇",
    serviceColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    initial: "SK",
    gradientFrom: "#10B981",
    gradientTo: "#22D3EE",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            고객 후기
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            숫자보다{" "}
            <span className="gradient-text">직접 들어보세요</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-hover relative rounded-2xl border border-white/[0.08] bg-[#0D1526] p-8 flex flex-col justify-between overflow-hidden"
            >
              {/* Quote mark decoration */}
              <div className="absolute top-6 right-8 text-[80px] font-black text-white/[0.04] leading-none select-none">
                &ldquo;
              </div>

              {/* Service badge */}
              <span
                className={`inline-block self-start px-3 py-1 rounded-full border text-xs font-semibold mb-6 ${t.serviceColor}`}
              >
                {t.service} 도입
              </span>

              {/* Quote */}
              <blockquote className="text-white/70 text-[15px] leading-relaxed flex-1 mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
                {/* Avatar */}
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${t.gradientFrom}, ${t.gradientTo})`,
                  }}
                >
                  {t.initial}
                </div>

                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">
                    {t.role} · {t.company}, {t.location}
                  </div>
                  <div className="text-white/30 text-xs mt-0.5">{t.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
