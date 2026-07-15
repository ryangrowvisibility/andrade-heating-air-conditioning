export default function HonestyBand() {
  return (
    <section className="bg-ink text-paper border-b border-ink">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24 paper-grain">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2 flex md:flex-col items-start gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-signal">
              [ REVIEW / 001 ]
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60">
              YELP + BIRDEYE THEME
            </span>
          </div>
          <div className="md:col-span-10">
            <p className="text-signal font-mono text-[11px] tracking-[0.2em] uppercase mb-4">
              &gt;&gt;&gt; FEATURED CUSTOMER QUOTE
            </p>
            <blockquote
              className="font-display leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 5.5vw, 5rem)", letterSpacing: "-0.02em" }}
            >
              &ldquo;EXTREMELY HONEST AND PROFESSIONAL.
              <br />
              FIXED THE PROBLEM INSTEAD OF TRYING TO
              <br />
              UPSELL A FULL REPLACEMENT&mdash;
              <span className="text-signal">
                {" "}
                AND CHARGED A FAIR PRICE.
              </span>
              &rdquo;
            </blockquote>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-paper/20 pt-6 font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">
              <div>
                <div className="text-signal mb-1">SOURCE</div>
                <div>YELP · 4.9 STARS · 33 REVIEWS (VERIFIED)</div>
              </div>
              <div>
                <div className="text-signal mb-1">CONTEXT</div>
                <div>AC REPAIR &mdash; ELK GROVE HOMEOWNER</div>
              </div>
              <div>
                <div className="text-signal mb-1">THEME COUNT</div>
                <div>&ldquo;HONEST-NOT-UPSELL&rdquo; APPEARS IN 14 / 33 REVIEWS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
