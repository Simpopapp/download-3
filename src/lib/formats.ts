export const formats = [
  {
    ext: "md",
    name: "Markdown",
    kind: "TEXT",
    signature: "UTF-8",
    description: "Documentos, notas e arquivos que merecem mais do que um editor pesado.",
    english: "Documents, notes and files that deserve more than a heavyweight editor.",
    detail:
      "Leia Markdown renderizado com HTML sanitizado ou inspecione o código original. O download preserva exatamente os bytes escolhidos.",
    detailEn:
      "Read rendered Markdown with sanitized HTML or inspect the original source. Downloads preserve the exact selected bytes.",
  },
  {
    ext: "json",
    name: "JSON",
    kind: "DATA",
    signature: "UTF-8",
    description: "Configurações e dados estruturados. Sem enviar para um formatador online.",
    english: "Configuration and structured data. No online formatter needed.",
    detail:
      "O preview formata JSON válido para leitura. Arquivos inválidos continuam disponíveis no formato original.",
    detailEn:
      "The preview formats valid JSON for reading. Invalid files remain available in their original format.",
  },
  {
    ext: "zip",
    name: "ZIP",
    kind: "ARCHIVE",
    signature: "50 4B 03 04",
    description: "Veja o que tem dentro. Baixe só o que precisa.",
    english: "See what is inside. Download only what you need.",
    detail:
      "Inspeção limitada a 25 MB expandidos, 2.000 entradas e razão 100:1. Caminhos inseguros e arquivos criptografados são rejeitados.",
    detailEn:
      "Inspection is limited to 25 MB expanded, 2,000 entries and a 100:1 ratio. Unsafe paths and encrypted archives are rejected.",
  },
  {
    ext: "pdf",
    name: "PDF",
    kind: "DOCUMENT",
    signature: "25 50 44 46",
    description: "Documentos em um preview paginado. O original sempre à mão.",
    english: "Documents in a paginated preview. The original always at hand.",
    detail:
      "O visualizador PDF é carregado somente quando necessário. Arquivos protegidos ou malformados podem não oferecer preview; o download continua disponível.",
    detailEn:
      "The PDF viewer loads only when needed. Protected or malformed files may not offer a preview; downloads remain available.",
  },
  {
    ext: "xlsx",
    name: "Excel",
    kind: "DATA",
    signature: "PK / OOXML",
    description: "Planilhas sem conta, sem editor, sem conversão.",
    english: "Spreadsheets without accounts, editors or conversion.",
    detail:
      "Alterne entre abas e visualize até 100 linhas e 30 colunas. Fórmulas não são executadas; apenas valores disponíveis são exibidos.",
    detailEn:
      "Switch sheets and view up to 100 rows and 30 columns. Formulas are not executed; available values are displayed.",
  },
  {
    ext: "csv",
    name: "CSV",
    kind: "DATA",
    signature: "UTF-8",
    description: "Dados em linhas e colunas. Simples como deveria ser.",
    english: "Rows and columns of data. As simple as it should be.",
    detail:
      "Visualize uma tabela limitada sem regravar seu arquivo. O separador é detectado pelo parser; a cópia original nunca é alterada.",
    detailEn:
      "View a bounded table without rewriting your file. The parser detects the delimiter; the original copy never changes.",
  },
  {
    ext: "mp3",
    name: "Áudio / Audio",
    kind: "MEDIA",
    signature: "ID3 / FF FB",
    description: "Ouça se quiser. Baixe porque pode.",
    english: "Listen if you want. Download because you can.",
    detail:
      "Player nativo sem autoplay. A compatibilidade de codecs depende do navegador. Nenhum arquivo é enviado para processamento externo.",
    detailEn:
      "Native player without autoplay. Codec compatibility depends on your browser. No file is sent for external processing.",
  },
  {
    ext: "mp4",
    name: "Vídeo / Video",
    kind: "MEDIA",
    signature: "ftyp / OFFSET 4",
    description: "Play é opcional. Seu arquivo não.",
    english: "Playback is optional. Your file is not.",
    detail:
      "O player usa controles nativos e não carrega mídia antes de você interagir. Vídeos acima de 25 MB não são abertos no preview.",
    detailEn:
      "The player uses native controls and does not load media before interaction. Videos above 25 MB are not opened in preview.",
  },
  {
    ext: "png",
    name: "Imagens / Images",
    kind: "IMAGE",
    signature: "89 50 4E 47",
    description: "PNG, JPG, WebP, GIF e SVG. Pixels intactos.",
    english: "PNG, JPG, WebP, GIF and SVG. Pixels intact.",
    detail:
      "Imagens são exibidas via URL local do arquivo. SVG nunca é injetado no DOM. Não há redimensionamento nem recompressão no download.",
    detailEn:
      "Images are displayed via a local file URL. SVG is never injected into the DOM. Downloads are not resized or recompressed.",
  },
  {
    ext: "unknown",
    name: "O que vier / Whatever comes",
    kind: "BINARY",
    signature: "?? ?? ?? ??",
    description: "Sem extensão? Sem problema. O download não exige reconhecimento.",
    english: "No extension? No problem. Downloads do not require recognition.",
    detail:
      "A assinatura desconhecida usa um dump hexadecimal limitado. O arquivo não é executado. Escolha um nome seguro e baixe o Blob original.",
    detailEn:
      "Unknown signatures use a bounded hex dump. Files are never executed. Choose a safe name and download the original Blob.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — DWNLD` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — DWNLD` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
