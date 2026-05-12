import { motion } from "framer-motion";
import { useI18n } from "@/i18n/i18n";
import fleet from "@/assets/fleet-tower.jpg";

export function Solutions() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-background py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border shadow-elegant">
            <img src={fleet} alt="Industrial cranes" loading="lazy" className="h-[520px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-gold/30" />
            <div className="absolute bottom-6 start-6 glass-dark rounded-2xl p-5">
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">Live Ops</div>
              <div className="mt-1 font-display text-2xl font-bold text-white">42 sites · 6 continents</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            {t("section.solutions.eyebrow")}
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
            {t("section.solutions.title")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t("section.solutions.body")}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              ["24/7", "Operations Desk"],
              ["6", "Continents Active"],
              ["ISO", "9001 · 45001"],
              ["12M+", "Safe Man‑hours"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border bg-card p-5 shadow-card">
                <div className="font-display text-3xl font-bold text-gradient-brand">{v}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
