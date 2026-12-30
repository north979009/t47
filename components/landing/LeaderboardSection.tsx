
const investors = [
  { rank: "01", name: "Investor Alpha", amount: "Demo data" },
  { rank: "02", name: "Investor Beta", amount: "Demo data" },
  { rank: "03", name: "Investor Gamma", amount: "Demo data" },
  { rank: "04", name: "Investor Delta", amount: "Demo data" },
  { rank: "05", name: "Investor Epsilon", amount: "Demo data" },
];

export default function LeaderboardSection() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">
              Community
            </p>

            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Top <span className="text-gold">Participants.</span>
            </h2>

            <p className="mt-4 text-gray-400">
              Recognizing participation in the DJTCRYPTO presale.
            </p>
          </div>

          <p className="text-xs text-gray-500">
            Illustrative leaderboard — demo data
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">

          <div className="grid grid-cols-3 border-b border-white/10 px-6 py-5 text-xs uppercase tracking-widest text-gray-500">
            <span>Rank</span>
            <span>Investor</span>
            <span className="text-right">Contribution</span>
          </div>

          {investors.map((investor) => (
            <div
              key={investor.rank}
              className="grid grid-cols-3 items-center border-b border-white/5 px-6 py-6 transition hover:bg-white/[0.03]"
            >
              <span className="font-semibold text-gold">
                #{investor.rank}
              </span>

              <span className="text-sm text-gray-300">
                {investor.name}
              </span>

              <span className="text-right text-sm text-gray-400">
                {investor.amount}
              </span>
            </div>
          ))}

          <div className="p-6 text-center">
            <p className="text-xs leading-6 text-gray-500">
              Investor identities and participation details will only
              be displayed according to the project's privacy settings.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
