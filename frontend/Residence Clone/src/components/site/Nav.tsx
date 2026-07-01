import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Residences", href: "#residences" },
  { label: "Amenities", href: "#amenities" },
  { label: "Architecture", href: "#architecture" },
  { label: "Neighborhood", href: "#neighborhood" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-paper/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12 md:py-7">
          <a href="#top" className="font-serif text-2xl tracking-tight md:text-3xl">
            Elite Realty Platinum
          </a>
          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-xs uppercase tracking-[0.22em] text-ink/80 transition-colors hover:text-ink-deep"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden border border-ink/30 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.22em] text-ink-deep transition-colors hover:bg-ink-deep hover:text-paper md:inline-block"
          >
            Enquire
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="flex flex-col gap-1.5 md:hidden"
          >
            <span className="block h-px w-7 bg-ink-deep" />
            <span className="block h-px w-7 bg-ink-deep" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-paper md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-serif text-2xl">Elite Realty Platinum</span>
              <button aria-label="Close" onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.22em]">
                Close
              </button>
            </div>
            <nav className="flex flex-col gap-6 px-6 pt-12">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-4xl"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
