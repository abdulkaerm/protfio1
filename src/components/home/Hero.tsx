import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/i18n";
import heroImg from "@/assets/hero-cranes.jpg";

export function Hero() {
  const { t } = useI18n();

  const stats = [
    { value: "1,200+", label: t("hero.stat.projects") },
    { value: "850", label: t("hero.stat.units") },
    { value: "42", label: t("hero.stat.countries") },
    { value: "99.98%", label: t("hero.stat.safety") },
  ];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      {/* Background image with parallax-ish slow zoom */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroImg}
          alt="Heavy cranes at a global construction site"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-radial-gold opacity-50" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Floating particle dots */}
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/70"
          style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-6 pt-32 pb-20">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-gold backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
          {t("hero.eyebrow")}
        </motion.span>

        <h1 className="mt-8 font-display text-5xl font-bold leading-[0.95] sm:text-7xl md:text-[6.5rem]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="block"
          >
            {t("hero.title.1")}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="block text-gradient-gold"
          >
            {t("hero.title.2")}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/contact"
            className="magnetic-btn group inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-gold-foreground shadow-glow"
          >
            {t("cta.quote")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/services"
            className="magnetic-btn inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur hover:bg-white/10"
          >
            <PlayCircle className="h-4 w-4" />
            {t("cta.explore")}
          </Link>
        </motion.div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 gap-3 sm:max-w-3xl md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.4 }}
              className="glass-dark rounded-2xl p-5 hover:ring-gold transition-all"
            >
              <div className="font-display text-3xl font-bold text-gradient-gold">{s.value}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/60">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.4em] text-white/60"
      >
        Scroll
      </motion.div>
    </section>
  );
}
