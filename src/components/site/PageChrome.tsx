import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";
import { WelcomeSplash } from "./WelcomeSplash";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <WelcomeSplash />
      <Navbar />
      <main className="pb-[calc(5rem+env(safe-area-inset-bottom))] xl:pb-0">{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/50 to-charcoal/85" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-40 pb-20 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl text-4xl leading-[1.06] text-ivory sm:text-6xl"
        >
          {title}
        </motion.h1>
        {intro ? (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85"
          >
            {intro}
          </motion.p>
        ) : null}
        {children ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
