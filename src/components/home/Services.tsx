import { motion } from "framer-motion";
import { Construction as Crane, Wrench, Truck, ClipboardCheck, HardHat, Settings } from "lucide-react";
import { useI18n } from "@/i18n/i18n";

const SERVICES = [
  { icon: Crane, title: "service.rental.title", desc: "service.rental.desc" },
  { icon: HardHat, title: "service.operation.title", desc: "service.operation.desc" },
  { icon: Wrench, title: "service.lifting.title", desc: "service.lifting.desc" },
  { icon: Truck, title: "service.logistics.title", desc: "service.logistics.desc" },
  { icon: ClipboardCheck, title: "service.pm.title", desc: "service.pm.desc" },
  { icon: Settings, title: "service.maintenance.title", desc: "service.maintenance.desc" },
] as const;

export function Services() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-background py-28">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              {t("section.services.eyebrow")}
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
              {t("section.services.title")}
            </h2>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent md:mx-8" />
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border bg-card p-7 shadow-card transition-all hover:shadow-elegant"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-brand opacity-0 blur-2xl transition-opacity group-hover:opacity-30" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{t(s.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.desc)}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    {t("cta.learn")} →
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
