const problems = [
  {
    number: "01",
    icon: "📋",
    title: "마케팅 팀이 복붙 기계가 됐습니다",
    body: "마케팅 담당자의 하루 중 평균 이메일 세분화, 리드 태깅, 보고서 취합에 사라집니다. 전략을 짤 시간이 없습니다.",
    stat: "3.2시간",
    statLabel: "매일 반복 작업에 낭비",
    color: "from-rose-500/20 to-rose-500/5",
    border: "border-rose-500/20",
    statColor: "text-rose-400",
  },
  {
    number: "02",
    icon: "📊",
    title: "데이터는 쌓이는데 결정은 여전히 감으로",
    body: "CRM, ERP, 광고 플랫폼, 엑셀 — 데이터가 여러 시스템에 분산되어 있어 월말 리포트 하나 만드는 데 이틀이 걸립니다.",
    stat: "4개",
    statLabel: "분산된 시스템 평균 수",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
    statColor: "text-amber-400",
  },
  {
    number: "03",
    icon: "💬",
    title: "고객 문의의 68%는 같은 질문입니다",
    body: '"배송은 언제 오나요?" "플랜을 변경하려면?" — 반복 문의에 CS 팀이 매주 20시간 이상을 쓰고, 주말과 야간은 사실상 무응답입니다.',
    stat: "20h+",
    statLabel: "주간 반복 문의 응대 시간",
    color: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/20",
    statColor: "text-violet-400",
  },
];

export default function Problem() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            문제 인식
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            바쁜데 성장이 멈춘 느낌,
            <br />
            <span className="gradient-text">이런 상황 아닌가요?</span>
          </h2>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div
              key={p.number}
              className={`card-hover relative rounded-2xl border ${p.border} bg-[#0D1526] p-8 overflow-hidden`}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.color} pointer-events-none`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl">{p.icon}</span>
                  <span className="text-white/10 text-6xl font-black tabular-nums">
                    {p.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-3 leading-snug">{p.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8">{p.body}</p>

                {/* Stat */}
                <div className="pt-6 border-t border-white/[0.06]">
                  <div className={`text-3xl font-black ${p.statColor} mb-1`}>
                    {p.stat}
                  </div>
                  <div className="text-white/40 text-xs">{p.statLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
