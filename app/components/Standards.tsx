export default function Standards() {
  return (
    <section className="bg-paper-tint border-b border-ink">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ THE STANDARD ]
            </div>
            <div
              className="font-display leading-[0.9]"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)" }}
            >
              THE HVAC
              <br />
              INDUSTRY&rsquo;S
              <br />
              <span className="text-signal">REPUTATION</span>
              <br />
              IS OUR
              <br />
              PROBLEM.
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-ink-mid text-lg leading-relaxed">
            <p>
              Somewhere between the &lsquo;free estimate&rsquo; ads and the
              $12,000 rooftop-replacement quotes, the trade lost the plot. A
              homeowner shouldn&rsquo;t have to hire an HVAC guy to figure out
              if the HVAC guy is telling the truth.
            </p>
            <p>
              We do this the old way. One person answers the phone. That same
              person shows up to the diagnosis. Every reading gets written on
              the invoice &mdash; superheat, subcool, capacitor microfarads,
              static pressure &mdash; so any second opinion can verify it. If
              the fix is a $60 part, we&rsquo;ll show you the reading and hand
              you the old capacitor.
            </p>
            <p>
              If it&rsquo;s a full system, we&rsquo;ll walk you through the
              load calc and explain why. Either way, the county gets the
              permit and the customer gets the receipt. That&rsquo;s the deal.
            </p>
            <div className="pt-6 border-t border-rule grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-ink">
              <div>CSLB #955437</div>
              <div>C-20 HVAC</div>
              <div>ACTIVE STATUS</div>
              <div>163 PERMITS · BUILDZOOM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
