import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Smartphone, Globe, Package, Code2 } from "lucide-react";
import { useLanguage } from "@/components/dwnld/language";
import { pageHead } from "@/lib/formats";
export const Route = createFileRoute("/download")({
  head: () =>
    pageHead(
      "Distribuição",
      "Experimente DWNLD no navegador e acompanhe o status real do app Android. APK e links de lojas ainda não disponíveis.",
    ),
  component: Download,
});
function Download() {
  const { en, t } = useLanguage();
  return (
    <main className="content-page download-page">
      <div className="page-heading">
        <span className="eyebrow mono">DISTRIBUTION / 01</span>
        <h1>
          {t("O próximo passo.", "The next step.")}
          <br />
          <span className="muted">{t("Sem atalhos falsos.", "No fake shortcuts.")}</span>
        </h1>
        <p>
          {t(
            "O sandbox já está aqui. A versão Android ainda está em preparação.",
            "The sandbox is here. The Android version is still in preparation.",
          )}
        </p>
      </div>
      <div className="distribution-grid">
        <div className="distribution-card available">
          <div className="distribution-top">
            <Globe size={25} />
            <span className="mono">
              <span className="live-dot" />
              {t("DISPONÍVEL", "AVAILABLE")}
            </span>
          </div>
          <h2>Web sandbox</h2>
          <p>
            {t(
              "Teste o fluxo download-first com seus arquivos reais, direto no navegador.",
              "Test the download-first flow with your real files, right in your browser.",
            )}
          </p>
          <Link to="/sandbox" search={{ lang: en ? "en" : "pt" }} className="button button-green">
            {t("Abrir sandbox", "Open sandbox")}
            <ArrowUpRight size={19} />
          </Link>
        </div>
        {[
          [
            Smartphone,
            "Google Play",
            t(
              "Listagem ainda não publicada. Nenhum link de instalação disponível.",
              "Listing not yet published. No installation link available.",
            ),
          ],
          [
            Package,
            "APK direto",
            t(
              "Aguardando release assinado. Versão, tamanho e SHA-256 só serão exibidos após verificação.",
              "Awaiting a signed release. Version, size and SHA-256 will appear only after verification.",
            ),
          ],
          [
            Code2,
            "F-Droid / Source",
            t(
              "Aguardando repositórios e distribuição confirmados. Não usamos destinos fictícios.",
              "Awaiting confirmed repositories and distribution. We do not use fictional destinations.",
            ),
          ],
        ].map(([Icon, title, copy], i) => {
          const I = Icon as typeof Smartphone;
          return (
            <div className="distribution-card" key={i}>
              <div className="distribution-top">
                <I size={25} />
                <span className="mono">{t("EM PREPARAÇÃO", "IN PREPARATION")}</span>
              </div>
              <h2>{title as string}</h2>
              <p>{copy as string}</p>
              <span className="distribution-unavailable mono">
                {t("AINDA NÃO DISPONÍVEL", "NOT AVAILABLE YET")}
              </span>
            </div>
          );
        })}
      </div>
      <div className="native-note">
        <h2>{t("Uma ferramenta web não é um APK.", "A web tool is not an APK.")}</h2>
        <p>
          {t(
            "O menu “Abrir com” exige uma integração nativa Android, um aplicativo assinado e testes em dispositivos reais. O site não pode prometer essa capacidade sozinho.",
            "The “Open with” menu needs a native Android integration, a signed app and real-device tests. The website cannot promise this capability on its own.",
          )}
        </p>
      </div>
    </main>
  );
}
