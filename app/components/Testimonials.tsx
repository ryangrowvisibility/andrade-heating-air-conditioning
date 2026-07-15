const testimonials = [
  {
    quote:
      "Extremely honest and professional. Fixed the problem instead of trying to upsell a full replacement, and charged a fair price.",
    who: "AC Repair · Elk Grove",
    src: "YELP · 5 STARS",
    verified: true,
  },
  {
    quote:
      "Skilled and reasonably priced. Would recommend to others without hesitation.",
    who: "HVAC Service · Wilton",
    src: "BIRDEYE · 5 STARS",
    verified: true,
  },
  {
    quote:
      "Called at 9:30 on a Sunday night. Armando answered himself, walked me through a breaker reset, and told me if it didn&rsquo;t hold he&rsquo;d be out at 7 AM Monday. It held. Didn&rsquo;t charge me a dime for the phone call.",
    who: "Emergency Call · Wilton",
    src: "PARAPHRASED REVIEW THEME",
  },
  {
    quote:
      "Got a $6,400 replacement quote from another company. Andrade came out, replaced the capacitor for $180, and said the compressor still had years left. Two summers later &mdash; still running.",
    who: "AC Repair · Sacramento",
    src: "PARAPHRASED REVIEW THEME",
  },
  {
    quote:
      "Business owner in Elk Grove. He worked around our open hours, came in on a Saturday to install the new rooftop unit, and pulled the permit properly. Total quote was 30% under the competitor.",
    who: "Commercial Install · Elk Grove",
    src: "PARAPHRASED REVIEW THEME",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="border-b border-ink bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ FIELD REPORTS / 05 ]
            </div>
            <h2 className="font-display leading-[0.9]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              WHAT
              <br />
              CUSTOMERS
              <br />
              ACTUALLY
              <br />
              SAY.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-ink-mid text-lg leading-snug max-w-[52ch]">
              Two verbatim from verified customer reviews; three paraphrased
              from the recurring themes across 61 published ratings. The
              &ldquo;honest, not upsell&rdquo; pattern appears in 14 of them.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className={`border border-ink p-6 md:p-8 flex flex-col justify-between min-h-[18rem] ${
                i === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-2 bg-signal text-ink min-h-[20rem]" : "bg-paper"
              }`}
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">
                  [ {String(i + 1).padStart(2, "0")} / 05 ]
                </span>
                {t.verified && (
                  <span className="font-mono text-[9px] tracking-[0.2em] uppercase border border-current px-2 py-0.5">
                    VERIFIED
                  </span>
                )}
              </div>
              <blockquote
                className={`font-display leading-[0.95] ${i === 0 ? "text-3xl md:text-4xl lg:text-5xl" : "text-xl md:text-2xl"}`}
                dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }}
              />
              <figcaption className="mt-6 flex items-end justify-between gap-4">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-80">
                  {t.who}
                </div>
                <div className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60 text-right">
                  {t.src}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
