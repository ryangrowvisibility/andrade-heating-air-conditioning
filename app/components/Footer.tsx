export default function Footer() {
  return (
    <footer className="bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl leading-none">ANDRADE</span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid">
              HVAC / EST 2011
            </span>
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid text-center">
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-signal mr-2 align-middle" />
            24 / 7 DISPATCH · WILTON · ELK GROVE · SACRAMENTO
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-mid md:text-right">
            &copy; {new Date().getFullYear()} ANDRADE HEATING &amp; AIR
            CONDITIONING &mdash; CSLB #955437
          </div>
        </div>
      </div>
    </footer>
  );
}
