"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Are you actually licensed?",
    a: "Yes. CSLB License #955437, classification C-20 (Warm Air Heating, Ventilating & Air Conditioning), Active status. 163 permits pulled and closed with the County of Sacramento, verifiable on BuildZoom. We&rsquo;ll write the license number on the invoice.",
  },
  {
    q: "What&rsquo;s the service radius?",
    a: "Wilton (home base), Elk Grove, Sacramento (south + central), Galt, Herald, Sloughhouse, Rancho Murieta and the Cosumnes area. No trip-charge upcharge for rural addresses inside that radius.",
  },
  {
    q: "Do you actually answer the phone at night?",
    a: "Yes. Armando personally takes the after-hours line. Nights, weekends, holidays. Phone triage is free &mdash; if we can walk you through a breaker reset or a filter swap over the phone, we will, and we won&rsquo;t roll a truck just to bill you.",
  },
  {
    q: "Is the estimate free?",
    a: "Diagnostic and estimate on new installations: free. On repair calls, there is a diagnostic fee that gets rolled into the repair if you approve the work. It&rsquo;s written on the invoice up front.",
  },
  {
    q: "What&rsquo;s your response time on emergencies?",
    a: "Same-day for anything called in before mid-afternoon during the summer AC season. Emergency (no-heat / no-cool) after-hours rolls target within the hour from Wilton, longer to the outer edges of the radius.",
  },
  {
    q: "Do you service commercial buildings?",
    a: "Yes. Split systems and rooftop package units for offices, retail, restaurants and light industrial in Elk Grove and south Sacramento. We&rsquo;ll work around your open hours &mdash; nights and weekends on request.",
  },
  {
    q: "Which brands do you install?",
    a: "Carrier, Trane, Lennox, Bryant, Rheem, Goodman &mdash; whichever fits the load calc and your budget. We don&rsquo;t take brand kickbacks and we&rsquo;ll tell you when a mid-tier system is a better call than the top-of-line for your house.",
  },
  {
    q: "How does the pricing structure work?",
    a: "Diagnostic fee up front, written. Two options quoted after diagnosis: the cheapest fix that actually solves the problem, and the full replacement price if applicable. Both in writing. No verbal upsells, no surprise line items on the invoice.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b border-ink bg-paper-tint">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid mb-3">
              [ FIELD Q&amp;A / 08 ]
            </div>
            <h2
              className="font-display leading-[0.9]"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
            >
              THINGS
              <br />
              PEOPLE
              <br />
              ACTUALLY
              <br />
              ASK.
            </h2>
            <p className="mt-6 text-ink-mid leading-relaxed max-w-[36ch]">
              Eight questions we get on the phone before every job. If yours
              isn&rsquo;t here, call. Phone triage is free.
            </p>
          </div>

          <div className="md:col-span-8">
            <ul className="border-t border-ink">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={i} className="border-b border-ink">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-start justify-between gap-6 py-5 md:py-6 text-left group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid pt-1.5">
                          Q.{String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-xl md:text-2xl leading-[1.05]">
                          {f.q}
                        </span>
                      </div>
                      <span
                        className="font-display text-2xl md:text-3xl leading-none pt-1 text-signal shrink-0"
                        aria-hidden
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 md:pb-8 md:pl-24 pl-14 pr-2 text-ink-mid leading-relaxed">
                        {f.a}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
