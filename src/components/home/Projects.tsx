import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useI18n } from "@/i18n/i18n";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

const PROJECTS = [
  { img: p1, year: "2025", location: "Jubail, KSA", title: "Aramco Refinery Expansion", scope: "12,000 t total lifts · 18 months" },
  { img: p2, year: "2024", location: "North Sea", title: "Offshore Wind Field Phase II", scope: "84 turbine installations" },
  { img: p3, year: "2024", location: "Jakarta, ID", title: "Trans‑Java Cable Bridge", scope: "Tandem lift · 1,800 t span" },
];

export function Projects() {
  const { t } = useI18n();
  return (
    <section className="relative bg-background py-28">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            {t("section.projects.eyebrow")}
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            {t("section.projects.title")}
          </h2>
        </div>

        <div className="mt-14 space-y-6">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className={`group grid items-center gap-6 overflow-hidden rounded-3xl border bg-card p-3 shadow-card md:grid-cols-[1.2fr_1fr] ${
                i % 2 ? "md:grid-cols-[1fr_1.2fr]" : ""
              }`}
            >
              <div className={`relative h-[320px] overflow-hidden rounded-2xl ${i % 2 ? "md:order-2" : ""}`}>
                <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
                  {p.year}
                </div>
              </div>
              <div className="p-6 md:p-10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  {p.location}
                </div>
                <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">{p.title}</h3>
                <p className="mt-3 text-base text-muted-foreground">{p.scope}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-gold transition-colors">
                  Case Study →
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
