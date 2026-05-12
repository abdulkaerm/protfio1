import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/i18n";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { t } = useI18n();
  const items = [
    { to: 1200, suffix: "+", label: t("hero.stat.projects") },
    { to: 850, suffix: "", label: t("hero.stat.units") },
    { to: 42, suffix: "", label: t("hero.stat.countries") },
    { to: 99, suffix: ".98%", label: t("hero.stat.safety") },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-brand py-24 text-white">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-40 left-1/2 h-96 w-[200%] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {items.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl font-bold text-gradient-gold md:text-6xl">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-white/80">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
