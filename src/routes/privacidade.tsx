import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/dwnld/language";
import { pageHead } from "@/lib/formats";
export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead(
      "Privacidade",
      "Os arquivos selecionados no DWNLD são processados localmente, sem upload. Conheça o escopo da ferramenta web.",
    ),
  component: Privacy,
});
function Privacy() {
  const { t } = useLanguage();
  return (
    <main className="content-page privacy-page">
      <div className="page-heading">
        <span className="mono eyebrow">PRIVACY BY DESIGN / 01</span>
        <h1>
          {t("Seu arquivo.", "Your file.")}
          <br />
          {t("Só seu.", "Only yours.")}
        </h1>
        <p>
          {t("Uma explicação que cabe em uma página.", "An explanation that fits on one page.")}
        </p>
      </div>
      <div className="privacy-statement">
        <ShieldCheck size={38} strokeWidth={1.3} />
        <h2>{t("Não fazemos upload de arquivos.", "We do not upload files.")}</h2>
        <p>
          {t(
            "O arquivo que você escolhe é lido na memória desta aba. O conteúdo, o nome e o hash não são enviados pelo sandbox para servidores.",
            "The file you select is read in this tab’s memory. The sandbox does not send its content, name or hash to servers.",
          )}
        </p>
      </div>
      <div className="detail-content">
        <h2>{t("O que usa a internet?", "What uses the internet?")}</h2>
        <p>
          {t(
            "A página, os arquivos necessários para executá-la e as fontes visuais são carregados pela internet. Isso é diferente de transmitir o arquivo que você escolheu. Não afirmamos ausência de registros técnicos da hospedagem.",
            "The page, the code needed to run it and visual fonts load over the internet. This is different from transmitting your selected file. We do not claim the absence of hosting technical logs.",
          )}
        </p>
        <h2>{t("O que fica salvo?", "What is stored?")}</h2>
        <p>
          {t(
            "O site não mantém um histórico dos seus arquivos nem usa armazenamento local para o conteúdo. Idioma, busca e aba do inspector aparecem na URL. Fechar a aba encerra a sessão de arquivos; cópias baixadas permanecem no seu dispositivo.",
            "The site does not keep a file history or use local storage for contents. Language, search and inspector tab appear in the URL. Closing the tab ends the file session; downloaded copies stay on your device.",
          )}
        </p>
        <h2>{t("E o app Android?", "What about the Android app?")}</h2>
        <p>
          {t(
            "A versão Android ainda não está distribuída aqui. As permissões e as propriedades de privacidade deverão ser verificadas no APK real antes de qualquer afirmação sobre a versão nativa.",
            "The Android version is not distributed here yet. Permissions and privacy properties must be verified in the actual APK before claims about the native version.",
          )}
        </p>
        <span className="mono privacy-foot">
          {t("ESCOPO: FERRAMENTA WEB DWNLD / 02", "SCOPE: DWNLD WEB / 02")}
        </span>
      </div>
    </main>
  );
}
