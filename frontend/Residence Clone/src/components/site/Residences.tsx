import { MaskReveal, Reveal } from "@/components/Reveal";
import interior from "@/assets/interior-1.jpg";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const specs = [
  { k: "RERA Registered", v: "100%" },
  { k: "Successful Transactions", v: "2,400+" },
  { k: "Premium Portfolio", v: "NCR & Miami" },
  { k: "Approved Banks", v: "SBI, HDFC & more" },
];

export function Residences() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "10%"]);

  return (
    <section ref={ref} className="bg-paper-soft px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8">
        <div className="col-span-12 overflow-hidden md:col-span-6">
          <motion.img
            style={{ y }}
            src={interior}
            alt="Residence interior"
            width={1280}
            height={1600}
            loading="lazy"
            className="aspect-[4/5] w-full scale-110 object-cover"
          />
        </div>
        <div className="col-span-12 flex flex-col justify-between md:col-span-5 md:col-start-8">
          <div>
            <Reveal>
              <span className="eyebrow text-ink/70">02 — The Portfolio</span>
            </Reveal>
            <h2 className="display-lg mt-8">
              <MaskReveal>Properties shaped</MaskReveal>
              <br />
              <MaskReveal delay={0.1}>around <em className="italic">extraordinary</em></MaskReveal>
              <br />
              <MaskReveal delay={0.2}>living.</MaskReveal>
            </h2>
            <Reveal delay={0.3} className="mt-10 text-base leading-relaxed text-ink/80">
              <p>
                From modern high-rises on the Dwarka Expressway to pristine beach condos in Miami. Every listing in our exclusive portfolio is RERA verified, legally due-diligenced, and pre-approved by leading financial institutions for instant home loans.
              </p>
            </Reveal>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-rule pt-8">
            {specs.map((s, i) => (
              <Reveal key={s.k} delay={0.1 * i}>
                <div>
                  <div className="eyebrow text-ink/60">{s.k}</div>
                  <div className="mt-2 font-serif text-2xl">{s.v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
