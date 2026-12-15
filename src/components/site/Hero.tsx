import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import mountainHotel from "@/assets/mountain-hotel.png";
import exterior from "@/assets/exterior.png";
import terraceView from "@/assets/terrace-view.png";
import roomBalcony from "@/assets/room-balcony.png";
import { defaultEnquiry, telLink } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

const slides = [
  {
    src: mountainHotel,
    alt: "Himalayan valley view near Sharma Hotel Chail Inn, Himachal Pradesh",
  },
  { src: exterior, alt: "Exterior of Sharma Hotel Chail Inn with balcony rooms in Chail" },
  { src: terraceView, alt: "Terrace overlooking the Himalayan valley at Chail" },
  { src: roomBalcony, alt: "Private balcony with forest view at Sharma Hotel Chail Inn" },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={index}
            src={slides[index].src}
            alt={slides[index].alt}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0, scale: 1.14 }}
            transition={{ opacity: { duration: 1.6 }, scale: { duration: 7.5, ease: "linear" } }}
            className="absolute inset-0 size-full object-cover"
            fetchPriority={index === 0 ? "high" : "low"}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/85" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-28 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="eyebrow"
        >
          Chail · Himachal Pradesh
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl text-[2.6rem] leading-[1.02] text-ivory sm:text-6xl lg:text-7xl"
        >
          The Best Hotel in Chail <span className="text-shimmer">for Mountain-View Stays.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg"
        >
          Sharma Hotel Chail Inn brings peaceful Himalayan views, private balconies, clean rooms and
          warm hospitality together near Chail Wildlife Sanctuary and Chail Palace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.62rem] uppercase tracking-[0.17em] text-ivory/75"
        >
          <span className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-display)] text-lg text-gold">4.9</span>
            Guest-rated stay
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rotate-45 bg-gold" />
            Private mountain balconies
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rotate-45 bg-gold" />
            Family-friendly rooms
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.72 }}
          className="mt-9 grid w-full max-w-2xl gap-3 sm:flex sm:flex-wrap"
        >
          <a
            href="#booking"
            className="group relative inline-flex min-h-12 w-full items-center justify-center overflow-hidden rounded-full bg-gold px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-charcoal shadow-lg transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
          >
            <span className="gold-frame absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
            <span className="relative">Book Your Stay</span>
          </a>
          <a
            href={defaultEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ivory/55 px-8 py-4 text-[0.7rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp Us
          </a>
          <a
            href={telLink}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ivory/55 px-8 py-4 text-[0.7rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
          >
            <PhoneIcon className="size-4" /> Call Now
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex gap-2.5 sm:mt-14"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show hero image ${i + 1}`}
              onClick={() => setIndex(i)}
              className="group p-1"
            >
              <span
                className={`block h-0.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-10 bg-gold" : "w-5 bg-ivory/40 group-hover:bg-ivory/70"
                }`}
              />
            </button>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute inset-x-0 bottom-7 mx-auto flex w-fit flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.4em] text-ivory/70"
      >
        Scroll to Explore
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="size-4 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
