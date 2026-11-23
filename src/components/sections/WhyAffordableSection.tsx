import SectionTitle from "../SectionTitle";

export default function WhyAffordableSection() {
  const reasons = [
    {
      icon: "📦",
      title: "대량 매입으로 원가 절감",
      desc: "다이어트 한약 처방량이 많아 약재를 대량으로 매입하여 원가를 낮췄습니다.",
    },
    {
      icon: "🎯",
      title: "간결한 약재 구성",
      desc: "식욕과 대사를 고려해 약재를 구성하고, 부가 약재를 줄여 처방 비용을 낮췄습니다.",
    },
    {
      icon: "✨",
      title: "한 상자와 복용 기간",
      desc: "노랑과 핑크 모두 한 상자에 100포입니다. 진료 때 정한 하루 복용량에 따라 한 상자를 복용하는 기간이 달라집니다.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-4xl mx-auto px-4">
        <SectionTitle
          subtitle="합리적인 가격의 비결"
          title="왜 이렇게 합리적인 가격일까요?"
        />

        <div className="space-y-4">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-paper rounded-2xl p-6 md:p-8 shadow-sm flex items-start gap-5"
            >
              <span className="text-3xl flex-shrink-0">{r.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-warm-800 mb-1">{r.title}</h3>
                <p className="text-warm-600 leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
