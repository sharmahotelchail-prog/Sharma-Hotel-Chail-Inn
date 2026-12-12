import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/PageChrome";
import { SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/primitives";
import { blogPosts } from "@/lib/blog";
import { GoldButton } from "@/components/site/primitives";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      {
        title: "Chail Travel Guide & Blog | Sharma Hotel Chail Inn",
      },
      {
        name: "description",
        content:
          "Chail travel guides from Sharma Hotel Chail Inn — best places to visit in Chail, the best time to visit, how to reach Chail from Delhi and Chandigarh, and local tips for a perfect Himalayan stay.",
      },
      {
        name: "keywords",
        content:
          "Chail travel guide, Chail blog, places to visit in Chail, best time to visit Chail, how to reach Chail, Chail tourism",
      },
      { property: "og:title", content: "Chail Travel Guide & Blog | Sharma Hotel Chail Inn" },
      {
        property: "og:description",
        content:
          "Guides to the best places, seasons and routes for your Chail trip — written by the team at Sharma Hotel Chail Inn.",
      },
      { rel: "canonical", href: "https://www.sharmahotelchailinn.com/blog" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Chail Travel Journal"
        title="Guides for Your Mountain Trip."
        intro="Everything we tell our guests at the front desk — the best sights, the right season and the easiest routes to Chail — written down so you can plan with confidence."
        image={blogPosts[0].image}
        imageAlt="Himalayan views around Chail, Himachal Pradesh"
      >
        <GoldButton href="/contact#booking">Plan Your Stay</GoldButton>
      </PageHero>

      <section className="bg-grain bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionHeading
            eyebrow="Latest Guides"
            title="Read Before You Travel."
            intro="Practical, local and honest guides from a family-run hotel in the hills."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <article className="card-lift group flex h-full flex-col border border-border bg-card">
                  <div className="zoom-media">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="aspect-16/10 w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-4 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="size-3.5 text-gold" />
                        {new Date(post.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5 text-gold" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl leading-snug text-primary transition-colors group-hover:text-gold">
                      <Link to={`/blog/${post.slug}`} className="hover:text-gold">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {post.description}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-gold"
                    >
                      Read Guide <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
