import { researchConfig } from '@/lib/research-config';

export function AtAGlanceCards() {
  const items = [
    {
      label: 'Research Focus',
      value: researchConfig.project.researchFocus,
      detail: 'Irrigation efficiency at root zone',
    },
    {
      label: 'Study Crop',
      value: researchConfig.project.studyCropCommon,
      detail: researchConfig.project.studyCropScientific,
      italicDetail: true,
    },
    {
      label: 'Study Type',
      value: researchConfig.project.studyType,
      detail: `Proposed ${researchConfig.experiment.proposedTotalPots} pots (${researchConfig.experiment.proposedPotsPerGroup} per group)`,
    },
    {
      label: 'Research Status',
      value: researchConfig.status.label,
      detail: researchConfig.status.lastUpdatedNote,
    },
  ];

  return (
    <section
      aria-labelledby="research-at-a-glance-heading"
      className="border-y border-[#202A23]/10 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#5B685E]">
              Study Profile · {researchConfig.project.context}
            </p>
            <h2
              id="research-at-a-glance-heading"
              className="mt-1 font-serif text-2xl text-[#202A23] sm:text-3xl"
            >
              Research at a Glance
            </h2>
          </div>
          <p className="text-xs text-[#5B685E]">
            Configured centrally via research parameters · No fabricated trial metrics
          </p>
        </div>

        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-lg border border-[#202A23]/10 bg-[#F8F6EF]/60 p-5"
            >
              <dt className="text-xs font-medium text-[#5B685E]">{item.label}</dt>
              <dd className="mt-3 font-serif text-xl leading-snug text-[#285B3A]">
                {item.value}
              </dd>
              <p
                className={`mt-2 text-xs leading-relaxed text-[#5B685E] ${
                  item.italicDetail ? 'italic' : ''
                }`}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
