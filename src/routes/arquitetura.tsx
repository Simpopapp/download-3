import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/dwnld/language";
import { pageHead } from "@/lib/formats";
export const Route = createFileRoute("/arquitetura")({
  head: () =>
    pageHead(
      "Arquitetura",
      "Como DWNLD preserva bytes, reconhece assinaturas e isola previews no navegador. A integração Android é uma etapa nativa separada.",
    ),
  component: Architecture,
});
function Architecture() {
  const { en, t } = useLanguage();
  const items = [
    [
      "01",
      "File → Uint8Array",
      t("Entrada explícita", "Explicit input"),
      t(
        "O navegador só lê o arquivo escolhido ou arrastado por você. Não há acesso silencioso a pastas.",
        "The browser reads only the file you choose or drop. There is no silent access to folders.",
      ),
    ],
    [
      "02",
      "50 4B 03 04 → ZIP",
      t("Assinatura antes de extensão", "Signature before extension"),
      t(
        "Os primeiros bytes identificam PDF, ZIP, imagens e mídia. ZIPs com xl/ e [Content_Types].xml são reconhecidos como XLSX.",
        "The first bytes identify PDF, ZIP, images and media. ZIPs containing xl/ and [Content_Types].xml are recognized as XLSX.",
      ),
    ],
    [
      "03",
      "Original Blob → download",
      t("Cópia, não conversão", "Copy, not conversion"),
      t(
        "A ação de download usa o mesmo arquivo original. Sanitização modifica apenas o nome, nunca o conteúdo.",
        "The download action uses the original file. Sanitization changes only the name, never the content.",
      ),
    ],
    [
      "04",
      "Preview ≤ 25 MiB",
      t("Limites são parte do design", "Limits are part of the design"),
      t(
        "Texto limitado a 64 KiB, preview e hash a 25 MiB. ZIPs limitados a 2.000 entradas, 25 MiB expandidos e razão 100:1.",
        "Text is limited to 64 KiB; previews and hashes to 25 MiB. ZIPs are limited to 2,000 entries, 25 MiB expanded and a 100:1 ratio.",
      ),
    ],
    [
      "05",
      'sandbox="" / DOMPurify',
      t("Conteúdo nunca é código", "Content is never code"),
      t(
        "Markdown sanitizado; HTML isolado sem scripts ou recursos externos; SVG via imagem local. PDF e planilhas carregam sob demanda.",
        "Sanitized Markdown; isolated HTML without scripts or external resources; SVG via a local image. PDF and spreadsheets load on demand.",
      ),
    ],
  ];
  return (
    <main className="content-page">
      <div className="page-heading">
        <span className="mono eyebrow">SYSTEM DESIGN / 01</span>
        <h1>
          {t("Simples por fora.", "Simple outside.")}
          <br />
          <span className="muted">{t("Rigoroso por dentro.", "Rigorous inside.")}</span>
        </h1>
        <p>
          {t(
            "O que acontece com seu arquivo, sem caixa-preta.",
            "What happens to your file, without a black box.",
          )}
        </p>
      </div>
      <div className="architecture-list">
        {items.map(([n, code, title, copy]) => (
          <section key={n}>
            <span className="mono architecture-number">{n}</span>
            <div>
              <span className="mono technical-code">{code}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          </section>
        ))}
      </div>
      <div className="native-note">
        <span className="mono eyebrow">ANDROID / {t("PLANEJADO", "PLANNED")}</span>
        <h2>{t("O “Abrir com” é nativo.", "“Open with” is native.")}</h2>
        <p>
          {t(
            "ACTION_VIEW, ACTION_SEND e MediaStore.Downloads pertencem ao app Android. Este site não os implementa. A versão nativa exige um artefato assinado e validação em dispositivos antes da distribuição.",
            "ACTION_VIEW, ACTION_SEND and MediaStore.Downloads belong to the Android app. This website does not implement them. The native version needs a signed artifact and device validation before distribution.",
          )}
        </p>
        <Link to="/download" search={{ lang: en ? "en" : "pt" }} className="text-link">
          {t("Ver status de distribuição", "View distribution status")}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  );
}
