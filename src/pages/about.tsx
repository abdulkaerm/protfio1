import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Stats } from "@/components/home/Stats";
import { Partners } from "@/components/home/Partners";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function AboutPage() {
  const { t } = useI18n();
  usePageMeta(
    "About — SINOSTAR CRANE",
    "Built on decades of engineering heritage, SINOSTAR CRANE unites Chinese precision with global operational excellence.",
  );
  return (
    <Layout>
      <PageHero eyebrow="About" title={t("page.about.title")} body={t("page.about.body")} />
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 md:grid-cols-3">
          {[
            ["Our Mission", "To deliver world-class heavy lifting solutions that move industries forward — safely, on time, on spec."],
            ["Our Vision", "To be the most trusted heavy lifting partner across emerging and developed markets."],
            ["Our Values", "Engineering excellence. Uncompromising safety. Operational discipline. Long-term partnership."],
          ].map(([h, b]) => (
            <div key={h} className="rounded-2xl border bg-card p-8 shadow-card">
              <h3 className="font-display text-2xl font-bold text-gradient-brand">{h}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <Stats />
      <Partners />
    </Layout>
  );
}
