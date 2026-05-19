const services = [
  {
    icon: "⚡",
    badge: "Service 01",
    title: "마케팅 자동화",
    headline: "리드가 들어오는 순간부터 계약까지, 사람 손 없이 흐릅니다",
    bullets: [
      "이메일 시퀀스·CRM 태깅·광고 오디언스를 하나의 워크플로우로 연결",
      "도입 기업 평균 이메일 오픈율 +34%, 리드-투-미팅 전환율 +22%",
      "HubSpot · ActiveCampaign · Klaviyo 등 기존 툴 위에 구축 (재계약 불필요)",
    ],
    metrics: [
      { value: "+34%", label: "이메일 오픈율" },
      { value: "+22%", label: "리드 전환율" },
    ],
    accentColor: "from-indigo-500 to-purple-500",
    badgeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  },
  {
    icon: "🗄️",
    badge: "Service 02",
    title: "데이터 파이프라인",
    headline: "엑셀 복붙 없이, 매일 아침 대시보드가 스스로 업데이트됩니다",
    bullets: [
      "CRM · ERP · 광고 · 재고 시스템을 단일 데이터 허브로 통합",
      "도입 기업 평균 월간 리포팅 시간 주당 8시간 → 20분으로 단축",
      "GDPR 준수 EU 서버 기반 파이프라인 구축, 데이터 핀란드 외부 이탈 없음",
    ],
    metrics: [
      { value: "8h→20m", label: "주간 리포팅 시간" },
      { value: "GDPR", label: "EU 서버 준수" },
    ],
    accentColor: "from-cyan-500 to-teal-400",
    badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  },
  {
    icon: "🤖",
    badge: "Service 03",
    title: "AI 챗봇 구축",
    headline: "밤 11시 고객 문의에도 2초 안에 정확한 답변이 나갑니다",
    bullets: [
      "회사 내부 문서·FAQ·정책을 학습한 맞춤형 챗봇 (RAG 기반)",
      "도입 기업 평균 CS 티켓 61% 자동 해결, 팀 응답 시간 18시간 → 4분",
      "핀란드어·영어·스웨덴어 3개 국어 동시 지원",
    ],
    metrics: [
      { value: "61%", label: "CS 티켓 자동 해결" },
      { value: "18h→4m", label: "평균 응답 시간" },
    ],
    accentColor: "from-emerald-500 to-green-400",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            서비스
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            우리가 실제로 해드리는 것{" "}
            <span className="gradient-text">3가지</span>
          </h2>
        </div>

        {/* Service cards */}
        <div className="flex flex-col gap-6">
          {services.map((s, i) => (
            <div
              key={s.badge}
              className="card-hover group relative rounded-2xl border border-white/[0.08] bg-[#0D1526] p-8 md:p-10 overflow-hidden"
            >
              {/* Left accent bar */}
              <div
                className={`absolute left-0 top-8 bottom-8 w-[3px] rounded-full bg-gradient-to-b ${s.accentColor}`}
              />

              <div className="md:flex items-start gap-10 pl-4">
                {/* Left: title */}
                <div className="md:w-80 shrink-0 mb-6 md:mb-0">
                  <span
                    className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${s.badgeColor}`}
                  >
                    {s.badge}
                  </span>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{s.icon}</span>
                    <h3 className="text-2xl font-bold">{s.title}</h3>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{s.headline}</p>

                  {/* Metrics */}
                  <div className="flex gap-6 mt-6">
                    {s.metrics.map((m) => (
                      <div key={m.label}>
                        <div
                          className={`text-xl font-black bg-gradient-to-r ${s.accentColor} bg-clip-text text-transparent`}
                        >
                          {m.value}
                        </div>
                        <div className="text-white/40 text-xs mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px self-stretch bg-white/[0.06]" />

                {/* Right: bullets */}
                <div className="flex-1">
                  <ul className="space-y-4">
                    {s.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3 text-white/60 text-sm leading-relaxed">
                        <span
                          className={`mt-1 shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${s.accentColor} flex items-center justify-center text-white text-xs font-bold`}
                        >
                          ✓
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
