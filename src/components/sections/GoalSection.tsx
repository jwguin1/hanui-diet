import SectionTitle from "../SectionTitle";

export default function GoalSection() {
  return (
    <section className="bg-warm-100 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <SectionTitle title="얼마나, 어느 속도로 감량할까요?" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-paper p-6 md:p-8">
            <h3 className="text-lg font-bold text-warm-800">처음 목표를 정할 때</h3>
            <p className="mt-2 text-base leading-relaxed text-warm-700">최근 체중이 언제부터 변했는지, 야식이나 수면 부족이 잦았는지 살핍니다. 현재 체중과 건강 상태를 바탕으로 무리 없이 이어갈 목표를 정합니다.</p>
          </div>
          <div className="rounded-2xl bg-paper p-6 md:p-8">
            <h3 className="text-lg font-bold text-warm-800">목표 체중에 가까워질 때</h3>
            <p className="mt-2 text-base leading-relaxed text-warm-700">체중 추이와 식사 습관을 보며 복용을 줄이거나 마칠 시점을 정합니다. 평소 생활에서 유지할 식사 시간과 활동량도 함께 맞춥니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
