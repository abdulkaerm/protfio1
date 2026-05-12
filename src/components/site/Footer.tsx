import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Linkedin, Facebook, Youtube } from "lucide-react";
import { useI18n } from "@/i18n/i18n";
import logo from "@/assets/sinostar-logo.jpg";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative overflow-hidden bg-ink text-white/80">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-white p-1.5">
                <img src={logo} alt="SINOSTAR" className="h-full w-full object-contain" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-base font-bold tracking-[0.2em] text-white">SINOSTAR</div>
                <div className="text-[11px] font-semibold tracking-[0.36em] text-gold">CRANE</div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-white/60">{t("footer.about")}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {t("footer.links")}
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm">
              {["nav.about","nav.services","nav.fleet","nav.projects","nav.industries","nav.careers"].map((k, i) => {
                const paths = ["/about","/services","/fleet","/projects","/industries","/careers"];
                return (
                  <li key={k}>
                    <Link to={paths[i]} className="text-white/70 hover:text-gold transition-colors">
                      {t(k)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {t("footer.contact")}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 text-gold" /> Shanghai · Riyadh · Dubai</li>
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-gold" /> +86 21 0000 0000</li>
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-gold" /> contact@sinostarcrane.com</li>
            </ul>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {t("footer.newsletter")}
            </h4>
            <form className="mt-5 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@company.com"
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
              />
              <button className="magnetic-btn rounded-lg bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-foreground">
                {t("footer.subscribe")}
              </button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2">
              {["ISO 9001", "ISO 45001", "OHSAS 18001", "LEEA"].map((c) => (
                <span key={c} className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold tracking-wider text-white/60">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} SINOSTAR CRANE — {t("footer.rights")}</p>
          <p className="font-mono tracking-wider">ENGINEERED FOR THE VERTICAL FUTURE</p>
        </div>
      </div>
    </footer>
  );
}
