export default function RatingStrip() {
  const stops = [
    "★ 4.9 / 33 · YELP",
    "★ 4.9 / 28 · BIRDEYE",
    "BBB PROFILE · SACRAMENTO",
    "BUILDZOOM · 163 PERMITS",
    "CSLB #955437 · C-20 ACTIVE",
    "FACEBOOK.COM/ANDRADEHVAC",
    "★ 4.9 / 33 · YELP",
    "★ 4.9 / 28 · BIRDEYE",
    "BBB PROFILE · SACRAMENTO",
    "BUILDZOOM · 163 PERMITS",
    "CSLB #955437 · C-20 ACTIVE",
    "FACEBOOK.COM/ANDRADEHVAC",
  ];
  return (
    <section className="border-b border-ink bg-ink text-paper overflow-hidden">
      <div className="ticker flex whitespace-nowrap font-mono text-[11px] tracking-[0.2em] uppercase py-3">
        {stops.map((s, i) => (
          <span key={i} className="px-6 flex items-center gap-6">
            <span>{s}</span>
            <span className="text-signal">///</span>
          </span>
        ))}
      </div>
    </section>
  );
}
