import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { Rooms, MountainExperience, Facilities } from "@/components/site/Sections";
import { Testimonials } from "@/components/site/Testimonials";
import { GoldButton, OutlineButton } from "@/components/site/primitives";
import roomDeluxe from "@/assets/room-deluxe.png";
import { HOTEL } from "@/lib/hotel";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      {
        title: "Best Hotel in Chail Rooms | Mountain-View Balcony Rooms & Rates",
      },
      {
        name: "description",
        content:
          "Compare rooms at Sharma Hotel Chail Inn: Standard Cosy Double ₹1,800–₹2,500 and Deluxe Balcony Mountain-View ₹2,500–₹3,200 per room per night. Ask us for Family and Premium Valley-View rates.",
      },
      { property: "og:title", content: "Rooms & Suites | Sharma Hotel Chail Inn" },
      {
        property: "og:description",
        content:
          "Balcony mountain-view rooms, family rooms and cosy doubles in Chail, Himachal Pradesh.",
      },
      { rel: "canonical", href: "https://www.sharmahotelchailinn.com/rooms" },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Rooms & Suites"
        title="The Best Rooms in Chail for Every Kind of Stay."
        intro="Spotless rooms and suites at Sharma Hotel Chail Inn — private balconies, Himalayan mountain views, family rooms and cosy doubles, with clear per-night rates."
        image={roomDeluxe}
        imageAlt="Spacious mountain-view room with private balcony at Sharma Hotel Chail Inn"
      >
        <GoldButton href="/contact#booking">Check Availability</GoldButton>
        <OutlineButton href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" tone="light">
          WhatsApp Us
        </OutlineButton>
      </PageHero>
      <Rooms />
      <MountainExperience />
      <Facilities />
      <Testimonials />
    </SiteLayout>
  );
}
