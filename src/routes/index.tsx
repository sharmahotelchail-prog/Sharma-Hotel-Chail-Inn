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
import { Reveal, GoldButton } from "@/components/site/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Sharma Hotel Chail Inn | Best Hotel in Chail for Mountain View Stay",
      },
      {
        name: "description",
        content:
          "Sharma Hotel Chail Inn — rated among the best hotels in Chail, Himachal Pradesh. Clean rooms with private mountain-view balconies, family rooms, on-site dining, free Wi-Fi & parking. Near Chail Palace & Wildlife Sanctuary. Book direct on WhatsApp or call.",
      },
      {
        property: "og:title",
        content: "Sharma Hotel Chail Inn | Best Hotel in Chail, Himachal Pradesh",
      },
      {
        property: "og:description",
        content:
          "Clean rooms with private mountain-view balconies, family rooms and warm hospitality — rated among the best hotels in Chail, Himachal Pradesh.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.sharmahotelchailinn.com/" }],
  }),
  component: Index,
});

const stayHighlights = [
  { icon: Mountain, title: "Best mountain views", detail: "Balconies over the Chail hills" },
  { icon: Users, title: "Best for families", detail: "Spacious family rooms" },
  { icon: Coffee, title: "On-site dining", detail: "Home-style Himachali meals" },
  { icon: MapPin, title: "Top Chail location", detail: "Walk to the sanctuary & palace" },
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

function BookingTrustStrip() {
  const points = [
    "Best-rate guarantee on direct booking",
    "Reply within minutes on WhatsApp",
    "Free parking · Free Wi-Fi",
    "Walk to Chail Wildlife Sanctuary",
  ];
  return (
    <section
      aria-label="Why book direct with Sharma Hotel Chail Inn"
      className="bg-charcoal py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Book Direct, Book Easy</p>
          <h2 className="mt-4 text-3xl leading-tight text-ivory sm:text-4xl">
            Reserve the Best Stay in Chail — in One Message.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden border border-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, i) => (
            <Reveal key={point} delay={i * 0.06}>
              <div className="glass-dark flex h-full items-center gap-3 px-6 py-7">
                <span className="size-1.5 shrink-0 rotate-45 bg-gold" />
                <p className="text-sm text-ivory/85">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <GoldButton href="/contact#booking">Check Availability Now</GoldButton>
        </Reveal>
      </div>
    </section>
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
      <BookingTrustStrip />
      <Booking />
      <MapSection />
    </SiteLayout>
  );
}
