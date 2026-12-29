import { getRouteApi, useHydrated, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Upload,
  ShieldCheck,
  Copy,
  Check,
  Search,
  WrapText,
  LockKeyhole,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  detectType,
  downloadBlob,
  formatSize,
  hex,
  PREVIEW_LIMIT,
  safeName,
  errorDetail,
  TEXT_LIMIT,
  textEncoding,
  zipDirectory,
} from "@/lib/files";
import { useLanguage } from "./language";
import { Preview } from "./preview";
const root = getRouteApi("__root__");
export function Sandbox({ full = false }: { full?: boolean }) {
  const { t, en } = useLanguage();
  const hydrated = useHydrated();
  const [file, setFile] = useState<File | null>(null),
    [name, setName] = useState(""),
    [text, setText] = useState(""),
    [type, setType] = useState("unknown"),
    [bytes, setBytes] = useState(new Uint8Array()),
    [hash, setHash] = useState(""),
    [status, setStatus] = useState(""),
    [error, setError] = useState(""),
    [drag, setDrag] = useState(false),
    [busy, setBusy] = useState(false),
    [wrap, setWrap] = useState(false);
  const input = useRef<HTMLInputElement>(null),
    request = useRef(0);
  const search = root.useSearch();
  const navigate = useNavigate();
  const tab = ["code", "preview", "xray"].includes(search.tab ?? "") ? search.tab : "code";
  const q = search.q ?? "";
  async function load(next: File) {
    const ticket = ++request.current;
    setBusy(true);
    setStatus("");
    setError("");
    setHash("");
    setText("");
    setBytes(new Uint8Array());
    setType("unknown");
    setFile(next);
    setName(next.name);
    try {
      const bytes = new Uint8Array(await next.slice(0, TEXT_LIMIT).arrayBuffer());
      let names: string[] = [];
      if (bytes[0] === 80 && bytes[1] === 75 && next.size <= PREVIEW_LIMIT) {
        try {
          names = zipDirectory(new Uint8Array(await next.arrayBuffer())).map((e) => e.name);
        } catch {
          /* Preview handles archive validation errors. */
        }
      }
      if (ticket !== request.current) return;
      setBytes(bytes);
      setType(detectType(bytes, next.name, names));
      setText(new TextDecoder(textEncoding(bytes)).decode(bytes));
      setBusy(false);
      if (next.size <= PREVIEW_LIMIT) {
        const digest = await crypto.subtle.digest("SHA-256", await next.arrayBuffer());
        if (ticket === request.current)
          setHash(
            Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join(""),
          );
      }
    } catch (cause) {
      if (ticket === request.current) {
        setError(`${t("Falha na inspeção", "Inspection failed")}: ${errorDetail(cause)}`);
        setBusy(false);
      }
    }
  }
  useEffect(
    () => () => {
      request.current++;
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(hash);
      setStatus(t("Hash copiado.", "Hash copied."));
    } catch (cause) {
      setError(`${t("Falha ao copiar hash", "Hash copy failed")}: ${errorDetail(cause)}`);
    }
  }
  const binary = [
    "unknown",
    "zip",
    "apk",
    "xlsx",
    "pdf",
    "png",
    "jpg",
    "gif",
    "webp",
    "mp3",
    "mp4",
    "wav",
    "ogg",
    "webm",
  ].includes(type);
  const raw = binary
    ? Array.from(
        { length: Math.min(128, Math.ceil(bytes.length / 16)) },
        (_, i) =>
          `${(i * 16).toString(16).padStart(8, "0")}  ${Array.from(bytes.slice(i * 16, i * 16 + 16), (b) => b.toString(16).padStart(2, "0")).join(" ")}`,
      ).join("\n")
    : text;
  const lines = raw.split("\n");
  const visibleLines = q
    ? lines
        .map((line, i) => ({ line, i }))
        .filter(({ line }) => line.toLowerCase().includes(q.toLowerCase()))
    : lines.map((line, i) => ({ line, i }));
  return (
    <section
      id="sandbox"
      className={full ? "sandbox-section sandbox-full" : "sandbox-section"}
      aria-label={t("Sandbox de arquivos", "File sandbox")}
    >
      <div className="section-heading">
        <div>
          <span className="mono eyebrow">
            01 / {t("EXPERIMENTE DE VERDADE", "TRY THE REAL THING")}
          </span>
          <h2>
            {t("Não acredite. Teste.", "Don’t take our word. Try it.")}
            <span className="heading-dot">*</span>
          </h2>
        </div>
        <p>
          {t(
            "Solte um arquivo. Inspecione. Baixe uma cópia.\nTudo aqui. Nada na nuvem.",
            "Drop a file. Inspect it. Download a copy.\nAll right here. Nothing in the cloud.",
          )}
        </p>
      </div>
      <div className="sandbox-panel">
        <div className="sandbox-toolbar">
          <span className="mono">
            <span className="live-dot" /> DWNLD / WEB SANDBOX
          </span>
          <span className="mono toolbar-right">
            <LockKeyhole size={12} />
            {t("LOCAL POR DESIGN", "LOCAL BY DESIGN")}
            <ArrowUpRight size={15} />
          </span>
        </div>
        <div className="sandbox-layout">
          <aside className="file-picker">
            <button
              className={drag ? "drop-zone dragging" : "drop-zone"}
              disabled={!hydrated}
              onClick={() => input.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDrag(true);
              }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDrag(false);
                const next = e.dataTransfer.files[0];
                if (next) void load(next);
              }}
            >
              <span className="upload-icon">
                <Upload size={26} strokeWidth={1.4} />
              </span>
              <strong>{t("Solte seu arquivo aqui", "Drop your file here")}</strong>
              <small>{t("ou clique para escolher", "or click to browse")}</small>
              <span className="mono">
                {t("QUALQUER FORMATO. SEM UPLOAD.", "ANY FORMAT. NO UPLOAD.")}
              </span>
            </button>
            <input
              ref={input}
              type="file"
              className="sr-only"
              aria-label={t("Escolher arquivo", "Choose file")}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void load(f);
                e.target.value = "";
              }}
            />
            <p className="local-note">
              {t(
                "Escolha um arquivo real para começar. O download não depende da inspeção.",
                "Choose a real file to start. Downloads do not depend on inspection.",
              )}
            </p>
            <p className="local-note">
              <ShieldCheck size={17} />
              {t("Seus arquivos ficam com você. Sempre.", "Your files stay with you. Always.")}
            </p>
          </aside>
          <div className="file-inspector">
            <div className="file-summary">
              <div className="file-extension">.{type === "unknown" ? "bin" : type}</div>
              <div className="file-details">
                <label htmlFor={full ? "filename-full" : "filename"} className="sr-only">
                  {t("Nome para download", "Download filename")}
                </label>
                <input
                  id={full ? "filename-full" : "filename"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-label={t("Nome para download", "Download filename")}
                />
                <span className="mono">
                  {file ? formatSize(file.size) : "…"} <span className="muted-separator">/</span>{" "}
                  {file
                    ? t("ORIGINAL PRESERVADO", "ORIGINAL PRESERVED")
                    : t("NENHUM ARQUIVO", "NO FILE")}{" "}
                  <Check size={12} />
                </span>
              </div>
              <span className="file-badge mono">
                {busy
                  ? t("LENDO", "READING")
                  : file
                    ? t("SELECIONADO", "SELECTED")
                    : t("AGUARDANDO", "WAITING")}
              </span>
            </div>
            <button
              className="button button-green download-original"
              disabled={!file}
              onClick={() => {
                if (file) {
                  try {
                    downloadBlob(file, name);
                    setStatus(
                      t(
                        "Download solicitado. Confira os downloads do navegador.",
                        "Download requested. Check your browser downloads.",
                      ),
                    );
                  } catch (cause) {
                    setStatus("");
                    setError(`${t("Falha no download", "Download failed")}: ${errorDetail(cause)}`);
                  }
                }
              }}
            >
              <ArrowDown size={21} />
              <span>{t("BAIXAR CÓPIA ORIGINAL", "DOWNLOAD ORIGINAL COPY")}</span>
              <span className="mono">{file ? formatSize(file.size) : "…"}</span>
            </button>
            <div className="download-note mono">
              <span>
                {t(
                  "NENHUM BYTE ALTERADO. NENHUM BYTE ENVIADO.",
                  "NO BYTES CHANGED. NO BYTES UPLOADED.",
                )}
              </span>
              <button
                disabled={!hash}
                aria-label={t("Copiar hash SHA-256", "Copy SHA-256 hash")}
                onClick={() => void copy()}
              >
                <Copy size={12} /> SHA-256
              </button>
            </div>
            <div role="status" className="sandbox-status">
              {status ||
                (busy
                  ? t(
                      "Inspecionando… O original já pode ser baixado.",
                      "Inspecting… The original can already be downloaded.",
                    )
                  : !file
                    ? t("Escolha um arquivo para começar.", "Choose a file to start.")
                    : "")}
            </div>
            {error && (
              <p role="alert" className="sandbox-error">
                {error}
              </p>
            )}
            <Tabs
              value={tab ?? "code"}
              onValueChange={(tab) => {
                void navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, tab }),
                  replace: true,
                  resetScroll: false,
                });
              }}
              className="inspector-tabs"
            >
              <TabsList className="inspector-tab-list">
                <TabsTrigger value="code">
                  {"{ }"} {t("Código", "Code")}
                </TabsTrigger>
                <TabsTrigger value="preview">◉ Preview</TabsTrigger>
                <TabsTrigger value="xray">⌘ {t("Raio-X", "X-ray")}</TabsTrigger>
                <span className="mono extra-label">
                  {t("EXTRAS, NÃO OBRIGAÇÕES", "EXTRAS, NOT OBLIGATIONS")}
                </span>
              </TabsList>
              <TabsContent value="code">
                <div className="code-toolbar">
                  <label>
                    <Search size={13} />
                    <input
                      aria-label={t("Buscar no código", "Search code")}
                      placeholder={t("Buscar no arquivo…", "Search this file…")}
                      value={q}
                      onChange={(e) => {
                        void navigate({
                          to: ".",
                          search: (prev) => ({ ...prev, q: e.target.value }),
                          replace: true,
                          resetScroll: false,
                        });
                      }}
                    />
                  </label>
                  <button
                    aria-label={t("Quebrar linhas", "Wrap lines")}
                    aria-pressed={wrap}
                    onClick={() => setWrap(!wrap)}
                  >
                    <WrapText size={16} />
                  </button>
                  <span className="mono">
                    {binary ? "HEX" : textEncoding(bytes).toUpperCase()} / {type.toUpperCase()}
                  </span>
                </div>
                <div className={wrap ? "code-view wrap" : "code-view"} data-testid="code-view">
                  {visibleLines.map(({ line, i }) => (
                    <div className="code-line" key={i}>
                      <span className="line-number">{String(i + 1).padStart(2, "0")}</span>
                      <code
                        className={
                          line.startsWith("#")
                            ? "code-heading"
                            : line.startsWith(">")
                              ? "code-quote"
                              : ""
                        }
                      >
                        {line || " "}
                      </code>
                    </div>
                  ))}
                  {!visibleLines.length && <p>{t("Nenhum resultado.", "No results.")}</p>}
                </div>
                <div className="code-bottom mono">
                  <span>
                    {file && file.size > TEXT_LIMIT
                      ? t("PRIMEIROS 64 KB", "FIRST 64 KB")
                      : t("SOMENTE LEITURA", "READ ONLY")}
                  </span>
                  <span>
                    {lines.length} {t("LINHAS", "LINES")}
                  </span>
                </div>
              </TabsContent>
              <TabsContent value="preview">
                {file && !busy && (
                  <Preview key={`${request.current}`} file={file} type={type} text={text} />
                )}
              </TabsContent>
              <TabsContent value="xray">
                <dl className="metadata">
                  <dt>{t("Tamanho exato", "Exact size")}</dt>
                  <dd>{file?.size ?? 0} bytes</dd>
                  <dt>{t("MIME declarado", "Declared MIME")}</dt>
                  <dd>{file?.type || t("Não informado", "Not provided")}</dd>
                  <dt>{t("Tipo detectado", "Detected type")}</dt>
                  <dd>{type.toUpperCase()}</dd>
                  <dt>{t("Primeiros 16 bytes", "First 16 bytes")}</dt>
                  <dd>{hex(bytes)}</dd>
                  <dt>SHA-256</dt>
                  <dd>
                    {hash ||
                      (file && file.size > PREVIEW_LIMIT
                        ? t("Hash completo limitado a 25 MB.", "Full hash limited to 25 MB.")
                        : "…")}
                  </dd>
                  <dt>{t("Nome sanitizado", "Sanitized filename")}</dt>
                  <dd>{safeName(name)}</dd>
                  <dt>{t("Transmissão de conteúdo", "Content transmission")}</dt>
                  <dd>{t("Nenhuma. Processado nesta aba.", "None. Processed in this tab.")}</dd>
                </dl>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <div className="sandbox-bottom mono">
          <span>
            <span className="live-dot" />
            {t("PROCESSAMENTO LOCAL. ZERO UPLOAD.", "LOCAL PROCESSING. ZERO UPLOAD.")}
          </span>
          <span>{t("SEUS ARQUIVOS NÃO SAEM DESTA ABA.", "YOUR FILES NEVER LEAVE THIS TAB.")}</span>
        </div>
      </div>
    </section>
  );
}
