import { createFileRoute } from "@tanstack/react-router";
import { Coffee, MapPin, Mountain, Users } from "lucide-react";
import { SiteLayout } from "@/components/site/PageChrome";
import { Hero } from "@/components/site/Hero";
import {
  Welcome,
  Highlights,
  Rooms,
  MountainExperience,
  ChailStory,
  Attractions,
  Dining,
  Facilities,
  WhyStay,
} from "@/components/site/Sections";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Booking } from "@/components/site/Booking";
import { MapSection } from "@/components/site/MapSection";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Sharma Hotel Chail Inn | Best Hotel in Chail for Mountain View Stay",
      },
      {
        name: "description",
        content:
          "Looking for the best hotel in Chail? Sharma Hotel Chail Inn offers comfortable rooms, balcony and mountain views, family-friendly stays, on-site dining and easy booking by phone or WhatsApp. Near Chail Wildlife Sanctuary & Chail Palace.",
      },
      { property: "og:title", content: "Sharma Hotel Chail Inn | A Peaceful Stay in the Hills" },
      {
        property: "og:description",
        content:
          "Comfortable rooms, mountain-view balconies and warm hospitality in Chail, Himachal Pradesh.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.sharmahotelchailinn.com/" }],
  }),
  component: Index,
});

const stayHighlights = [
  { icon: Mountain, title: "Himalayan views", detail: "A slower pace in the hills" },
  { icon: Users, title: "Family friendly", detail: "Comfortable stays for all" },
  { icon: Coffee, title: "On-site dining", detail: "Home-style meals" },
  { icon: MapPin, title: "Chail, Himachal", detail: "Close to local highlights" },
];

function StayHighlights() {
  return (
    <section aria-label="Sharma Hotel Chail Inn highlights" className="relative z-10 -mt-8 px-5">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_60px_-38px_rgba(20,45,35,.55)] sm:grid-cols-2 lg:grid-cols-4">
        {stayHighlights.map((item, index) => (
          <div
            key={item.title}
            className={`flex items-center gap-4 px-6 py-5 ${index < stayHighlights.length - 1 ? "border-b border-border sm:border-b-0 lg:border-r" : ""} ${index === 0 || index === 2 ? "sm:border-r lg:border-r" : ""}`}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <item.icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-medium text-primary">{item.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{item.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function GoldMarquee() {
  const items = [
    "Mountain Views",
    "Private Balconies",
    "Family Rooms",
    "On-Site Dining",
    "Free Wi-Fi",
    "Free Parking",
    "Near Chail Sanctuary",
  ];
  return (
    <div
      aria-hidden
      className="gold-frame relative z-10 overflow-hidden border-y border-gold/40 py-3.5"
    >
      <div className="marquee-track gap-10 pr-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-10">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-10 text-[0.65rem] font-medium uppercase tracking-[0.3em] whitespace-nowrap text-charcoal"
              >
                {item}
                <Sparkles className="size-3.5 text-charcoal/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <StayHighlights />
      <GoldMarquee />
      <Welcome />
      <Highlights />
      <Rooms />
      <MountainExperience />
      <ChailStory />
      <Attractions />
      <Dining />
      <Facilities />
      <Gallery />
      <WhyStay />
      <Testimonials />
      <FAQ />
      <Booking />
      <MapSection />
    </SiteLayout>
  );
}
