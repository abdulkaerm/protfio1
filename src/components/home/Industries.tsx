import { motion } from "framer-motion";
import { Factory, Building2, Anchor, Wind, Pickaxe, Cog } from "lucide-react";
import { useI18n } from "@/i18n/i18n";

const ITEMS = [
  { icon: Factory, key: "industries.energy" },
  { icon: Building2, key: "industries.construction" },
  { icon: Anchor, key: "industries.marine" },
  { icon: Wind, key: "industries.renewables" },
  { icon: Pickaxe, key: "industries.mining" },
  { icon: Cog, key: "industries.manufacturing" },
] as const;

export function Industries() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-surface py-24">
      <div className="mx-auto max-w-[1400px] px-6">
        <h2 className="text-center font-display text-4xl font-bold md:text-5xl">
          {t("section.industries.title")}
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded bg-gold" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:bg-gradient-brand group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-sm font-semibold leading-snug">{t(item.key)}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
