import { Layout } from "@/components/site/Layout";
import { Hero } from "@/components/home/Hero";
import { Solutions } from "@/components/home/Solutions";
import { Services } from "@/components/home/Services";
import { Fleet } from "@/components/home/Fleet";
import { Projects } from "@/components/home/Projects";
import { Stats } from "@/components/home/Stats";
import { Industries } from "@/components/home/Industries";
import { Testimonials } from "@/components/home/Testimonials";
import { Partners } from "@/components/home/Partners";
import { CtaBanner } from "@/components/home/CtaBanner";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function HomePage() {
  usePageMeta(
    "SINOSTAR CRANE — Engineering the Vertical Future",
    "Global heavy lifting and crane operations. 1,200+ projects delivered across 42 countries with a 99.98% safety record.",
  );
  return (
    <Layout>
      <Hero />
      <Solutions />
      <Services />
      <Fleet />
      <Projects />
      <Stats />
      <Industries />
      <Testimonials />
      <Partners />
      <CtaBanner />
    </Layout>
  );
}
