import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { useI18n } from "@/i18n/i18n";
import { MapPin, Phone, Mail } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function ContactPage() {
  const { t } = useI18n();
  usePageMeta(
    "Contact — SINOSTAR CRANE",
    "Talk to SINOSTAR's engineering desk. We respond within 24 hours.",
  );
  return (
    <Layout>
      <PageHero eyebrow="Contact" title={t("page.contact.title")} body={t("page.contact.body")} />
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-2">
          <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border bg-card p-8 shadow-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("form.name")} />
              <Field label={t("form.email")} type="email" />
            </div>
            <div className="mt-4">
              <Field label={t("form.company")} />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {t("form.message")}
              </label>
              <textarea
                rows={5}
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <button className="magnetic-btn mt-6 w-full rounded-lg bg-gradient-brand px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-glow">
              {t("form.send")}
            </button>
          </form>

          <div className="space-y-4">
            {[
              { icon: MapPin, label: "HQ", value: "Shanghai · Riyadh · Dubai" },
              { icon: Phone, label: "Call", value: "+86 21 0000 0000" },
              { icon: Mail, label: "Email", value: "contact@sinostarcrane.com" },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">{c.label}</div>
                    <div className="mt-1 font-display text-lg font-bold">{c.value}</div>
                  </div>
                </div>
              );
            })}
            <div className="overflow-hidden rounded-2xl border shadow-card">
              <iframe
                title="map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=121.45%2C31.20%2C121.55%2C31.27&layer=mapnik"
                className="h-72 w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        className="mt-2 w-full rounded-lg border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
      />
    </div>
  );
}
