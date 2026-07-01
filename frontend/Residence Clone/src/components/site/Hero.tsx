import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MaskReveal, Reveal } from "@/components/Reveal";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[110vh] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Élyse Residence at dusk"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/30 via-transparent to-ink-deep/60" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-screen flex-col justify-between px-6 pt-32 pb-12 md:px-12 md:pt-40 md:pb-16"
      >
        <div className="max-w-5xl">
          <Reveal delay={0.4}>
            <span className="eyebrow text-paper/80">Elite Realty Platinum — Est. 2014</span>
          </Reveal>
          <h1 className="display-xl mt-6 text-paper">
            <MaskReveal delay={0.55}>Curated spaces</MaskReveal>
            <br />
            <MaskReveal delay={0.7}>
              <em className="font-light italic">composed</em>&nbsp;in luxury.
            </MaskReveal>
          </h1>
        </div>

        <div className="flex items-end justify-between text-paper">
          <Reveal delay={1} className="max-w-xl">
            <p className="text-sm leading-relaxed text-paper/85">
              A private collection of premium residential spaces set across Delhi NCR's strategic corridors and Miami's pristine beachfront.
            </p>
          </Reveal>
          <Reveal delay={1.15} className="hidden md:block">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-paper/80">
              <span>Scroll</span>
              <span className="block h-px w-12 bg-paper/50" />
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
