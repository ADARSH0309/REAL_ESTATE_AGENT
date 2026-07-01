import { MaskReveal, Reveal } from "@/components/Reveal";

const principles = [
  { n: "i", t: "RERA Protection", d: "Complete legal validation. We only represent 100% RERA compliant and registered projects." },
  { n: "ii", t: "Growth Corridors", d: "Highly strategic micro-market placements near upcoming airports, metro lines, and expressways." },
  { n: "iii", t: "AI Calling Platform", d: "Instant automated calling console. Speak to Ridhima or Sarah on your phone in under 60 seconds." },
  { n: "iv", t: "Finance Support", d: "Pre-approved loan structures from partner banks with simplified processing times under 14 days." },
];

export function Architecture() {
  return (
    <section id="architecture" className="bg-ink-deep px-6 py-32 text-paper md:px-12 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-2">
            <Reveal>
              <span className="eyebrow text-paper/70">04 — Architecture</span>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="display-lg">
              <MaskReveal>Four materials.</MaskReveal>
              <br />
              <MaskReveal delay={0.1}>One <em className="italic">long</em> conversation.</MaskReveal>
            </h2>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-px bg-paper/10 md:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.1}>
              <div className="group h-full bg-ink-deep p-10 transition-colors duration-500 hover:bg-paper hover:text-ink-deep">
                <div className="font-serif text-5xl italic text-paper/40 transition-colors group-hover:text-ink/40">
                  {p.n}.
                </div>
                <h3 className="display-md mt-12">{p.t}</h3>
                <p className="mt-6 text-sm leading-relaxed text-paper/70 transition-colors group-hover:text-ink/70">
                  {p.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
