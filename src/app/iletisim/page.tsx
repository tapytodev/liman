"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import OrganicShape from "@/components/OrganicShape";
import { contactData } from "@/data/contact.data";
import { siteData, whatsappHref } from "@/data/site.data";

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative overflow-hidden">
          <OrganicShape
            variant="blob2"
            className="absolute -top-20 -right-32 w-[440px] text-accent/25 -z-0"
          />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-24 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <span className="text-xs uppercase tracking-[0.18em] text-primary/80">
                {contactData.hero.eyebrow}
              </span>
              <h1 className="mt-5 font-serif text-5xl sm:text-6xl leading-[1.05] tracking-tight">
                {contactData.hero.title}
              </h1>
              <p className="mt-6 text-lg text-foreground/70 leading-relaxed">
                {contactData.hero.subtitle}
              </p>
            </motion.div>

            <div className="mt-16 grid lg:grid-cols-12 gap-10">
              {/* Details */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
                {contactData.details.map((d, i) => (
                  <motion.div
                    key={d.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="rounded-3xl bg-card border border-border/70 p-7"
                  >
                    <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">
                      {d.label}
                    </p>
                    <p className="mt-3 font-serif text-xl leading-snug">
                      {d.value}
                    </p>
                    <p className="mt-2 text-sm text-foreground/60">{d.hint}</p>
                  </motion.div>
                ))}
              </div>

              {/* CTA + hours */}
              <motion.aside
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-5 rounded-3xl bg-primary text-primary-foreground p-8 lg:p-10"
              >
                <h2 className="font-serif text-3xl leading-tight">
                  {contactData.ctaTitle}
                </h2>
                <p className="mt-3 text-primary-foreground/85 leading-relaxed">
                  {contactData.ctaSubtitle}
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary-foreground text-primary px-7 py-3.5 text-sm hover:bg-primary-foreground/90 transition-colors"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d="M16 3a13 13 0 0 0-11 19.7L3 29l6.5-1.7A13 13 0 1 0 16 3z" />
                  </svg>
                  WhatsApp ile yaz
                </a>

                <div className="mt-10 pt-7 border-t border-primary-foreground/20">
                  <p className="text-xs uppercase tracking-[0.18em] text-primary-foreground/70">
                    Çalışma saatleri
                  </p>
                  <ul className="mt-4 space-y-2">
                    {siteData.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span>{h.day}</span>
                        <span className="text-primary-foreground/80">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.aside>
            </div>

            {/* Online note */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-10 rounded-3xl border border-border/70 bg-muted/40 p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-6"
            >
              <div className="shrink-0">
                <OrganicShape
                  variant="leaf"
                  className="w-16 text-accent"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl">{contactData.onlineNote.title}</h3>
                <p className="mt-2 text-foreground/70 leading-relaxed max-w-2xl">
                  {contactData.onlineNote.description}
                </p>
              </div>
            </motion.div>

            {/* Map */}
            <div className="mt-10 rounded-3xl overflow-hidden border border-border/70 aspect-[16/9]">
              <iframe
                src={contactData.mapEmbed}
                className="w-full h-full"
                title="Liman Psikoloji konumu"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
