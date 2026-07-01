import { motion } from "motion/react";

const items = ["12 Residences", "Garden Court", "Spa & Pool", "Concierge", "Private Cellar", "Rooftop Terrace"];

export function Marquee() {
  return (
    <section className="overflow-hidden border-y border-rule py-8">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-16 font-serif text-3xl italic text-ink/70 md:text-5xl">
            {item}
            <span className="text-ink/30">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
