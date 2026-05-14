"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Expert from "@/components/Expert";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import OrganicShape from "@/components/OrganicShape";
import { aboutData } from "@/data/about.data";

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <OrganicShape
            variant="blob1"
            className="absolute -top-24 -left-32 w-[420px] text-secondary/30 -z-0"
          />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-24 pb-12">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-7"
              >
                <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
                  {aboutData.hero.eyebrow}
                </span>
                <h1 className="mt-5 font-serif text-5xl sm:text-6xl leading-[1.05] tracking-tight">
                  {aboutData.hero.title}
                </h1>
                <p className="mt-6 text-lg text-foreground/70 max-w-xl leading-relaxed">
                  {aboutData.hero.subtitle}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
                  <Image
                    src={aboutData.hero.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
                {aboutData.philosophy.eyebrow}
              </span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight tracking-tight">
                {aboutData.philosophy.title}
              </h2>
              {aboutData.philosophy.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mt-6 text-lg text-foreground/75 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Expert */}
        <Expert />

        {/* Ethics */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
                {aboutData.ethics.eyebrow}
              </span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight tracking-tight">
                {aboutData.ethics.title}
              </h2>
            </div>
            <div className="mt-12 grid sm:grid-cols-2 gap-5">
              {aboutData.ethics.items.map((it, i) => (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="rounded-3xl bg-card border border-border/70 p-7"
                >
                  <h3 className="font-serif text-xl">{it.title}</h3>
                  <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                    {it.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
