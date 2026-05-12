import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { useI18n, type Lang } from "@/i18n/i18n";
import logo from "@/assets/sinostar-logo.jpg";

const NAV = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/services", key: "nav.services" },
  { to: "/fleet", key: "nav.fleet" },
  { to: "/projects", key: "nav.projects" },
  { to: "/industries", key: "nav.industries" },
  { to: "/safety", key: "nav.safety" },
  { to: "/careers", key: "nav.careers" },
  { to: "/news", key: "nav.news" },
  { to: "/contact", key: "nav.contact" },
] as const;

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ar", label: "العربية" },
  { code: "zh", label: "中文" },
];

export function Header() {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all duration-500 ${
            scrolled
              ? "glass-dark border-white/10 shadow-elegant"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-white p-1 shadow-card transition-transform group-hover:scale-105">
              <img src={logo} alt="SINOSTAR CRANE" className="h-full w-full object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-white">
                SINOSTAR
              </span>
              <span className="text-[10px] font-semibold tracking-[0.32em] text-gold">
                CRANE
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    active ? "text-gold" : "text-white/80 hover:text-white"
                  }`}
                >
                  {t(item.key)}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                aria-label="Language"
              >
                <Globe className="h-4 w-4" />
                {LANGS.find((l) => l.code === lang)?.label}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute end-0 mt-2 w-36 overflow-hidden rounded-xl glass-dark shadow-elegant"
                    onMouseLeave={() => setLangOpen(false)}
                  >
                    {LANGS.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setLangOpen(false);
                        }}
                        className={`block w-full px-4 py-2.5 text-start text-sm transition-colors ${
                          lang === l.code
                            ? "bg-gold/15 text-gold"
                            : "text-white/85 hover:bg-white/5"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className="hidden sm:inline-flex magnetic-btn rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold-foreground"
            >
              {t("cta.quote")}
            </Link>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="xl:hidden mt-2 rounded-2xl glass-dark border-white/10 p-3"
            >
              <div className="grid grid-cols-2 gap-1">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/90 hover:bg-white/5"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
