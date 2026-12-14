import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { defaultEnquiry } from "@/lib/hotel";
import { GoldButton, OutlineButton, SectionHeading } from "./primitives";

const faqs = [
  {
    q: "Is Sharma Hotel Chail Inn family friendly?",
    a: "Yes, the property offers family-friendly rooms and facilities for a comfortable stay with children and groups.",
  },
  {
    q: "Does the hotel have mountain views?",
    a: "Yes, selected rooms and private balconies offer peaceful views across the surrounding Chail hills.",
  },
  {
    q: "Is Wi-Fi available?",
    a: "Yes, complimentary Wi-Fi is available throughout the property.",
  },
  {
    q: "Is parking available?",
    a: "Yes, complimentary private on-site parking is available for guests arriving by car.",
  },
  {
    q: "Does the property have a restaurant?",
    a: "Yes, our on-site restaurant serves fresh meals, breakfast and vegetarian options through the day.",
  },
  {
    q: "Is room service available?",
    a: "Yes, room service is available so you can enjoy a relaxed meal or refreshment in your room.",
  },
  {
    q: "Is Chail Wildlife Sanctuary nearby?",
    a: "Yes, Chail Wildlife Sanctuary is approximately 500 metres from the property.",
  },
  {
    q: "Is Chail Palace nearby?",
    a: "Yes, Chail Palace is within a short walking distance from the hotel.",
  },
  {
    q: "What are the room prices per night?",
    a: "Standard Cosy Double rooms are ₹1,800–₹2,500 per room per night. Deluxe Balcony Mountain-View rooms are ₹2,500–₹3,200 per room per night. Message us on WhatsApp for Family Room and Premium Valley-View rates.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently Asked Questions."
          align="center"
          intro="Quick answers to the things guests ask us most before arriving in Chail."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_70px_-48px_oklch(0.2_0.015_70/0.55)]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const answerId = `faq-answer-${i}`;
            const questionId = `faq-question-${i}`;

            return (
              <div key={f.q} className="border-b border-border last:border-b-0">
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:px-7"
                >
                  <span className="text-base leading-snug text-primary sm:text-lg">{f.q}</span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-7">
                        {f.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <GoldButton href="/contact#booking">Check Availability</GoldButton>
          <OutlineButton href={defaultEnquiry} target="_blank">
            Ask on WhatsApp
          </OutlineButton>
        </div>
      </div>
    </section>
  );
}
