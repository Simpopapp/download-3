import { Link, useHydrated } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Folder,
  Code2,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { errorDetail, formatSize, downloadBlob } from "@/lib/files";
import { useLanguage } from "./language";
import { Sandbox } from "./sandbox";
export function Home() {
  const { en, t } = useLanguage();
  const hydrated = useHydrated();
  const [selected, setSelected] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const picker = useRef<HTMLInputElement>(null);
  const lang = en ? "en" : "pt";
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-eyebrow mono">
            <span className="eyebrow-square" />{" "}
            {t("WEB. QUALQUER ARQUIVO. ZERO ATRITO.", "WEB. ANY FILE. ZERO FRICTION.")}
          </div>
          <h1>
            {t("Chega de", "Stop")}
            <br />
            {t("abrir.", "opening.")}
            <br />
            <span className="headline-bottom">
              {t("Só baixar.", "Just save.")}
              <ArrowDown className="headline-arrow" strokeWidth={1.7} />
            </span>
          </h1>
          <p className="hero-description">
            {t(
              "Seu arquivo não precisa de mais um aplicativo para abrir. Precisa de um botão para baixar. Conheça o DWNLD.",
              "Your file doesn’t need another app to open it. It needs a button to download it. Meet DWNLD.",
            )}
          </p>
          <div className="hero-ctas">
            <Link to="/sandbox" search={{ lang }} className="button button-green">
              <ArrowDown size={20} />
              {t("Abrir ferramenta", "Open file tool")}
              <ArrowUpRight size={17} />
            </Link>
            <a href="#sandbox" className="button button-outline">
              {t("Testar no navegador", "Try in your browser")}
              <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-proof">
            <ShieldCheck size={14} />
            <span>
              {t(
                "Sem anúncios. Sem conta. Seus arquivos ficam com você.",
                "No ads. No account. Your files stay with you.",
              )}
            </span>
          </div>
        </div>
        <div className="hero-artifact">
          <div className="artifact-top mono">
            <span>FIG. 01 — {t("MENOS É MAIS", "LESS IS MORE")}</span>
            <span>[ INTERACTIVE ]</span>
          </div>
          <div className="artifact-grid">
            <div className="real-file-panel">
              <div className="dwnld-app-icon">
                <ArrowDown size={28} />
              </div>
              <strong className="sheet-wordmark">
                DWNLD<span>.</span>
              </strong>
              <p>{t("Seu arquivo. Sem intermediários.", "Your file. No middlemen.")}</p>
              <input
                ref={picker}
                type="file"
                className="sr-only"
                aria-label={t("Escolher arquivo na Home", "Choose file on Home")}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setSelected(file);
                    setStatus("");
                    setError("");
                  }
                  e.target.value = "";
                }}
              />
              <button
                className="button button-outline"
                disabled={!hydrated}
                onClick={() => picker.current?.click()}
              >
                {t("Escolher meu arquivo", "Choose my file")}
              </button>
              <div className="real-file-summary">
                <FileText size={23} />
                <strong>
                  {selected?.name || t("Nenhum arquivo selecionado", "No file selected")}
                </strong>
                <span className="mono">
                  {selected ? formatSize(selected.size) : t("QUALQUER FORMATO", "ANY FORMAT")}
                </span>
              </div>
              <button
                className="sheet-download"
                disabled={!selected}
                onClick={() => {
                  if (!selected) return;
                  try {
                    downloadBlob(selected, selected.name);
                    setStatus(
                      t(
                        "Download solicitado. Confira os downloads do navegador.",
                        "Download requested. Check your browser downloads.",
                      ),
                    );
                    setError("");
                  } catch (cause) {
                    setStatus("");
                    setError(`${t("Falha no download", "Download failed")}: ${errorDetail(cause)}`);
                  }
                }}
              >
                <ArrowDown size={19} />
                {t("BAIXAR MEU ORIGINAL", "DOWNLOAD MY ORIGINAL")}
              </button>
              <p role="status">{status}</p>
              {error && <p role="alert">{error}</p>}
              <Link to="/sandbox" search={{ lang }} className="text-link">
                {t("Inspecionar um arquivo", "Inspect a file")} <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="artifact-annotation">
              <span className="annotation-arrow">↙</span>
              <span className="mono">
                {t("UM ARQUIVO.", "ONE FILE.")}
                <br />
                {t("UM BOTÃO.", "ONE BUTTON.")}
                <br />
                {t("RESOLVIDO.", "DONE.")}
              </span>
            </div>
          </div>
          <div className="artifact-bottom">
            <span className="mono">
              {t("ARQUIVO REAL · BYTES ORIGINAIS", "REAL FILE · ORIGINAL BYTES")}
            </span>
          </div>
        </div>
        <div className="hero-bottom mono">
          <span>UTILITY, NOT ANOTHER APP.</span>
          <span>
            {t("ROLE PARA EXPERIMENTAR", "SCROLL TO EXPERIENCE")} <ArrowDown size={13} />
          </span>
        </div>
      </section>
      <div className="format-ribbon mono">
        <span>{"{ }"} MD</span>
        <span>↗ ZIP</span>
        <span>▤ PDF</span>
        <span>⊞ XLSX</span>
        <span>♪ MP3</span>
        <span>▷ MP4</span>
        <span>⌘ JSON</span>
        <span>◈ PNG</span>
        <span>+ {t("O QUE VIER", "WHATEVER COMES")}</span>
      </div>
      <Sandbox />
      <section className="first-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow mono">
              02 / {t("HIERARQUIA É TUDO", "HIERARCHY IS EVERYTHING")}
            </span>
            <h2>
              {t("Primeiro, baixar.", "Download first.")}
              <br />
              <span className="muted">{t("O resto é extra.", "The rest is extra.")}</span>
            </h2>
          </div>
          <p>
            {t(
              "Não escondemos o que você veio fazer\natrás de cinco menus.",
              "We don’t hide what you came to do\nbehind five menus.",
            )}
          </p>
        </div>
        <div className="first-grid">
          <div className="primary-feature">
            <div className="feature-top mono">
              <span>01 — CORE FUNCTION</span>
              <ArrowDown size={23} />
            </div>
            <div>
              <h3>
                {t("O botão que", "The button that")}
                <br />
                {t("importa.", "matters.")}
              </h3>
              <p>
                {t(
                  "Uma cópia original. O nome certo. Nenhum passo desnecessário. Um formato desconhecido nunca é motivo para impedir seu download.",
                  "An original copy. The right name. No unnecessary steps. An unknown format is never a reason to stop your download.",
                )}
              </p>
            </div>
            <div className="feature-proof mono">
              <Check size={16} />
              {t("SEUS BYTES. INTACTOS.", "YOUR BYTES. INTACT.")}
            </div>
            <span className="giant-feature-arrow" aria-hidden="true">
              ↓
            </span>
          </div>
          <div className="extras-grid">
            {[
              [
                Code2,
                t("Ver a escrita", "Read the code"),
                t(
                  "Texto, JSON e hex. Sem abrir um editor pesado.",
                  "Text, JSON and hex. No heavyweight editor needed.",
                ),
              ],
              [
                Eye,
                t("Ver o resultado", "See the result"),
                t(
                  "Markdown, PDF, planilhas, imagens e mídia. Só se quiser.",
                  "Markdown, PDF, spreadsheets, images and media. Only if you want.",
                ),
              ],
              [
                Folder,
                t("Explorar o conteúdo", "Explore the contents"),
                t(
                  "Abra um ZIP. Baixe só o arquivo de que precisa.",
                  "Open a ZIP. Download just the file you need.",
                ),
              ],
            ].map(([Icon, title, copy], i) => {
              const I = Icon as typeof Code2;
              return (
                <div className="extra-feature" key={i}>
                  <div className="extra-feature-top">
                    <I size={23} strokeWidth={1.4} />
                    <span className="mono">0{i + 2} / EXTRA</span>
                  </div>
                  <h3>{title as string}</h3>
                  <p>{copy as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="technical-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow mono">
              03 / {t("SEM MÁGICA. SÓ ENGENHARIA.", "NO MAGIC. JUST ENGINEERING.")}
            </span>
            <h2>{t("Por dentro do simples.", "Inside simple.")}</h2>
          </div>
          <Link to="/arquitetura" search={{ lang }} className="text-link">
            {t("Explore a arquitetura", "Explore the architecture")}
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="technical-grid">
          {[
            [
              "01",
              "content://",
              t("Receber", "Receive"),
              t(
                "No Android planejado, o arquivo chega pelo “Abrir com”. Na web, você escolhe ou arrasta.",
                "In the planned Android app, files arrive via “Open with”. On the web, choose or drop a file.",
              ),
            ],
            [
              "02",
              "50 4B 03 04",
              t("Identificar", "Identify"),
              t(
                "Lemos a assinatura real. A extensão sozinha não conta a história toda.",
                "We read the real signature. The extension alone doesn’t tell the whole story.",
              ),
            ],
            [
              "03",
              "Blob → ↓",
              t("Preservar", "Preserve"),
              t(
                "O download usa os bytes originais, sem conversão nem recompressão.",
                "Downloads use the original bytes, without conversion or recompression.",
              ),
            ],
            [
              "04",
              'sandbox=""',
              t("Isolar", "Isolate"),
              t(
                "Preview é um extra seguro. Nunca uma desculpa para executar o arquivo.",
                "Preview is a safe extra. Never an excuse to execute a file.",
              ),
            ],
          ].map(([n, code, title, copy]) => (
            <div className="technical-card" key={n}>
              <div className="technical-top mono">
                <span>{n}</span>
                <ArrowRight size={16} />
              </div>
              <div className="technical-code mono">{code}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="comparison-section">
        <span className="eyebrow mono">
          04 / {t("A DIFERENÇA É A INTENÇÃO", "THE DIFFERENCE IS INTENT")}
        </span>
        <div className="comparison-layout">
          <h2>
            {t("Um visualizador", "A viewer")}
            <br />
            {t("quer abrir.", "wants to open.")}
            <br />
            <span className="muted">
              {t("Nós queremos", "We want to")}
              <br />
              {t("resolver.", "get it done.")}
            </span>
          </h2>
          <div className="comparison-table">
            <div className="comparison-row comparison-header">
              <span>{t("NO NAVEGADOR", "IN YOUR BROWSER")}</span>
              <span>{t("VISUALIZADOR", "VIEWER")}</span>
              <strong>DWNLD</strong>
            </div>
            {[
              [t("Download em primeiro plano", "Download comes first"), "—", "✓"],
              [t("Sem conta para experimentar", "No account to try"), "?", "✓"],
              [t("Inspeção local dos bytes", "Local byte inspection"), "?", "✓"],
              [t("Formato desconhecido baixável", "Unknown formats downloadable"), "?", "✓"],
              [t("Preview como opção, não obrigação", "Preview optional, not mandatory"), "—", "✓"],
            ].map(([title, other, ours]) => (
              <div className="comparison-row" key={title}>
                <span>{title}</span>
                <span className="comparison-other">{other}</span>
                <strong>{ours}</strong>
              </div>
            ))}
            <p className="mono comparison-note">
              {t(
                "COMPARATIVO DE PROPOSTA. OUTROS PRODUTOS VARIAM.",
                "COMPARISON OF APPROACH. OTHER PRODUCTS VARY.",
              )}
            </p>
          </div>
        </div>
      </section>
      <Faq />
      <section className="closing-cta">
        <div>
          <span className="mono eyebrow">LESS FRICTION. MORE CONTROL.</span>
          <h2>
            {t("Menos apps errados.", "Fewer wrong apps.")}
            <br />
            {t("Mais arquivos seus.", "More files that are yours.")}
          </h2>
        </div>
        <Link to="/sandbox" search={{ lang }} className="button button-green">
          {t("Abrir sandbox", "Open sandbox")}
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </>
  );
}
export function Faq() {
  const { t } = useLanguage();
  const questions = [
    [
      "O site aparece no “Abrir com” do Android?",
      "Does the site appear in Android “Open with”?",
      "Não. Esta ferramenta funciona no navegador com arquivos reais. O receptor “Abrir com” exige um app Android nativo, ainda não disponível para instalação aqui.",
      "No. This tool works in the browser with real files. The “Open with” receiver needs a native Android app, not yet available for installation here.",
    ],
    [
      "Meus arquivos saem desta aba?",
      "Do my files leave this tab?",
      "O conteúdo dos arquivos escolhidos é processado localmente. Não existe envio para um servidor. A própria página e suas fontes precisam de conexão para carregar.",
      "Selected file contents are processed locally. There is no upload to a server. The page and its fonts need a connection to load.",
    ],
    [
      "E se o formato não for reconhecido?",
      "What if the format isn’t recognized?",
      "Você ainda pode baixar uma cópia original. O inspector mostra os bytes e não tenta executar o conteúdo.",
      "You can still download an original copy. The inspector shows the bytes and never tries to execute the content.",
    ],
    [
      "Posso usar arquivos grandes?",
      "Can I use large files?",
      "O download não depende do preview. A inspeção completa, o hash e os visualizadores são limitados a 25 MB; o texto mostra até 64 KB.",
      "Download doesn’t depend on preview. Full inspection, hashes and viewers are limited to 25 MB; text shows up to 64 KB.",
    ],
    [
      "Onde o arquivo será salvo?",
      "Where will the file be saved?",
      "Nos downloads definidos pelo seu navegador. O site não escolhe a pasta nem confirma a gravação no dispositivo.",
      "In your browser’s configured download location. The website does not choose the folder or confirm device storage.",
    ],
    [
      "O APK e a Play Store já estão disponíveis?",
      "Are the APK and Play Store listing available?",
      "Ainda não. A página de distribuição mantém o status real. Não oferecemos links, versões ou assinaturas fictícias.",
      "Not yet. The distribution page shows the real status. We do not offer fictional links, versions or signatures.",
    ],
  ];
  return (
    <section className="faq-section">
      <div>
        <span className="eyebrow mono">05 / {t("SEM LETRAS MIÚDAS", "NO FINE PRINT")}</span>
        <h2>{t("Boa pergunta.", "Good question.")}</h2>
        <p>{t("Respostas diretas. Como o produto.", "Straight answers. Just like the product.")}</p>
      </div>
      <div className="faq-list">
        {questions.map(([pt, en, apt, aen], i) => (
          <details key={pt}>
            <summary>
              <span className="mono faq-number">0{i + 1}</span>
              {t(pt ?? "", en ?? "")}
              <span className="faq-plus">+</span>
            </summary>
            <p>{t(apt ?? "", aen ?? "")}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
