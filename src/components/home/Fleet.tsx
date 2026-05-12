import { motion } from "framer-motion";
import { useI18n } from "@/i18n/i18n";
import crawler from "@/assets/fleet-crawler.jpg";
import mobile from "@/assets/fleet-mobile.jpg";
import tower from "@/assets/fleet-tower.jpg";

const FLEET = [
  { img: crawler, name: "Crawler Cranes", spec: "Up to 1,250 t · Lattice Boom" },
  { img: mobile, name: "All‑Terrain Cranes", spec: "Up to 700 t · Telescopic" },
  { img: tower, name: "Tower Cranes", spec: "Up to 400 t · Luffing Jib" },
  { img: crawler, name: "Heavy Transporters", spec: "Multi‑axle SPMT" },
];

export function Fleet() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-white">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
            {t("section.fleet.eyebrow")}
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            {t("section.fleet.title")}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLEET.map((f, i) => (
            <motion.div
              key={f.name + i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="group relative h-[420px] overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={f.img}
                alt={f.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                  Class {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold">{f.name}</h3>
                <p className="mt-1 text-xs text-white/70">{f.spec}</p>
                <div className="mt-4 h-px w-12 bg-gold transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
