import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Clock, Tag } from "lucide-react";
import { SiteLayout } from "@/components/site/PageChrome";
import { Reveal, GoldButton, OutlineButton } from "@/components/site/primitives";
import { blogPosts } from "@/lib/blog";
import { HOTEL, defaultEnquiry } from "@/lib/hotel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }: { params: { slug: string } }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: post ? `${post.title} | Sharma Hotel Chail Inn` : "Blog | Sharma Hotel Chail Inn",
        },
        {
          name: "description",
          content: post?.description ?? "Chail travel guides from Sharma Hotel Chail Inn.",
        },
        {
          name: "keywords",
          content: post?.keywords.join(", ") ?? "Chail travel guide",
        },
        {
          property: "og:title",
          content: post
            ? `${post.title} | Sharma Hotel Chail Inn`
            : "Blog | Sharma Hotel Chail Inn",
        },
        { property: "og:description", content: post?.description ?? "" },
        { property: "og:type", content: "article" },
        {
          rel: "canonical",
          href: `https://www.sharmahotelchailinn.com/blog/${params.slug}`,
        },
      ],
      scripts: post
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: post.title,
                description: post.description,
                datePublished: post.date,
                author: { "@type": "Organization", name: HOTEL.name },
                publisher: { "@type": "Organization", name: HOTEL.name },
                mainEntityOfPage: `https://www.sharmahotelchailinn.com/blog/${post.slug}`,
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: post.faq.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }),
            },
          ]
        : [],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <SiteLayout>
        <section className="flex min-h-[60svh] items-center justify-center bg-background px-5 pt-24">
          <div className="text-center">
            <h1 className="text-4xl text-primary">Guide not found</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              This guide doesn't exist — browse all our Chail travel guides instead.
            </p>
            <div className="mt-8">
              <GoldButton href="/blog">All Guides</GoldButton>
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  const others = blogPosts.filter((p) => p.slug !== slug);

  return (
    <SiteLayout>
      <article>
        <header className="relative flex min-h-[56svh] items-end overflow-hidden">
          <div className="absolute inset-0">
            <img src={post.image} alt={post.imageAlt} className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/55 to-charcoal/90" />
          </div>
          <div className="relative mx-auto w-full max-w-3xl px-5 pt-40 pb-16 lg:px-10">
            <Reveal>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-ivory/70 transition-colors hover:text-gold"
              >
                <ArrowLeft className="size-3.5" /> All Guides
              </Link>
              <h1 className="mt-5 text-3xl leading-[1.1] text-ivory sm:text-5xl">{post.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-[0.65rem] uppercase tracking-[0.18em] text-ivory/70">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5 text-gold" />
                  {new Date(post.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-gold" />
                  {post.readTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag className="size-3.5 text-gold" />
                  {HOTEL.name}
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="bg-grain bg-background">
          <div className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
            {post.sections.map((section, si) => (
              <Reveal key={section.heading} delay={Math.min(si * 0.04, 0.2)}>
                <section className={si > 0 ? "mt-12" : ""}>
                  <h2 className="text-3xl leading-snug text-primary">{section.heading}</h2>
                  {section.paragraphs.map((p, pi) => (
                    <p
                      key={pi}
                      className="mt-5 text-[0.95rem] leading-[1.85] text-muted-foreground"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              </Reveal>
            ))}

            <Reveal>
              <section className="mt-16">
                <p className="eyebrow">Common Questions</p>
                <h2 className="mt-3 text-3xl text-primary">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="mt-8">
                  {post.faq.map((f) => (
                    <AccordionItem key={f.q} value={f.q} className="border-border">
                      <AccordionTrigger className="text-left text-lg font-[family-name:var(--font-display)] text-primary hover:text-gold hover:no-underline">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            </Reveal>

            <Reveal>
              <aside className="mt-16 border border-gold/30 bg-secondary p-8 sm:p-10">
                <p className="eyebrow">Stay With Us</p>
                <h2 className="mt-3 text-3xl text-primary">Planning a Trip to Chail?</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Sharma Hotel Chail Inn is a family-run stay with clean rooms, private
                  mountain-view balconies, on-site dining and free parking — minutes from the
                  sanctuary and the palace. Message us for honest advice and fast booking.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <GoldButton href="/contact#booking">Book Your Stay</GoldButton>
                  <OutlineButton href={defaultEnquiry} target="_blank">
                    WhatsApp Us
                  </OutlineButton>
                </div>
              </aside>
            </Reveal>

            {others.length > 0 ? (
              <Reveal>
                <div className="mt-16">
                  <p className="eyebrow">Keep Reading</p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {others.map((o) => (
                      <Link
                        key={o.slug}
                        to={`/blog/${o.slug}`}
                        className="card-lift group border border-border bg-card p-6"
                      >
                        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">
                          {new Date(o.date).toLocaleDateString("en-IN", {
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                        <h3 className="mt-2 text-lg leading-snug text-primary transition-colors group-hover:text-gold">
                          {o.title}
                        </h3>
                        <span className="mt-4 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-primary">
                          Read <ArrowLeft className="size-3.5 rotate-180" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
