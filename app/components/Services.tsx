const services = [
  {
    n: "01",
    title: "AC REPAIR",
    body:
      "Diagnostic-first residential AC service. We measure superheat, subcool, capacitor microfarads and static pressure before quoting anything &mdash; because 8 out of 10 &lsquo;you need a new system&rsquo; calls are actually a $180 fix.",
    tags: ["RESIDENTIAL", "COMMERCIAL", "24/7"],
  },
  {
    n: "02",
    title: "AC INSTALLATION",
    body:
      "Load-calc-first replacements. We size to the house, not to the old unit. Straight talk on Carrier, Trane, Lennox and Bryant &mdash; no brand kickback, no upsell to a tier you don&rsquo;t need.",
    tags: ["FULL SYSTEM", "PERMIT PULLED", "WARRANTY"],
  },
  {
    n: "03",
    title: "FURNACE REPAIR",
    body:
      "Gas-fired forced air, heat pump, and dual-fuel systems. Igniters, boards, inducer motors, gas valves, blower assemblies. Cold night calls dispatched from Wilton within the hour.",
    tags: ["GAS", "HEAT PUMP", "24/7"],
  },
  {
    n: "04",
    title: "HEATING INSTALLATION",
    body:
      "New furnace and heat-pump installations engineered for Sacramento Valley heat and Wilton cold snaps. Manual-J load calc + Manual-D duct check before any equipment gets ordered.",
    tags: ["FURNACE", "HEAT PUMP", "DUCT WORK"],
  },
  {
    n: "05",
    title: "HVAC MAINTENANCE",
    body:
      "Twice-yearly tune-ups: coil clean, capacitor test, contactor check, refrigerant charge verification, filter, thermostat calibration. Priced flat, no surprise add-ons.",
    tags: ["RES / COMM", "FLAT RATE", "TUNE-UP"],
  },
  {
    n: "06",
    title: "COMMERCIAL HVAC",
    body:
      "Rooftop package units, split systems, and light-commercial refrigeration for Elk Grove and south-Sac businesses. Nights and weekends on request &mdash; we work around your open hours.",
    tags: ["RTU", "SPLIT", "AFTER-HOURS"],
  },
];

export default function Services() {
  return (
    <section id="service" className="border-b border-ink bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ SERVICE MENU / 06 ]
            </div>
            <h2 className="font-display leading-[0.9] text-ink" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              WHAT WE
              <br />
              ACTUALLY
              <br />
              FIX.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg md:text-xl leading-snug text-ink-mid max-w-[52ch]">
              Six service categories. One person on every diagnosis. If the
              problem is a $60 capacitor, we&rsquo;ll say so. If it&rsquo;s a
              full system, we&rsquo;ll walk you through why &mdash; with the
              load calc printed out.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink border border-ink">
          {services.map((s) => (
            <div key={s.n} className="bg-paper p-6 md:p-8 flex flex-col justify-between min-h-[22rem]">
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <span
                    className="font-display leading-none"
                    style={{ fontSize: "clamp(2.75rem, 4vw, 3.75rem)" }}
                  >
                    {s.n}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
                    / SERVICE
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl leading-none mb-3">
                  {s.title}
                </h3>
                <p
                  className="text-ink-mid leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: s.body }}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[9px] tracking-[0.18em] uppercase px-2 py-1 border border-ink text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
