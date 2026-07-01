import { MaskReveal, Reveal } from "@/components/Reveal";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import architecture from "@/assets/architecture-1.jpg";

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="residences" ref={ref} className="px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-2">
          <Reveal>
            <span className="eyebrow text-ink/70">01 — The Vision</span>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-7">
          <h2 className="display-lg">
            <MaskReveal>An understated </MaskReveal>
            <MaskReveal delay={0.1}><em className="italic">monument</em> to</MaskReveal>
            <br />
            <MaskReveal delay={0.2}>modern, luxury </MaskReveal>
            <MaskReveal delay={0.3}>living.</MaskReveal>
          </h2>
          <Reveal delay={0.4} className="mt-12 max-w-xl text-base leading-relaxed text-ink/80">
            <p>
              Elite Realty Platinum is a premier real estate consultancy operating across Delhi NCR and Miami since 2014. With over 2,400 successful residential and commercial transactions, we curate high-end residences shaped by clean design, strategic growth locations, and absolute legal protection.
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 mt-12 md:col-span-3 md:mt-0">
          <motion.div style={{ y }} className="overflow-hidden">
            <img
              src={architecture}
              alt="Facade detail"
              width={1280}
              height={1600}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
