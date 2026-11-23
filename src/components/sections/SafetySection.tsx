import SectionTitle from "../SectionTitle";

export default function SafetySection() {
  const points = [
    {
      icon: "🔬",
      title: "종합 혈액검사 + 자율신경계 검사",
      desc: "최근 검사 결과를 살피고, 건강 상태에 따라 필요한 검사를 안내합니다.",
    },
    {
      icon: "📋",
      title: "복용 중인 약 확인",
      desc: "혈압약이나 다른 체중 조절 약을 드신다면 약 이름을 알려주세요. 원장이 함께 복용할 약을 확인합니다.",
    },
    {
      icon: "📊",
      title: "복용량 조절",
      desc: "식사량과 수면, 복용 후 불편했던 점을 듣고 원장이 다음 복용량을 정합니다.",
    },
    {
      icon: "🛡️",
      title: "복용 후 불편할 때",
      desc: "두근거림, 불면, 손 떨림, 심한 갈증이 생기면 다음 복용 전에 한의원으로 연락해 주세요.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-sage-50">
      <div className="max-w-5xl mx-auto px-4">
        <SectionTitle
          title="감비환 복용 전후에 살피는 점"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {points.map((p, i) => (
            <div
              key={i}
              className="bg-paper rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <span className="text-3xl mb-4 block">{p.icon}</span>
              <h3 className="text-lg font-bold text-warm-800 mb-2">{p.title}</h3>
              <p className="text-warm-600 leading-relaxed text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
