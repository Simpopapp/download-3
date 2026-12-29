import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pageHead } from "@/lib/formats";
import { useLanguage } from "@/components/dwnld/language";
export const Route = createFileRoute("/changelog")({
  head: () =>
    pageHead(
      "Changelog",
      "Escopo da primeira ferramenta web DWNLD: sandbox local, downloads originais e previews seguros. Não é uma release Android.",
    ),
  component: Changelog,
});
function Changelog() {
  const { en, t } = useLanguage();
  return (
    <main className="content-page">
      <div className="page-heading">
        <span className="mono eyebrow">CHANGELOG / 01</span>
        <h1>
          {t("Menos ruído.", "Less noise.")}
          <br />
          <span className="muted">{t("Mais progresso.", "More progress.")}</span>
        </h1>
      </div>
      <div className="changelog-entry">
        <span className="mono">WEB / 02</span>
        <div>
          <h2>{t("Primeira experiência web", "First web experience")}</h2>
          <p>
            {t(
              "Ferramenta para baixar e inspecionar seus arquivos reais. Não corresponde a uma versão do aplicativo Android.",
              "A tool to download and inspect your real files. Not an Android app release.",
            )}
          </p>
          <ul>
            {[
              t(
                "Download da cópia original sem upload.",
                "Original-copy downloads without uploads.",
              ),
              t(
                "Inspector local com código, preview e SHA-256.",
                "Local inspector with code, preview and SHA-256.",
              ),
              t(
                "Markdown, JSON, CSV, XLSX, ZIP, PDF, imagens e mídia.",
                "Markdown, JSON, CSV, XLSX, ZIP, PDF, images and media.",
              ),
              t(
                "Documentação de formatos e limites de segurança.",
                "Format documentation and security limits.",
              ),
              t("Experiência em português e inglês.", "Portuguese and English experience."),
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Link to="/sandbox" search={{ lang: en ? "en" : "pt" }} className="text-link">
            {t("Experimentar agora", "Try it now")}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
