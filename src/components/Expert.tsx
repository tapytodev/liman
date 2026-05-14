"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { expertData } from "@/data/expert.data";

export default function Expert() {
  return (
    <section className="py-24 lg:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <Image
                src={expertData.image}
                alt={expertData.imageAlt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 lg:pt-10"
          >
            <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
              {expertData.eyebrow}
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight tracking-tight">
              {expertData.name}
            </h2>
            <p className="mt-2 text-base text-foreground/60 italic">
              {expertData.role}
            </p>

            {expertData.bio.map((p, i) => (
              <p
                key={i}
                className="mt-5 text-base text-foreground/70 leading-relaxed max-w-2xl"
              >
                {p}
              </p>
            ))}

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">
                Uzmanlık alanları
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {expertData.specialties.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full bg-card border border-border px-4 py-1.5 text-sm text-foreground/75"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
