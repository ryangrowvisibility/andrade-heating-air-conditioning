export default function Hero() {
  return (
    <section className="border-b border-ink paper-grain">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-14 md:py-20">
        {/* Meta strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-rule py-3 mb-10 md:mb-14 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
          <div>UNIT / A-01</div>
          <div>REV 2026.7</div>
          <div>WILTON · ELK GROVE · SAC</div>
          <div className="text-right md:text-left">C-20 · #955437 · ACTIVE</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Left: massive typography */}
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-ink-mid">
              <span className="inline-block h-px w-8 bg-ink" />
              <span>&gt;&gt;&gt; DISPATCH RECORD / EST 2011</span>
            </div>
            <h1 className="font-display leading-[0.86] text-ink" style={{ fontSize: "clamp(3.5rem, 11vw, 12rem)", letterSpacing: "-0.03em" }}>
              WE&rsquo;LL FIX
              <br />
              THE PART
              <br />
              THAT&rsquo;S <span className="text-signal">BROKEN</span>.
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg md:text-xl leading-snug text-ink-mid">
              Not the whole system. Owner-operated HVAC out of Wilton, serving
              Elk Grove and Sacramento since 2011. Armando Andrade personally
              runs every diagnosis &mdash; and he&rsquo;ll tell you the
              cheapest thing that actually solves the problem.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="tel:9167479882"
                className="inline-flex items-center gap-3 bg-ink px-5 py-4 font-mono text-[12px] tracking-[0.18em] uppercase text-paper hover:bg-signal hover:text-ink transition-colors"
              >
                <span className="pulse-dot inline-block h-2 w-2 bg-signal group-hover:bg-ink rounded-full" />
                CALL DISPATCH &nbsp;&mdash;&nbsp; (916) 747-9882
              </a>
              <a
                href="#service"
                className="inline-flex items-center gap-2 border border-ink px-5 py-4 font-mono text-[12px] tracking-[0.18em] uppercase text-ink hover:bg-ink hover:text-paper transition-colors"
              >
                VIEW SERVICE MENU &nbsp;&darr;
              </a>
            </div>
          </div>

          {/* Right: bento stat cards */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-px bg-ink border border-ink">
            <StatCard label="RATING" value="4.9" sub="AVG ACROSS 33 YELP + 28 BIRDEYE + BBB" />
            <StatCard label="PERMITS" value="163" sub="SUCCESSFULLY PULLED &amp; CLOSED (CSLB)" />
            <StatCard label="RESPONSE" value="24/7" sub="EMERGENCY DISPATCH · RES + COMMERCIAL" />
            <StatCard label="ESTABLISHED" value="2011" sub="OWNER: ARMANDO ANDRADE" highlight />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-5 md:p-6 min-h-[9rem] flex flex-col justify-between ${highlight ? "bg-signal text-ink" : "bg-paper"}`}
    >
      <div className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">
        [ {label} ]
      </div>
      <div>
        <div
          className="font-display leading-[0.9]"
          style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", letterSpacing: "-0.02em" }}
        >
          {value}
        </div>
        <div className="mt-1 font-mono text-[9px] tracking-[0.18em] uppercase opacity-80">
          {sub}
        </div>
      </div>
    </div>
  );
}
