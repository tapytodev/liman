import Link from "next/link";
import { footerData } from "@/data/footer.data";
import { siteData } from "@/data/site.data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <h3 className="font-serif text-2xl">{footerData.brand}</h3>
            <p className="mt-2 font-serif italic text-foreground/60">
              {footerData.tagline}
            </p>
            <p className="mt-5 text-sm text-foreground/65 max-w-sm leading-relaxed">
              {footerData.description}
            </p>
          </div>
          {footerData.columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.18em] text-foreground/50">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-foreground/75 hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
          <p className="text-xs text-foreground/55">
            © {new Date().getFullYear()} {siteData.brand}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-foreground/50">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground/80"
            >
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
