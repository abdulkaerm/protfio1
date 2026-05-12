import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { Projects } from "@/components/home/Projects";
import { useI18n } from "@/i18n/i18n";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function ProjectsPage() {
  const { t } = useI18n();
  usePageMeta(
    "Projects — SINOSTAR CRANE",
    "Selected mega-projects delivered across energy, marine, infrastructure and renewables.",
  );
  return (
    <Layout>
      <PageHero eyebrow={t("section.projects.eyebrow")} title={t("section.projects.title")} />
      <Projects />
    </Layout>
  );
}
