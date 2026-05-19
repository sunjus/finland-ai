const trustItems = [
  "계약 전 제안서 무료 제공",
  "파일럿 프로젝트 4주 내 결과 보장",
  "핀란드 소재 팀 · 핀란드어·영어 지원",
];

export default function CTA() {
  return (
    <section id="cta" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.08]">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-[#0D1526] to-[#060B18]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, #6366F140 0%, transparent 70%)",
            }}
          />

          {/* Grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 px-8 md:px-16 py-16 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              이번 달 무료 진단 — 월 8개 팀 한정
            </div>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              지금 어디서 시간이 새고 있는지,
              <br />
              <span className="gradient-text">30분이면 찾아드립니다</span>
            </h2>

            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-4">
              복잡한 제안서나 장황한 데모 없이, 딱 하나만 여쭤봅니다:
            </p>
            <p className="text-white/80 text-lg font-medium italic mb-10">
              &ldquo;지금 팀에서 가장 반복적으로 하는 수작업이 뭔가요?&rdquo;
            </p>
            <p className="text-white/50 text-sm mb-10">
              그 답변 하나로 어떤 자동화가 가장 빠른 효과를 낼지 진단해드립니다.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="mailto:hello@yoursite.fi?subject=무료 진단 상담 신청"
                className="glow-btn inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-white font-bold text-base w-full sm:w-auto justify-center"
              >
                → 이번 달 무료 진단 신청하기
              </a>
              <a
                href="#testimonials"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/70 font-medium text-base hover:border-white/40 hover:text-white transition-colors w-full sm:w-auto justify-center"
              >
                케이스 스터디 먼저 보기 →
              </a>
            </div>

            {/* Trust items */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40">
              {trustItems.map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
