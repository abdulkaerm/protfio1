import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Industries } from "@/components/home/Industries";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function IndustriesPage() {
  const { t } = useI18n();
  usePageMeta(
    "Industries — SINOSTAR CRANE",
    "Energy, construction, marine, renewables, mining and manufacturing — engineered lifting for every sector.",
  );
  return (
    <Layout>
      <PageHero title={t("section.industries.title")} />
      <Industries />
    </Layout>
  );
}
