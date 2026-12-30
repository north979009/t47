
const allocations = [
  { name: "Presale", percentage: 40, color: "#C41220" },
  { name: "Liquidity", percentage: 25, color: "#070735" },
  { name: "Ecosystem & Community", percentage: 15, color: "#D6B45A" },
  { name: "Marketing", percentage: 10, color: "#7777A5" },
  { name: "Team", percentage: 10, color: "#A8A8B8" },
];

export default function TokenomicsSection() {
  return (
    <section
      id="allocation"
      className="bg-[#F5F5F3] px-5 py-24 text-[#070735] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1250px]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#C41220]">
            Token distribution
          </p>

          <h2 className="mt-4 text-5xl font-black uppercase md:text-7xl">
            Allocation
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-[#070735]/70">
            An illustrative breakdown of how the DJTCRYPTO token supply
            could be distributed across its proposed categories.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-7">
            {allocations.map((item) => (
              <div key={item.name}>
                <div className="mb-3 flex justify-between gap-4">
                  <span className="font-bold">{item.name}</span>
                  <span className="font-black">{item.percentage}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-[#070735]/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[30px] bg-[#070735] p-9 text-white md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D6B45A]">
              Total supply distribution
            </p>

            <h3 className="mt-5 text-6xl font-black md:text-8xl">
              100%
            </h3>

            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Every percentage shown here is illustrative and subject
              to confirmation before the presale launches.
            </p>

            <div className="mt-8 border-t border-white/20 pt-6 text-sm font-semibold uppercase tracking-wider text-[#C41220]">
              Preliminary allocation
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-[#070735]/15 pt-6 text-sm leading-relaxed text-[#070735]/60">
          Disclaimer: The allocation figures on this page are temporary
          examples for demonstration purposes only. They do not represent
          confirmed DJTCRYPTO tokenomics and will be updated before launch.
        </p>
      </div>
    </section>
  );
}
