import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Shield, Award, BookCheck, HeartPulse } from "lucide-react";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function SafetyPage() {
  const { t } = useI18n();
  usePageMeta(
    "Safety & Quality — SINOSTAR CRANE",
    "ISO 9001, ISO 45001 and OHSAS certified — 99.98% incident-free across 12M+ man-hours.",
  );
  const items = [
    { icon: Shield, title: "Zero Harm", body: "A rigorous safety culture embedded at every operational layer." },
    { icon: Award, title: "ISO 9001 / 45001", body: "Internationally certified quality and OH&S management systems." },
    { icon: BookCheck, title: "Lift Plans", body: "Engineered, peer-reviewed lift plans for every critical operation." },
    { icon: HeartPulse, title: "Wellbeing", body: "24/7 medical, fatigue management and operator welfare programs." },
  ];
  return (
    <Layout>
      <PageHero eyebrow="HSE" title={t("page.safety.title")} body={t("page.safety.body")} />
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div key={it.title} className="rounded-2xl border bg-card p-7 shadow-card">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-glow">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
