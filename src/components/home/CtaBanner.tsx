import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/i18n";

export function CtaBanner() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-white">
      <div className="absolute inset-0 bg-gradient-mesh opacity-80" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -bottom-40 left-1/2 h-96 w-[120%] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-6 text-center">
        <h2 className="font-display text-5xl font-bold leading-tight md:text-7xl">
          <span className="text-shimmer">{t("cta.banner.title")}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">{t("cta.banner.body")}</p>
        <Link
          to="/contact"
          className="magnetic-btn mt-10 inline-flex items-center gap-2 rounded-xl bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wider text-gold-foreground shadow-glow"
        >
          {t("cta.quote")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  );
}
