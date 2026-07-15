const cities = [
  { name: "WILTON", note: "HOME BASE" },
  { name: "ELK GROVE", note: "PRIMARY" },
  { name: "SACRAMENTO", note: "SOUTH + CENTRAL" },
  { name: "GALT", note: "RES + COMM" },
  { name: "HERALD", note: "RURAL" },
  { name: "SLOUGHHOUSE", note: "RURAL" },
  { name: "RANCHO MURIETA", note: "RES + COMM" },
  { name: "COSUMNES", note: "RES" },
];

export default function Coverage() {
  return (
    <section className="border-b border-ink bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ COVERAGE / 08 ]
            </div>
            <h2 className="font-display leading-[0.9]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              WHERE
              <br />
              THE VAN
              <br />
              GOES.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-ink-mid text-lg leading-snug max-w-[52ch]">
              Home base is Wilton. Primary service radius covers Elk Grove
              and south Sacramento, extending east into Rancho Murieta and
              south down 99 to Galt. Rural rolls to Herald, Sloughhouse and
              Cosumnes are the same rate as in-town &mdash; no
              &lsquo;country-mile&rsquo; upcharge.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ink border border-ink">
          {cities.map((c) => (
            <div
              key={c.name}
              className="bg-paper p-6 md:p-7 min-h-[9rem] flex flex-col justify-between"
            >
              <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-ink-mid">
                [ {c.note} ]
              </div>
              <div
                className="font-display leading-[0.9]"
                style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)" }}
              >
                {c.name}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-rule pt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
          <span>SERVICE AREA · SACRAMENTO COUNTY + SOUTH</span>
          <span>NO COUNTRY-MILE UPCHARGE</span>
          <span>OFFICE: 11050 WILTON RD SUITE A</span>
        </div>
      </div>
    </section>
  );
}
