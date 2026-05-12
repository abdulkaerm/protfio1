import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Services } from "@/components/home/Services";
import { CtaBanner } from "@/components/home/CtaBanner";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function ServicesPage() {
  const { t } = useI18n();
  usePageMeta(
    "Services — SINOSTAR CRANE",
    "End-to-end crane rental, heavy equipment operation, industrial lifting, logistics, project management and maintenance.",
  );
  return (
    <Layout>
      <PageHero eyebrow={t("section.services.eyebrow")} title={t("section.services.title")} body={t("section.solutions.body")} />
      <Services />
      <CtaBanner />
    </Layout>
  );
}
