import { motion } from "motion/react";
import { Calendar } from "lucide-react";
import { telLink, defaultEnquiry } from "@/lib/hotel";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";

export function FloatingButtons() {
  return (
    <>
      {/* Floating WhatsApp, always visible */}
      <motion.a
        href={defaultEnquiry}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="whatsapp-float fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[2147483000] flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.7)] transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] active:scale-95 xl:right-6 xl:bottom-6 xl:size-14"
      >
        <WhatsAppIcon className="size-6 xl:size-7" />
      </motion.a>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-20px_oklch(0.2_0.015_70/0.4)] backdrop-blur-md xl:hidden">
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
