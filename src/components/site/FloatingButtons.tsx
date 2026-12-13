import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar } from "lucide-react";
import { telLink, defaultEnquiry } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

export function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating WhatsApp */}
      <AnimatePresence>
        {show ? (
          <motion.a
            href={defaultEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
          >
            <WhatsAppIcon className="size-7" />
          </motion.a>
        ) : null}
      </AnimatePresence>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-card/95 shadow-[0_-12px_30px_-20px_oklch(0.2_0.015_70/0.4)] backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]">
        <a
          href={telLink}
          className="flex flex-col items-center gap-1 py-3 text-[0.68rem] uppercase tracking-[0.12em] text-primary transition-colors active:text-gold"
        >
          <PhoneIcon className="size-5 text-gold" />
          Call
        </a>
        <a
          href={defaultEnquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-border py-3 text-[0.68rem] uppercase tracking-[0.12em] text-primary transition-colors active:text-gold"
        >
          <WhatsAppIcon className="size-5 text-gold" />
          WhatsApp
        </a>
        <a
          href="/contact#booking"
          className="flex flex-col items-center gap-1 bg-gold py-3 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-charcoal transition-colors active:bg-gold-soft"
        >
          <Calendar className="size-5" strokeWidth={1.3} />
          Book Now
        </a>
      </div>
    </>
  );
}
