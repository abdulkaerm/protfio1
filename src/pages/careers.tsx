import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { useI18n } from "@/i18n/i18n";
import { MapPin } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";

const ROLES = [
  { title: "Senior Lift Engineer", loc: "Riyadh, KSA" },
  { title: "Crawler Crane Operator (1,000t+)", loc: "Jakarta, ID" },
  { title: "HSE Manager — Offshore", loc: "Aberdeen, UK" },
  { title: "Heavy Haul Logistics Lead", loc: "Shanghai, CN" },
  { title: "Project Director — Energy", loc: "Dubai, UAE" },
];

export default function CareersPage() {
  const { t } = useI18n();
  usePageMeta(
    "Careers — SINOSTAR CRANE",
    "Join engineers, operators and project leaders building the world's most ambitious infrastructure.",
  );
  return (
    <Layout>
      <PageHero eyebrow="Join Us" title={t("page.careers.title")} body={t("page.careers.body")} />
      <section className="bg-background py-24">
        <div className="mx-auto max-w-[1000px] space-y-3 px-6">
          {ROLES.map((r) => (
            <div key={r.title} className="group flex flex-col items-start justify-between gap-3 rounded-2xl border bg-card p-6 shadow-card transition-all hover:border-primary/40 hover:shadow-elegant md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-xl font-bold">{r.title}</h3>
                <div className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" /> {r.loc}
                </div>
              </div>
              <button className="magnetic-btn rounded-lg bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                Apply
              </button>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
