import { MaskReveal, Reveal } from "@/components/Reveal";
import a1 from "@/assets/amenity-1.jpg";
import a2 from "@/assets/amenity-2.jpg";
import a3 from "@/assets/amenity-3.jpg";

const items = [
  {
    img: a1,
    eyebrow: "I.",
    title: "Verified Catalog",
    text: "Explore luxury residential and commercial property layouts, detailed pricing guides, and legal RERA statuses directly.",
    w: 1600, h: 1100,
  },
  {
    img: a2,
    eyebrow: "II.",
    title: "AI Voice Agents",
    text: "Connect instantly with Sarah or Ridhima, our digital property agents. They call your phone to schedule tours and answer questions 24/7.",
    w: 1280, h: 1600,
  },
  {
    img: a3,
    eyebrow: "III.",
    title: "Financial Partners",
    text: "Seamless home loan assistance through SBI, HDFC, ICICI, and Axis Bank with exclusive competitive interest rates.",
    w: 1600, h: 1100,
  },
];

export function Amenities() {
  return (
    <section id="amenities" className="px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-2">
            <Reveal>
              <span className="eyebrow text-ink/70">03 — Amenities</span>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-8">
            <h2 className="display-lg">
              <MaskReveal>A house of </MaskReveal>
              <MaskReveal delay={0.1}><em className="italic">quiet</em> rituals.</MaskReveal>
            </h2>
          </div>
        </div>

        <div className="mt-24 space-y-32">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`grid grid-cols-12 items-end gap-8 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="col-span-12 overflow-hidden md:col-span-8">
                <Reveal>
                  <img
                    src={item.img}
                    alt={item.title}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                </Reveal>
              </div>
              <div className="col-span-12 md:col-span-3 md:col-start-10">
                <Reveal delay={0.15}>
                  <div className="eyebrow text-ink/60">{item.eyebrow}</div>
                  <h3 className="display-md mt-3">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75">{item.text}</p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
