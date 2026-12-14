import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { HOTEL, defaultEnquiry, telLink } from "@/lib/hotel";
import { navLinks } from "./nav-links";
import { WhatsAppIcon, PhoneIcon } from "./brand-icons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled && !open
          ? "bg-charcoal/80 shadow-[0_18px_50px_-30px_black] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold"
      />
      <div
        className={cn(
          "relative z-50 mx-3 mt-3 flex max-w-7xl items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-all duration-500 xl:mx-auto xl:mt-0 xl:rounded-none xl:border-0 xl:px-6 xl:py-4 2xl:px-10",
          scrolled || open
            ? "border-gold/20 bg-charcoal/90 shadow-[0_16px_40px_-28px_black]"
            : "border-ivory/20 bg-charcoal/45",
        )}
      >
        <Link to="/" className="group flex min-w-0 items-center gap-2.5 leading-none">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-charcoal/80 p-1 shadow-[0_0_0_3px_oklch(0.8_0.1_85/0.08)] transition-transform duration-300 group-hover:scale-105 sm:size-11 xl:size-12">
            <img
              src="/favicon.png"
              alt={HOTEL.name}
              className="size-full rounded-full object-cover"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-[family-name:var(--font-display)] text-[0.88rem] font-semibold tracking-[0.16em] text-ivory sm:text-base xl:text-lg">
              SHARMA HOTEL
            </span>
            <span className="mt-1 block text-[0.52rem] font-medium tracking-[0.42em] text-gold sm:text-[0.58rem]">
              CHAIL INN
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={cn(
                "whitespace-nowrap text-[0.62rem] uppercase tracking-[0.12em] transition-colors hover:text-gold 2xl:text-[0.68rem] 2xl:tracking-[0.18em]",
                pathname === l.href ? "text-gold" : "text-ivory/80",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block">
          <a
            href="/contact#booking"
            className="group relative inline-flex items-center overflow-hidden rounded-full bg-gold px-6 py-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_oklch(0.77_0.1_78/0.6)]"
          >
            <span className="gold-frame absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
            <span className="relative">Book Your Stay</span>
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="relative z-[70] flex size-10 shrink-0 items-center justify-center rounded-xl border border-ivory/15 bg-ivory/5 text-ivory transition-colors hover:border-gold/50 hover:bg-gold hover:text-charcoal xl:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 h-dvh w-screen max-w-none overflow-y-auto overscroll-contain bg-charcoal px-0 pt-24 pb-32 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:hidden"
          >
            <div className="mx-6 mb-5 h-px bg-gradient-to-r from-gold/70 via-gold/20 to-transparent" />
            <nav className="flex flex-col gap-0 px-6">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={l.href}
                    className={cn(
                      "block border-b border-ivory/10 py-3 font-[family-name:var(--font-display)] text-2xl leading-tight transition-colors hover:pl-2 hover:text-gold",
                      pathname === l.href ? "text-gold" : "text-ivory",
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3 px-7">
              <a
                href="/contact#booking"
                className="rounded-full bg-gold py-4 text-center text-[0.7rem] uppercase tracking-[0.24em] text-charcoal transition-colors hover:bg-gold-soft"
              >
                Book Your Stay
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={defaultEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-ivory/40 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
                <a
                  href={telLink}
                  className="flex items-center justify-center gap-2 border border-ivory/40 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <PhoneIcon className="size-4" /> Call
                </a>
              </div>
              <p className="pt-2 text-center text-xs tracking-widest text-ivory/50">
                {HOTEL.phoneDisplay}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
