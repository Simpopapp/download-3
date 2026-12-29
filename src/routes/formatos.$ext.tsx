import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { formats, pageHead } from "@/lib/formats";
import { useLanguage } from "@/components/dwnld/language";
export const Route = createFileRoute("/formatos/$ext")({
  loader: ({ params }) => {
    const format = formats.find((f) => f.ext === params.ext);
    if (!format) throw notFound();
    return format;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? `Arquivos .${loaderData.ext}` : "Formato não encontrado",
      loaderData?.description ?? "Conheça os formatos de arquivo no DWNLD.",
    ),
  errorComponent: () => (
    <main className="content-page">
      <h1>Formato indisponível</h1>
      <Link to="/formatos">Ver formatos</Link>
    </main>
  ),
  notFoundComponent: () => (
    <main className="content-page">
      <h1>Formato não encontrado</h1>
      <Link to="/formatos">Ver formatos</Link>
    </main>
  ),
  component: Format,
});
function Format() {
  const f = Route.useLoaderData();
  const { en, t } = useLanguage();
  return (
    <main className="content-page format-detail">
      <Link to="/formatos" search={{ lang: en ? "en" : "pt" }} className="text-link">
        <ArrowLeft size={16} />
        {t("Todos os formatos", "All formats")}
      </Link>
      <div className="page-heading">
        <span className="eyebrow mono">
          {f.kind} / {f.signature}
        </span>
        <h1>
          .{f.ext === "unknown" ? "???" : f.ext}
          <span className="heading-dot">*</span>
        </h1>
        <h2>{f.name}</h2>
        <p>{en ? f.english : f.description}</p>
      </div>
      <div className="detail-content">
        <h2>{t("Inspecione sem converter.", "Inspect without converting.")}</h2>
        <p>{en ? f.detailEn : f.detail}</p>
        <h3>{t("O original sempre vem primeiro.", "The original always comes first.")}</h3>
        <p>
          {t(
            "O preview é uma opção. O download mantém o conteúdo byte por byte, com um nome seguro e o destino escolhido pelo seu navegador.",
            "Preview is optional. Downloads preserve the contents byte for byte, with a safe name and the location chosen by your browser.",
          )}
        </p>
        <Link to="/sandbox" search={{ lang: en ? "en" : "pt" }} className="button button-green">
          <ArrowDown size={18} />
          {t("Experimentar no sandbox", "Try it in the sandbox")}
        </Link>
      </div>
    </main>
  );
}
