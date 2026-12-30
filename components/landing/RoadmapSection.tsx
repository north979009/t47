
const roadmap = [
  {
    phase: "PHASE 01",
    title: "Foundation",
    status: "Milestone planning",
    items: [
      "Project concept and development",
      "Token creation",
      "Website and presale preparation",
    ],
  },
  {
    phase: "PHASE 02",
    title: "Presale",
    status: "Milestone planning",
    items: [
      "Presale launch",
      "Investor onboarding",
      "Purchase and distribution infrastructure",
    ],
  },
  {
    phase: "PHASE 03",
    title: "Ecosystem",
    status: "Milestone planning",
    items: [
      "Ecosystem development",
      "Community expansion",
      "Project updates",
    ],
  },
  {
    phase: "PHASE 04",
    title: "Growth",
    status: "Milestone planning",
    items: [
      "Future ecosystem initiatives",
      "Strategic partnerships",
      "Long-term development",
    ],
  },
];

export default function RoadmapSection() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">
            The Journey
          </p>

          <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
            The Road <span className="text-gold">Ahead.</span>
          </h2>

          <p className="mt-5 leading-8 text-gray-400">
            An outline of the project's planned development milestones.
            Milestones and timelines will be updated as the project evolves.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {roadmap.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-gold/30"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold">
                  {phase.phase}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500">
                  {phase.status}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold">
                {phase.title}
              </h3>

              <ul className="mt-6 space-y-4">
                {phase.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-gray-400"
                  >
                    <span className="mt-1 text-gold">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
