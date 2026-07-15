const steps = [
  {
    n: "01",
    label: "CALL",
    title: "One number rings Armando&rsquo;s pocket.",
    body:
      "No answering service, no dispatch tree. The person who takes your call is the person diagnosing the system. Nights, weekends, holidays &mdash; same phone, same voice.",
    unit: "AVG PICKUP < 90 SEC",
  },
  {
    n: "02",
    label: "TRIAGE",
    title: "Symptoms first, over the phone.",
    body:
      "We ask what you&rsquo;re seeing, hearing, and smelling before dispatch. Half the time we can rule out an emergency roll or tell you to flip a breaker &mdash; free.",
    unit: "PHONE TRIAGE / NO CHARGE",
  },
  {
    n: "03",
    label: "MEASURE",
    title: "Numbers, not guesses.",
    body:
      "On-site, every diagnostic is instrumented. Superheat + subcool at the line-set. Capacitor microfarads. Static pressure at the return. If the reading is fine, we say the reading is fine.",
    unit: "MANIFOLD + AMP-CLAMP + MANOMETER",
  },
  {
    n: "04",
    label: "QUOTE",
    title: "Two options, written down.",
    body:
      "You get the cheap-and-cheerful repair and the full-system-replacement price, side by side. In writing. With expected years-of-service on each path. Then you decide.",
    unit: "FIXED-PRICE / WRITTEN",
  },
  {
    n: "05",
    label: "FIX",
    title: "Repair today when we can.",
    body:
      "Our van carries capacitors, contactors, fan motors, common OEM boards, and the most-requested refrigerants. About 70% of service calls close on the first visit.",
    unit: "1ST-VISIT CLOSE RATE ~ 70%",
  },
  {
    n: "06",
    label: "PULL PERMIT",
    title: "Every install is CSLB-permitted.",
    body:
      "163 permits pulled and closed to date (verified on BuildZoom). If a competitor is quoting cash, cheaper, and no permit &mdash; ask them why they don&rsquo;t want the county to see the work.",
    unit: "CSLB #955437 / C-20",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-b border-ink bg-paper-tint">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14">
          <div className="md:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ OPERATING PROTOCOL / 06-STEP ]
            </div>
            <h2 className="font-display leading-[0.9]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              CALL. TRIAGE.
              <br />
              MEASURE. QUOTE.
              <br />
              FIX. PERMIT.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-lg leading-snug text-ink-mid max-w-[52ch]">
              This is the same protocol on a Tuesday morning service call and a
              Sunday-night emergency roll. It&rsquo;s the reason 4.9 stars
              across 61 reviews on Yelp and Birdeye stays a 4.9.
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink border border-ink">
          {steps.map((s) => (
            <li key={s.n} className="bg-paper p-6 md:p-8 flex gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div
                  className="font-display leading-none text-signal"
                  style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)", letterSpacing: "-0.02em" }}
                >
                  {s.n}
                </div>
                <div className="mt-3 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
                  {s.label}
                </div>
              </div>
              <div className="flex-1">
                <h3
                  className="font-display text-xl md:text-2xl leading-tight mb-3"
                  dangerouslySetInnerHTML={{ __html: s.title }}
                />
                <p className="text-ink-mid leading-relaxed mb-4">{s.body}</p>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink border-t border-rule pt-3">
                  {s.unit}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
