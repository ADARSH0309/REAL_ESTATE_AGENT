import { MaskReveal, Reveal } from "@/components/Reveal";
import location from "@/assets/location.jpg";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Neighborhood() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section id="neighborhood" ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src={location}
          alt="Neighborhood aerial"
          width={1920}
          height={1100}
          loading="lazy"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-paper/85" />
      </motion.div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8 px-6 py-32 md:px-12 md:py-48">
        <div className="col-span-12 md:col-span-2">
          <Reveal>
            <span className="eyebrow text-ink/70">05 — Neighborhood</span>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-7">
          <h2 className="display-lg">
            <MaskReveal>Set within a </MaskReveal>
            <MaskReveal delay={0.1}>strategic, <em className="italic">fast-growing</em></MaskReveal>
            <br />
            <MaskReveal delay={0.2}>corridor of NCR.</MaskReveal>
          </h2>
          <Reveal delay={0.3} className="mt-10 max-w-xl text-base leading-relaxed text-ink/80">
            <p>
              Bordered by top-tier schools and lush green belts. Positioned adjacent to the Dwarka Expressway for effortless travel. Direct access to the cyber hubs and shopping centers.
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 mt-12 grid grid-cols-3 gap-6 border-t border-rule pt-10 md:col-span-3 md:mt-0">
          {[
            { v: "20", k: "min — IGI Airport" },
            { v: "3", k: "min — Sec 101 Metro" },
            { v: "10", k: "min — Cyber City" },
          ].map((s, i) => (
            <Reveal key={s.k} delay={i * 0.1}>
              <div>
                <div className="font-serif text-5xl">{s.v}</div>
                <div className="eyebrow mt-2 text-ink/60">{s.k}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
