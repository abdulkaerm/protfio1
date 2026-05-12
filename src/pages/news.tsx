import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { useI18n } from "@/i18n/i18n";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import { usePageMeta } from "@/hooks/usePageMeta";

const ITEMS = [
  { img: p1, date: "May 2026", title: "SINOSTAR completes record 1,400t tandem lift in Jubail" },
  { img: p2, date: "Apr 2026", title: "New offshore wind contract signed in the North Sea" },
  { img: p3, date: "Mar 2026", title: "Trans-Java cable bridge phase 3 reaches milestone" },
];

export default function NewsPage() {
  const { t } = useI18n();
  usePageMeta(
    "News & Media — SINOSTAR CRANE",
    "Latest projects, milestones, and insights from SINOSTAR teams worldwide.",
  );
  return (
    <Layout>
      <PageHero eyebrow="Newsroom" title={t("page.news.title")} body={t("page.news.body")} />
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-[1300px] gap-6 px-6 md:grid-cols-3">
          {ITEMS.map((n) => (
            <article key={n.title} className="group overflow-hidden rounded-2xl border bg-card shadow-card transition-all hover:shadow-elegant">
              <div className="relative h-56 overflow-hidden">
                <img src={n.img} alt={n.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">{n.date}</div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">{n.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
