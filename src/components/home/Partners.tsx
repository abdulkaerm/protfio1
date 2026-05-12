import { useI18n } from "@/i18n/i18n";

const PARTNERS = ["LIEBHERR", "XCMG", "SANY", "TADANO", "MANITOWOC", "GROVE", "KOBELCO", "DEMAG"];

export function Partners() {
  const { t } = useI18n();
  return (
    <section className="border-y bg-background py-16">
      <div className="mx-auto max-w-[1400px] px-6">
        <h3 className="text-center text-xs font-bold uppercase tracking-[0.4em] text-muted-foreground">
          {t("section.partners.title")}
        </h3>
        <div className="mt-10 overflow-hidden">
          <div className="marquee flex w-max gap-16">
            {[...PARTNERS, ...PARTNERS].map((p, i) => (
              <div
                key={i}
                className="font-display text-2xl font-bold tracking-[0.2em] text-muted-foreground/60 transition-colors hover:text-primary"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
