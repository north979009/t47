
const tickerItems = [
  "DJTCRYPTO",
  "JOIN THE COMMUNITY",
  "DJTCRYPTO",
  "JOIN THE COMMUNITY",
  "DJTCRYPTO",
  "JOIN THE COMMUNITY",
];

function TickerGroup() {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12">
      {tickerItems.map((item, index) => (
        <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-12">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C41220] bg-white/10">
            <span className="text-sm font-black text-white">DJT</span>
          </div>
          <span className="whitespace-nowrap text-xl font-bold uppercase tracking-wider text-[#D6B45A] md:text-2xl">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PresaleOverview() {
  return (
    <section className="overflow-hidden border-y-2 border-[#C41220] bg-[#070735] py-5">
      <div className="flex w-max animate-marquee">
        <TickerGroup />
        <TickerGroup />
      </div>

      
    </section>
  );
}
