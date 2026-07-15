export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3 md:py-4">
          <div className="flex items-center gap-3">
            <span className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-signal" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
              24 / 7 DISPATCH · WILTON CA
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl md:text-3xl leading-none">ANDRADE</span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid hidden md:inline">
              HVAC / EST · CSLB 955437
            </span>
          </div>
          <div className="flex items-center justify-end gap-4">
            <nav className="hidden md:flex items-center gap-5 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
              <a href="#service" className="hover:text-ink">SERVICE</a>
              <a href="#process" className="hover:text-ink">PROCESS</a>
              <a href="#reviews" className="hover:text-ink">REVIEWS</a>
              <a href="#faq" className="hover:text-ink">FAQ</a>
            </nav>
            <a
              href="tel:9167479882"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-3 py-2 font-mono text-[11px] tracking-[0.15em] uppercase text-paper hover:bg-signal hover:border-signal hover:text-ink transition-colors"
            >
              (916) 747-9882
            </a>
          </div>
        </div>
      </div>
      <div className="rule-hazard" />
    </header>
  );
}
