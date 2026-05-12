import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useI18n } from "@/i18n/i18n";

const ITEMS = [
  {
    quote: "SINOSTAR delivered a 1,200 t tandem lift inside our refinery shutdown window. Zero incidents, ahead of schedule.",
    name: "Khalid Al‑Mansour",
    role: "Project Director, Energy Sector",
  },
  {
    quote: "Their engineering rigor and operator quality are on par with the very best European contractors we've worked with.",
    name: "Lin Wei",
    role: "Head of Construction, Belt & Road JV",
  },
  {
    quote: "From mobilization to completion, the team treated safety as the only acceptable outcome. Outstanding partner.",
    name: "Maria Esposito",
    role: "Renewables PMO Lead",
  },
];

export function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="bg-background py-28">
      <div className="mx-auto max-w-[1400px] px-6">
        <h2 className="text-center font-display text-4xl font-bold md:text-5xl">
          {t("section.testimonials.title")}
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {ITEMS.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border bg-card p-8 shadow-card"
            >
              <Quote className="h-8 w-8 text-gold" />
              <p className="mt-4 text-base leading-relaxed text-foreground/80">"{q.quote}"</p>
              <div className="mt-6 border-t pt-4">
                <div className="font-semibold">{q.name}</div>
                <div className="text-xs text-muted-foreground">{q.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
