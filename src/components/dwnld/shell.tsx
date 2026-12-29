import { Link, useHydrated } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./language";
export function Header({ setLanguage }: { setLanguage: (en: boolean) => void }) {
  const { en, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const links = [
    ["/sandbox", "Sandbox", "Sandbox"],
    ["/formatos", "Formatos", "Formats"],
    ["/arquitetura", "Arquitetura", "Architecture"],
    ["/changelog", "Changelog", "Changelog"],
  ] as const;
  return (
    <header className="site-header">
      <Link
        to="/"
        search={{ lang: en ? "en" : "pt" }}
        className="wordmark"
        aria-label="DWNLD início"
      >
        DWNLD<span className="wordmark-dot">.</span>
      </Link>
      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label={t("Navegação principal", "Main navigation")}
      >
        {links.map(([to, pt, eng]) => (
          <Link
            key={to}
            to={to}
            search={{ lang: en ? "en" : "pt" }}
            activeProps={{ className: "nav-active" }}
            onClick={() => setOpen(false)}
          >
            {t(pt, eng)}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <div className="language-switch" aria-label="Idioma">
          <button
            data-testid="hydrated-language"
            disabled={!hydrated}
            aria-pressed={!en}
            onClick={() => setLanguage(false)}
          >
            PT
          </button>
          <span>/</span>
          <button aria-pressed={en} onClick={() => setLanguage(true)}>
            EN
          </button>
        </div>
        <Link
          to="/sandbox"
          search={{ lang: en ? "en" : "pt" }}
          className="button button-green button-small"
        >
          <ArrowDown size={15} />
          {t("Meus arquivos", "My files")}
        </Link>
        <button
          className="menu-button"
          aria-label={t("Alternar menu", "Toggle menu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  const { en, t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <span className="mono eyebrow">DOWNLOAD FIRST. EVERYTHING ELSE SECOND.</span>
          <p>{t("Seu arquivo. Suas regras.", "Your file. Your rules.")}</p>
        </div>
        <div className="footer-links">
          <Link to="/sandbox" search={{ lang: en ? "en" : "pt" }}>
            Sandbox <ArrowUpRight size={14} />
          </Link>
          <Link to="/arquitetura" search={{ lang: en ? "en" : "pt" }}>
            {t("Arquitetura", "Architecture")} <ArrowUpRight size={14} />
          </Link>
          <Link to="/privacidade" search={{ lang: en ? "en" : "pt" }}>
            {t("Privacidade", "Privacy")} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        DWNLD<span>.</span>
      </div>
      <div className="footer-bottom mono">
        <span>
          {t("FEITO PARA RESOLVER. NÃO PARA DISTRAIR.", "BUILT TO SOLVE. NOT TO DISTRACT.")}
        </span>
        <span>WEB / 02</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          {t("VOLTAR AO TOPO", "BACK TO TOP")} ↑
        </button>
      </div>
    </footer>
  );
}
