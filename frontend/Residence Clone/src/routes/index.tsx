import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Intro } from "@/components/site/Intro";
import { Residences } from "@/components/site/Residences";
import { Amenities } from "@/components/site/Amenities";
import { Architecture } from "@/components/site/Architecture";
import { Neighborhood } from "@/components/site/Neighborhood";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elite Realty Platinum — Luxury Real Estate Delhi NCR & Miami" },
      {
        name: "description",
        content:
          "Elite Realty Platinum is a premier real estate consultancy. Explore RERA-registered luxury apartments, villas, and commercial properties with instant AI assistant callbacks.",
      },
      { property: "og:title", content: "Elite Realty Platinum" },
      { property: "og:description", content: "Premium Real Estate Consultancy in Delhi NCR & Miami." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-paper text-ink-deep">
      <Nav />
      <Hero />
      <Marquee />
      <Intro />
      <Residences />
      <Amenities />
      <Architecture />
      <Neighborhood />
      <Contact />
      <Footer />
    </main>
  );
}
