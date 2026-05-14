"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { approachData } from "@/data/approach.data";
import OrganicShape from "./OrganicShape";

export default function Approach() {
  return (
    <section id="yaklasim" className="relative py-24 lg:py-32 overflow-hidden">
      <OrganicShape
        variant="blob2"
        className="absolute top-10 right-0 w-[380px] text-secondary/25 -z-0"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <Image
                src={approachData.image}
                alt={approachData.imageAlt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
              {approachData.eyebrow}
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight tracking-tight">
              {approachData.title}
            </h2>
            {approachData.paragraphs.map((p, i) => (
              <p
                key={i}
                className="mt-5 text-base text-foreground/70 leading-relaxed max-w-xl"
              >
                {p}
              </p>
            ))}

            <div className="mt-10 grid sm:grid-cols-3 gap-5">
              {approachData.pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border-l-2 border-primary/40 pl-4 py-1"
                >
                  <h4 className="font-serif text-lg">{p.title}</h4>
                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
