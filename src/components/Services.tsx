"use client";

import { motion } from "framer-motion";
import { servicesData } from "@/data/services.data";

export default function Services() {
  return (
    <section id="hizmetler" className="relative py-24 lg:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
            {servicesData.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight tracking-tight">
            {servicesData.title}
          </h2>
          <p className="mt-5 text-base text-foreground/70 leading-relaxed">
            {servicesData.description}
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesData.items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
              className="group relative rounded-3xl bg-card border border-border/70 p-7 hover:bg-background transition-colors duration-500"
            >
              <span className="inline-flex items-center rounded-full bg-secondary/40 text-secondary-foreground px-3 py-1 text-[11px] uppercase tracking-wider">
                {item.tag}
              </span>
              <h3 className="mt-5 font-serif text-2xl leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/65 leading-relaxed">
                {item.description}
              </p>
              <span className="absolute bottom-7 right-7 text-primary/0 group-hover:text-primary transition-colors text-xl">
                →
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
