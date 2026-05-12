import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Fleet } from "@/components/home/Fleet";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function FleetPage() {
  const { t } = useI18n();
  usePageMeta(
    "Equipment Fleet — SINOSTAR CRANE",
    "Crawler, all-terrain, mobile and tower cranes up to 1,250 tonnes plus heavy transporters.",
  );
  return (
    <Layout>
      <PageHero eyebrow={t("section.fleet.eyebrow")} title={t("section.fleet.title")} />
      <Fleet />
    </Layout>
  );
}
