import { useEffect, useRef, useState } from "react";
import {
  downloadBlob,
  formatSize,
  extractZip,
  PREVIEW_LIMIT,
  errorDetail,
  TEXT_LIMIT,
} from "@/lib/files";
import { useLanguage } from "./language";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";

function PdfPreview({ file }: { file: File }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [page, setPage] = useState(1),
    [total, setTotal] = useState(0),
    [error, setError] = useState(""),
    [rendered, setRendered] = useState(0);
  const { t } = useLanguage();
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    setError("");
    setRendered(0);
    async function render() {
      try {
        const pdfjs = await import("pdfjs-dist");
        const { default: worker } = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = worker;
        const task = pdfjs.getDocument({
          data: new Uint8Array(await file.arrayBuffer()),
        });
        cleanup = () => {
          void task.destroy();
        };
        const doc = await task.promise;
        if (cancelled) {
          void task.destroy();
          return;
        }
        setTotal(doc.numPages);
        const pdfPage = await doc.getPage(Math.min(page, doc.numPages));
        const viewport = pdfPage.getViewport({ scale: 1.25 });
        if (!canvas.current || cancelled) return;
        canvas.current.width = viewport.width;
        canvas.current.height = viewport.height;
        await pdfPage.render({ canvas: canvas.current, viewport }).promise;
        if (!cancelled) setRendered(page);
      } catch (e) {
        if (!cancelled) setError(errorDetail(e));
      }
    }
    void render();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [file, page]);
  return (
    <div className="pdf-preview">
      <div className="pdf-controls">
        <button
          aria-label={t("Página anterior", "Previous page")}
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft size={18} />
        </button>
        <span className="mono">
          {page} / {total || "…"}
        </span>
        <span className="mono" role="status">
          {error
            ? t(
                "Renderização interrompida. O original continua disponível.",
                "Rendering stopped. The original remains available.",
              )
            : rendered === page
              ? t(`Página ${page} renderizada`, `Page ${page} rendered`)
              : t("Renderizando…", "Rendering…")}
        </span>
        <button
          aria-label={t("Próxima página", "Next page")}
          disabled={!total || page >= total}
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <canvas ref={canvas} aria-label={t("Página do PDF", "PDF page")} />
      )}
    </div>
  );
}
function BlobMedia({ file, type }: { file: File; type: string }) {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  function mediaError(e: React.SyntheticEvent<HTMLMediaElement>) {
    const cause = e.currentTarget.error;
    setError(
      `${t("Falha ao reproduzir mídia", "Media playback failed")}: MediaError ${cause?.code ?? "unknown"}: ${cause?.message || t("O navegador não conseguiu decodificar este arquivo.", "The browser could not decode this file.")}`,
    );
  }
  useEffect(() => {
    const url = URL.createObjectURL(file);
    setUrl(url);
    setError("");
    return () => URL.revokeObjectURL(url);
  }, [file]);
  if (!url) return null;
  if (error)
    return (
      <p role="alert" className="preview-empty">
        {error}
      </p>
    );
  if (["mp3", "wav", "ogg"].includes(type))
    return (
      <div className="media-preview">
        <audio
          aria-label={t("Reproduzir áudio", "Play audio")}
          controls
          preload="none"
          src={url}
          onError={mediaError}
        />
      </div>
    );
  if (["mp4", "webm"].includes(type))
    return (
      <video
        aria-label={t("Reproduzir vídeo", "Play video")}
        controls
        preload="none"
        src={url}
        className="video-preview"
        onError={mediaError}
      />
    );
  return (
    <div className="image-preview">
      <img
        src={url}
        alt={file.name}
        loading="lazy"
        width="600"
        height="400"
        onError={() =>
          setError(
            t(
              "Falha ao decodificar imagem: o navegador não oferece mais detalhes. O original continua disponível.",
              "Image decoding failed: the browser provides no further details. The original remains available.",
            ),
          )
        }
      />
    </div>
  );
}
export function Preview({ file, type, text }: { file: File; type: string; text: string }) {
  const { t } = useLanguage();
  const [html, setHtml] = useState(""),
    [error, setError] = useState(""),
    [sheets, setSheets] = useState<Record<string, string[][]>>({}),
    [sheet, setSheet] = useState(""),
    [entries, setEntries] = useState<Record<string, Uint8Array>>({}),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setHtml("");
    setSheets({});
    setEntries({});
    setSheet("");
    async function inspect() {
      try {
        if (file.size > PREVIEW_LIMIT)
          throw new Error(
            t(
              "Preview limitado a 25 MB. O original continua disponível.",
              "Preview is limited to 25 MB. The original remains available.",
            ),
          );
        if (type === "md" || type === "html") {
          const [{ marked }, { default: DOMPurify }] = await Promise.all([
            import("marked"),
            import("dompurify"),
          ]);
          const html = DOMPurify.sanitize(type === "md" ? await marked.parse(text) : text, {
            USE_PROFILES: { html: true },
            FORBID_TAGS: [
              "img",
              "iframe",
              "form",
              "style",
              "link",
              "object",
              "embed",
              "audio",
              "video",
              "source",
              "meta",
              "base",
            ],
            FORBID_ATTR: ["style", "target", "src", "srcset"],
          });
          if (!cancelled) setHtml(html);
        } else if (["xlsx", "csv"].includes(type)) {
          const xlsx = await import("xlsx");
          const book =
            type === "csv"
              ? xlsx.read(text, { type: "string", sheetRows: 101 })
              : xlsx.read(await file.arrayBuffer(), { type: "array", sheetRows: 101 });
          const result: Record<string, string[][]> = {};
          for (const name of book.SheetNames.slice(0, 20)) {
            const ws = book.Sheets[name];
            if (ws)
              result[name] = xlsx.utils
                .sheet_to_json<unknown[]>(ws, { header: 1, raw: false })
                .slice(0, 101)
                .map((row) => row.slice(0, 30).map((cell) => String(cell ?? "")));
          }
          if (!cancelled) {
            setSheets(result);
            setSheet(Object.keys(result)[0] ?? "");
          }
        } else if (type === "zip") {
          const bytes = new Uint8Array(await file.arrayBuffer());
          const entries = await extractZip(bytes);
          if (!cancelled) setEntries(entries);
        }
      } catch (e) {
        if (!cancelled) setError(`${t("Falha no preview", "Preview failed")}: ${errorDetail(e)}`);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void inspect();
    return () => {
      cancelled = true;
    };
  }, [file, type, text, t("pt", "en")]);
  if (file.size > PREVIEW_LIMIT)
    return (
      <div className="preview-empty">
        {t(
          "Arquivo grande: baixe o original sem abrir o preview.",
          "Large file: download the original without opening a preview.",
        )}
      </div>
    );
  if (error)
    return (
      <div className="preview-empty" role="alert">
        {error}
      </div>
    );
  if (type === "pdf") return <PdfPreview key={file.name} file={file} />;
  if (["png", "jpg", "webp", "gif", "svg", "mp3", "wav", "ogg", "mp4", "webm"].includes(type))
    return <BlobMedia file={file} type={type} />;
  if (type === "md")
    return html ? (
      <article className="markdown-preview" dangerouslySetInnerHTML={{ __html: html }} />
    ) : (
      <p className="preview-empty">
        {loading
          ? t("Preparando preview…", "Preparing preview…")
          : t(
              "Nenhum conteúdo renderizável. O original continua disponível.",
              "No renderable content. The original remains available.",
            )}
      </p>
    );
  if (type === "html")
    return html ? (
      <iframe
        title={t("Preview HTML isolado", "Isolated HTML preview")}
        sandbox=""
        srcDoc={html}
        className="html-preview"
      />
    ) : (
      <p className="preview-empty">
        {loading
          ? t("Preparando preview…", "Preparing preview…")
          : t(
              "Nenhum conteúdo renderizável. O original continua disponível.",
              "No renderable content. The original remains available.",
            )}
      </p>
    );
  if (["csv", "xlsx"].includes(type))
    return (
      <div className="sheet-preview">
        <div className="sheet-controls">
          {Object.keys(sheets).map((s) => (
            <button key={s} className={sheet === s ? "selected" : ""} onClick={() => setSheet(s)}>
              {s}
            </button>
          ))}
          <span className="mono">
            {t("ATÉ 100 LINHAS / 30 COLUNAS", "UP TO 100 ROWS / 30 COLUMNS")}
          </span>
        </div>
        <div className="table-scroll">
          <table>
            <tbody>
              {(sheets[sheet] ?? []).map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) =>
                    i === 0 ? <th key={j}>{cell}</th> : <td key={j}>{cell}</td>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  if (type === "zip")
    return (
      <div className="zip-preview">
        {Object.entries(entries)
          .filter(([name]) => !name.endsWith("/"))
          .map(([name, data]) => (
            <div key={name}>
              <span className="mono">{name}</span>
              <small>{formatSize(data.length)}</small>
              <button
                aria-label={`${t("Baixar", "Download")} ${name}`}
                onClick={() => {
                  try {
                    downloadBlob(
                      new Blob([new Uint8Array(data)]),
                      name.split("/").pop() ?? "arquivo",
                    );
                  } catch (cause) {
                    setError(`${t("Falha no download", "Download failed")}: ${errorDetail(cause)}`);
                  }
                }}
              >
                <ArrowDown size={18} />
              </button>
            </div>
          ))}
        {!Object.keys(entries).length && (
          <p className="preview-empty">
            {loading
              ? t("Lendo ZIP…", "Reading ZIP…")
              : t("Nenhum arquivo para extrair neste ZIP.", "No files to extract in this ZIP.")}
          </p>
        )}
      </div>
    );
  if (type === "json") {
    try {
      return <pre className="json-preview">{JSON.stringify(JSON.parse(text), null, 2)}</pre>;
    } catch (cause) {
      return (
        <p className="preview-empty" role="alert">
          {`${t("JSON inválido", "Invalid JSON")}: ${file.size > TEXT_LIMIT ? t("Preview de texto limitado aos primeiros 64 KiB. ", "Text preview limited to the first 64 KiB. ") : ""}${errorDetail(cause)}`}
        </p>
      );
    }
  }
  return (
    <div className="preview-empty">
      <span className="file-extension">.{type === "unknown" ? "bin" : type}</span>
      <p>{t("Nem todo arquivo precisa de um visualizador.", "Not every file needs a viewer.")}</p>
      <small>
        {t("Seu original está pronto para baixar.", "Your original is ready to download.")}
      </small>
    </div>
  );
}
