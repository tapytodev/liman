"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroData } from "@/data/hero.data";
import { whatsappHref } from "@/data/site.data";
import OrganicShape from "./OrganicShape";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <OrganicShape
        variant="blob1"
        className="absolute -top-32 -right-32 w-[480px] text-secondary/40 -z-0"
      />
      <OrganicShape
        variant="blob2"
        className="absolute top-40 -left-40 w-[420px] text-accent/30 -z-0"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-12 lg:pt-24 pb-20 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary/80">
              <span className="h-px w-8 bg-primary/50" />
              {heroData.eyebrow}
            </span>

            <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
              {heroData.title}{" "}
              <em className="italic text-primary font-light">
                {heroData.titleAccent}
              </em>
            </h1>

            <p className="mt-7 text-lg text-foreground/70 max-w-xl leading-relaxed">
              {heroData.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm hover:bg-primary/90 transition-colors"
              >
                <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M16 3a13 13 0 0 0-11 19.7L3 29l6.5-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6z" />
                </svg>
                {heroData.primaryCta}
              </a>
              <a
                href="#yaklasim"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm hover:bg-muted transition-colors"
              >
                {heroData.secondaryCta} →
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {heroData.badges.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center rounded-full bg-card border border-border/70 px-3.5 py-1.5 text-xs text-foreground/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <Image
                src={heroData.image}
                alt={heroData.imageAlt}
                fill
                className="object-cover"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <OrganicShape
              variant="leaf"
              className="absolute -bottom-8 -left-8 w-28 text-accent/70"
            />
            <div className="absolute -top-5 -right-5 bg-card border border-border rounded-2xl px-5 py-4 max-w-[200px]">
              <p className="font-serif text-base italic leading-snug">
                “Bir limana sığınmak, kaybolmak değildir.”
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
