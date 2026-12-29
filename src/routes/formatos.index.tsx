import { createFileRoute, Link, getRouteApi, useNavigate } from "@tanstack/react-router";
import { Search, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/dwnld/language";
import { formats, pageHead } from "@/lib/formats";
const root = getRouteApi("__root__");
export const Route = createFileRoute("/formatos/")({
  head: () =>
    pageHead(
      "Qualquer arquivo",
      "Conheça os formatos do inspector local DWNLD: Markdown, ZIP, PDF, JSON, planilhas, áudio, vídeo e binários.",
    ),
  component: Formats,
});
function Formats() {
  const { en, t } = useLanguage();
  const { q } = root.useSearch();
  const navigate = useNavigate();
  const matches = formats.filter((f) =>
    `${f.ext} ${f.name}`.toLowerCase().includes((q ?? "").toLowerCase()),
  );
  return (
    <main className="content-page">
      <div className="page-heading">
        <span className="eyebrow mono">FILE FORMATS / 01</span>
        <h1>
          {t("Qualquer arquivo.", "Any file.")}
          <br />
          <span className="muted">{t("A mesma intenção.", "The same intent.")}</span>
        </h1>
        <p>
          {t(
            "Reconhecer é útil. Baixar é essencial.",
            "Recognition is helpful. Downloading is essential.",
          )}
        </p>
      </div>
      <div className="format-search">
        <Search size={20} />
        <input
          aria-label={t("Buscar formato", "Search formats")}
          placeholder={t("Buscar extensão ou formato…", "Search extension or format…")}
          value={q ?? ""}
          onChange={(e) => {
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, q: e.target.value }),
              replace: true,
            });
          }}
        />
        <span className="mono">
          {matches.length} {t("FORMATOS", "FORMATS")}
        </span>
      </div>
      <div className="formats-grid">
        {matches.map((f) => (
          <Link
            key={f.ext}
            to="/formatos/$ext"
            params={{ ext: f.ext }}
            search={{ lang: en ? "en" : "pt" }}
            className="format-card"
          >
            <div className="format-card-top mono">
              <span>{f.kind}</span>
              <ArrowUpRight size={20} />
            </div>
            <h2>.{f.ext === "unknown" ? "???" : f.ext}</h2>
            <h3>{f.name}</h3>
            <p>{en ? f.english : f.description}</p>
            <span className="mono format-signature">{f.signature}</span>
          </Link>
        ))}
      </div>
      {!matches.length && (
        <p className="preview-empty">
          {t(
            "Nenhum formato encontrado. Arquivos desconhecidos ainda podem ser baixados.",
            "No formats found. Unknown files can still be downloaded.",
          )}
        </p>
      )}
    </main>
  );
}
