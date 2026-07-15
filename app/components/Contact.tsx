export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper border-b border-ink">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-6">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-signal mb-3">
              [ CALL THE OWNER ]
            </div>
            <a
              href="tel:9167479882"
              className="block font-display text-signal leading-[0.85] hover:text-paper transition-colors"
              style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)", letterSpacing: "-0.03em" }}
            >
              (916)
              <br />
              747-9882
            </a>
            <p className="mt-6 text-paper/70 text-lg leading-snug max-w-[42ch]">
              One number. Armando answers. Nights, weekends, holidays. Phone
              triage is free &mdash; you won&rsquo;t pay to describe a
              symptom.
            </p>
          </div>

          <div className="md:col-span-5 md:col-start-8 space-y-6">
            <InfoBlock label="OFFICE">
              11050 Wilton Rd, Suite A<br />
              Wilton, CA 95693
            </InfoBlock>
            <InfoBlock label="HOURS">
              24 / 7 DISPATCH
              <br />
              Same-day service Mon &ndash; Sat during AC season
            </InfoBlock>
            <InfoBlock label="LICENSE">
              CSLB #955437 &mdash; C-20 HVAC
              <br />
              Active · 163 permits (BuildZoom)
            </InfoBlock>
            <InfoBlock label="SOCIAL">
              <a
                href="https://www.facebook.com/andradehvac/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-signal underline-offset-4 hover:text-signal"
              >
                facebook.com/andradehvac
              </a>
            </InfoBlock>
          </div>
        </div>

        <div className="mt-14 rule-hazard" />
      </div>
    </section>
  );
}

function InfoBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-paper/20 pt-4">
      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-signal mb-2">
        [ {label} ]
      </div>
      <div className="font-mono text-sm tracking-wide leading-relaxed">
        {children}
      </div>
    </div>
  );
}
