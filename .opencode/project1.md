---
title: "PRD — DWNLD (dwnld.dev)"
version: "1.0.0"
status: "Master Blueprint — Micro ao Macro"
platform: "Android (App Nativo Kotlin) + Web (Astro/React Sandbox)"
language: "pt-BR"
tags:
  - prd
  - awwwards
  - android
  - download-first
  - zero-permission
---

# PRD — DWNLD (`dwnld.dev`)
### *O “Abrir com” que finalmente baixa — Website de Lançamento Nível Awwwards, Sandbox Interativo Client-Side & Arquitetura do App Universal*

| Metadado | Definição |
| :--- | :--- |
| **Versão do Documento** | `1.0.0` (Master Blueprint — Micro ao Macro) |
| **Responsável Técnico/Criativo** | Senior Web/Product Architect (Awwwards & Systems Standard) |
| **Produto** | **DWNLD** — App utilitário *download-first* para todos os formatos + Website editorial/interativo de distribuição |
| **Público-Alvo Primário** | Desenvolvedores, designers, freelancers e *power users* Android que recebem/enviam arquivos via WhatsApp, Telegram e e-mail |
| **Idioma Padrão** | PT-BR (toggle instantâneo para EN-US) |
| **Posicionamento** | *Zero-bloat utility*. Anti-assinatura, 100% offline/client-side, zero coleta de dados |
| **North Star Metric (Site)** | Taxa de ativação do **Sandbox Interativo** + cliques em **Instalar APK / Play Store** (`>= 18%` de visitantes qualificados) |
| **North Star Metric (App)** | **Time-to-Save (TTS):** `< 1.2s` entre o toque em `DWNLD` no menu *Open with* e o arquivo salvo em `/Download/` com integridade confirmada |

---

## 1. Diagnóstico do Problema & Análise do Contexto Visual

A captura de tela enviada sintetiza com precisão cirúrgica o atrito diário:

- **Contexto real observado:** Uma conversa consigo mesmo/equipe no WhatsApp às `21:26`, contendo dois arquivos técnicos em Markdown:
  - `Intenção refinada_ busca de negócios locais para pro...` (`6.9 kB • MD`)
  - `10-alvos-prospeccao-redesign-sp.md` (`9.6 kB • MD`)
- **O gargalo:** O WhatsApp **não oferece botão de download direto** para documentos no app mobile. O toque dispara apenas o *intent* nativo do Android (**"Open with"** com `Just once` / `Always`).
- **O caos atual na folha de opções:** O sistema lista 7 aplicativos desalinhados para um simples `.md`: *AnkiDroid*, *Brave*, *Browser*, *Chrome*, *HTML Viewer*, *M365 Copilot (Word)* e *Quetta*.
- **Por que todos falham:**
  1. Navegadores tentam renderizar a URI `content://` em texto cru ou falham silenciosamente ao salvar.
  2. Visualizadores de documentos forçam abertura em editores pesados, login ou convertem o formato.
  3. Arquivos como `.zip`, `.md`, `.json`, `.xlsx`, `.mp3` e extensões sem MIME type claro caem em `application/octet-stream` — virando beco sem saída.
- **Tese do Produto:** Não construir mais um "leitor bonito". Construir o **receptor universal definitivo** que aparece no topo do menu *Open with*, exibe um botão gigante e inequívoco de **BAIXAR AGORA** no primeiro milissegundo e entrega visualização de código, renderização e navegação de pastas apenas como **extras secundários**.

---

## 2. Alerta de Realidade Técnica (Antes de Escrever a Primeira Linha de Código)

> Como arquiteto sênior, este PRD elimina premissas falsas de plataforma logo na raiz:

1. **Um site/PWA puro NÃO aparece no menu “Open with” do Android.**
   A API `file_handlers` do Manifest Web **não é suportada** no Chrome for Android para PWAs instalados via WebAPK. O site pode atuar como **Web Share Target** (`Compartilhar`), mas *não* substitui o `ACTION_VIEW` (`Abrir com`).
2. **A solução real que integra Site + App sem mentir para o usuário:**
   - **No Android (plataforma principal do problema):** O app distribuído pelo site é um **APK/AAB real** (nativo em **Kotlin** ou wrapper **Trusted Web Activity / TWA** usando `androidx.browser 1.9.0+`, que passou a permitir encaminhar URIs de arquivos de `<intent-filter>` do shell Android para o app web). *Recomendação sênior: app **Kotlin nativo ultra-leve (`< 6 MB`)** para resposta instantânea, abertura em `< 180ms` mesmo em aparelhos modestos e parsing de streams grandes sem crash de WebView.*
   - **No Google Play (Política de Permissões):** Não solicitar `MANAGE_EXTERNAL_STORAGE` (reprovado com frequência na loja). Adotar **Arquitetura Zero-Permission**: gravar diretamente na coleção `MediaStore.Downloads` (Android 10–16+) ou usar `ACTION_CREATE_DOCUMENT` (Storage Access Framework) para escolha de pasta. Zero pop-up intrusivo de permissão.
   - **No iOS (Roadmap Fase 3):** O iOS não possui menu *"Open with"* idêntico ao Android; a equivalência técnica é uma **Share Extension** + integração nativa com o app **Arquivos**.
   - **O papel do Site (foco nível Awwwards deste PRD):** Ser simultaneamente **(a)** a vitrine editorial premiável que dramatiza o problema e vende confiança técnica em segundos, **(b)** um **Sandbox Interativo 100% client-side** onde o dev arrasta qualquer arquivo real (`.md`, `.zip`, `.pdf`, `.xlsx`, `.mp3`, `.mp4`) e testa a UX *Download-First + Inspector* ali mesmo no navegador, e **(c)** o **Hub de Distribuição** (Play Store, APK assinado com checksum SHA-256, F-Droid e GitHub).

---

## 3. Identidade Visual, Direção de Arte & Design System (Awwwards Level)

### 3.1 Conceito Estético: *Industrial Swiss Utility*
Referências de bom gosto: **Teenage Engineering × Linear × Sinalização Ferroviária Suíça**.
**Anti-padrões estritamente proibidos:** zero gradiente roxo/rosa, zero *glassmorphism* genérico de IA, zero blobs 3D flutuantes, zero ilustrações corporativas flat. Tudo respira precisão de instrumento de bancada.

### 3.2 Tokens de Cor (Alto Contraste & Zero Ruído)

```json
{
  "color": {
    "canvas": "#F4F4F0",
    "surface": "#FFFFFF",
    "ink": "#0B0B0C",
    "inkMuted": "#5A5A55",
    "hairline": "#D8D8D0",
    "darkCanvas": "#0B0B0C",
    "darkSurface": "#141416",
    "darkHairline": "#262629",
    "signalDownload": "#00D664",
    "signalDownloadHover": "#00B856",
    "signalFriction": "#FF3B1F",
    "signalWarn": "#FFB800"
  }
}
```

- **Regra de ouro de contraste:** O verde `signalDownload` (`#00D664`) representa **exclusivamente** ações de download, conclusão e integridade (`✓ SALVO`) e **sempre** usa tipografia `#0B0B0C` (contraste `> 9.5:1`, acima de WCAG AAA).
- O vermelho `signalFriction` (`#FF3B1F`) aparece **apenas** para dramatizar o erro do fluxo atual (ex: `content://`, MIME desconhecido, 7 apps errados).

### 3.3 Tipografia & Hierarquia
- **Display & Headings:** `Geist Sans` (pesos 500, 600, 700), tracking apertado `-0.04em` em títulos `clamp(3.2rem, 8.5vw, 8.2rem)`, entrelinha `0.90`.
- **UI & Corpo:** `Geist Sans` (400, 500), corpo confortável `16px–18px`, `max-width: 62ch`.
- **Telemetria, Metadados & Código:** `JetBrains Mono` (400, 500) com `font-variant-numeric: tabular-nums` — usada para tamanhos (`6.9 kB • MD`), headers binários (`50 4B 03 04`), MIME types, hashes SHA-256 e timestamps (`21:26`).

### 3.4 Grid, Espaçamento & Linguagem Visual
- Grid arquitetônico de **12 colunas** em desktop (`max-width: 1440px`, gutters `24px`, margens `32px`), com **hairlines de `1px`** (`--hairline`) visíveis em áreas editoriais, como uma folha técnica de engenharia.
- **Border-radius disciplinado:** `2px` a `4px` em badges técnicos, `8px` em botões utilitários, `16px` apenas no mockup do smartphone/folha *Open with* para evocar fidelidade tátil ao Android.
- **Sound & Haptics (Opcional / Muted by default):** Micro-clique mecânico sintetizado via Web Audio API (`40ms`) no disparo de download + `navigator.vibrate(14)` em dispositivos móveis compatíveis.

---

## 4. Arquitetura de Informação & Sitemap Completo

### 4.1 Website (`/`)
1. `/` — **Home / Experiência Editorial + Sandbox Interativo** (experiência principal candidata a SOTD).
2. `/sandbox` — **Fullscreen File Dropzone** (versão direta sem marketing, útil como bookmark e Web Share Target PWA).
3. `/formatos` — **Índice Programático de Formatos** (SEO técnico para buscas reais):
   - `/formatos/md` (*Como baixar arquivos .md do WhatsApp*)
   - `/formatos/zip`, `/formatos/xlsx`, `/formatos/pdf`, `/formatos/mp3`, `/formatos/json`, `/formatos/apk`, `/formatos/unknown`
4. `/arquitetura` — **Whitepaper Técnico Curto** (`AndroidManifest.xml`, `MediaStore.Downloads` zero-permission, Magic Bytes Sniffer, modelo de segurança).
5. `/download` — **Hub de Distribuição & Verificação** (Google Play, APK direto assinado, F-Droid, changelog, checksums SHA-256, QR Code).
6. `/privacidade` — Manifesto curto e legível em 30 segundos ("Zero servers. Zero telemetry. Open Audit.").

---

## 5. Blueprint Seção por Seção do Website (Do Macro ao Micro)

### S00 — Preloader Cinético (Ultra-curto: `<= 650ms`)
- Exibe apenas na primeira visita (`sessionStorage`), **nunca** bloqueia SSR/LCP.
- Um contador monospace simula o handshake de um arquivo chegando (`content://media/item/094 → 100%`) e desliza a cortina vertical revelando o Hero.

### S01 — Header Fixo Minimalista (`height: 64px`)
- **Esquerda:** Logotipo tipográfico **`DWNLD.`** com pequeno indicador status dot em `#00D664`.
- **Centro (Desktop):** `Sandbox` · `Formatos` · `Arquitetura` · `Changelog`.
- **Direita:** Toggle `PT | EN` + botão primário compacto em `#00D664`: **`↓ Baixar App`**.
- **Comportamento no scroll:** Transparente no topo; após `40px`, aplica fundo sólido translúcido `#F4F4F0/92` com `backdrop-blur(8px)` e borda inferior `1px solid #D8D8D0`.

### S02 — Hero: A Metamorfose do “Open with” *(Assinatura Awwwards)*
- **Layout Desktop (Assimétrico 55/45 — 100svh):**
  - **Coluna Esquerda:**
    - Eyebrow monospace: `[ ANDROID / ALL-FORMATS / ZERO-PERMISSION ]`
    - Headline monumental: **`Chega de abrir. Agora é só baixar.`**
    - Subtítulo direto (2 linhas): *O WhatsApp te joga num beco sem saída com 7 apps errados. O DWNLD vira sua opção universal de “Abrir com” — com download real no primeiro toque.*
    - CTAs:
      - Primário (`#00D664`, magnético): **`↓ Instalar no Android (v1.0 • 4.8 MB)`**
      - Secundário (outline `1px`): **`Testar no navegador →`** (rola suavemente para o Sandbox com o arquivo `.md` já carregado).
    - Micro-prova abaixo: `Sem anúncios • Sem conta • Funciona offline • Zero permissões invasivas`
  - **Coluna Direita (Interactive Artifact):**
    - Recriação hiper-nítida e tátil do cenário real do screenshot: duas bolhas de mensagem estilo mensageiro contendo `intencao-refinada.md (6.9 kB)` e `10-alvos-prospeccao-redesign-sp.md (9.6 kB)` às `21:26`, sobrepostas pela folha **"Open with"**.
    - *Estado A (Default / Antes):* 7 ícones esquemáticos minimalistas (sem violar trademarks — identificados por função: `Flashcards`, `Browser A`, `Browser B`, `Browser C`, `HTML Legacy`, `Office Suite`, `WebView`). Um badge sutil em `#FF3B1F` pisca: `0 opções de download direto`.
    - *Interação (Clique em toggle "Com DWNLD" ou Scroll de 15%):* Os 7 apps se dispersam com física spring; o ícone **`DWNLD`** assume o centro; a folha se expande suavemente exibindo **`↓ SALVAR EM /DOWNLOAD/`** ocupando 65% da área visual + duas abas discretas abaixo (`{ } Texto`, `👁 Preview`).
    - **Easter egg funcional:** Clicar no botão verde dentro da simulação do Hero **baixa de verdade** um arquivo `dwnld-sample-prospeccao.md` no dispositivo do visitante, mudando o status para `✓ SALVO EM 0.04s`.

### S03 — Faixa de Choque (Marquee Técnico Horizontal)
- Faixa escura `#0B0B0C` de `56px` em scroll infinito lento (pausa no hover) alternando formatos reais e magic bytes:
  `MD • 6.9 kB` · `ZIP • PK 03 04` · `PDF • %PDF-` · `XLSX • OOXML` · `MP3 • ID3v2` · `MP4 • ftyp` · `JSON • UTF-8` · `CSV • RFC-4180` · `APK • ANDROID` · `OCTET-STREAM • RESCUED`.

### S04 — Sandbox Interativo Client-Side *(Prova Real do Produto)*
Seção central em canvas `#FFFFFF` com borda `1px` arquitetônica, onde o visitante experimenta o cérebro do app **sem instalar nada e sem subir nenhum byte para servidores**.

- **Barra Superior do Sandbox:**
  - `Drag & Drop Zone` ou botão `Escolher arquivo/pasta` (`<input type="file" webkitdirectory>` opcional para pastas).
  - **5 Presets clicáveis de 1 toque** (para quem não quer buscar arquivo agora): `10-alvos-sp.md`, `relatorio.xlsx`, `bundle-assets.zip`, `podcast-demo.mp3`, `spec-api.pdf`.
- **Hierarquia Rígida (espelhando 100% a regra do produto):**
  - **Bloco Principal (Dominante — topo, fixo, sempre visível):**
    - Ícone de extensão tipográfico, nome real editável antes de salvar (higienizado), tamanho em bytes exatos, MIME informado vs. **Tipo real detectado por Magic Bytes**, timestamp e **HEX Preview dos primeiros 16 bytes**.
    - **CTA Gigante (`height: 64px`, largura total, `#00D664`):** **`↓ BAIXAR CÓPIA ORIGINAL (nome-do-arquivo.ext)`** + botão secundário compacto **`Copiar URI/Hash SHA-256`**.
  - **Bloco Secundário ("Extras — Inspecionar antes de salvar"):**
    Abas com `View Transitions`:
    1. **`Código / Texto Raw`:** Renderiza UTF-8/UTF-16 com numeração de linha, *syntax highlight* (`Prism`/`Shiki` lazy-loaded), busca `Ctrl+F` interna e toggle *Word Wrap*. Para binários puros, exibe **Hex Dump** limpo.
    2. **`Resultado / Preview`:** Renderização fiel e **em sandbox seguro**:
       - `.md` → Markdown GFM renderizado (`marked` + `DOMPurify` estrito)
       - `.pdf` → Visualizador paginado leve (`pdf.js` lazy)
       - `.xlsx` / `.csv` → Tabela virtualizada com troca de abas e filtro (`SheetJS` lazy)
       - `.zip` → Explorador de árvore de pastas/arquivos internos **com botão de download individual por item** (`fflate`)
       - `.mp3` / `.wav` / `.ogg` → Player minimalista com forma de onda (Web Audio API) e controle de velocidade
       - `.mp4` / `.webm` → Player HTML5 nativo com frame-scrubbing
       - `.png` / `.jpg` / `.webp` / `.svg` → Lightbox com grid de transparência (SVGs sempre via `<img src="blob:">` ou iframe sandboxed **nunca** injetados no DOM).
    3. **`Metadados & Raio-X`:** MIME spoof check, encoding, hash SHA-256 (Web Crypto API), dimensões/duração, integridade da assinatura.
- **Badge permanente de privacidade no rodapé do Sandbox:** `● Processado localmente na memória RAM do navegador. Zero upload. Aba offline-ready.`

### S05 — Grade de Hierarquia de Funcionalidades (“100% Download First”)
Seção editorial com proporção visual explícita (**70/30** — provando visualmente o foco):

- **Coluna 70% (Bloco Hero em `#0B0B0C`):** **“01. O Botão que Sempre Funciona.”** Detalha:
  - Resgate de arquivos de `content://` truncados ou com extensão perdida.
  - Preservação fiel de acentuação UTF-8 (`Intenção refinada_...`) + prevenção automática de colisão (`arquivo (1).md`).
  - Destino real visível (`/Download/` ou pasta escolhida via SAF), com botão **"Abrir pasta de destino"** e **"Desfazer/Compartilhar"**.
  - Funciona para *qualquer* extensão — mesmo `.env`, `.bak`, `.sql`, `.har`, `.psd` ou arquivos sem extensão.
- **Coluna 30% (3 cards compactos empilhados em `#F4F4F0`):** **“02. Extras (só quando você quer).”**
  - *Ver Escrita:* Texto cru, JSON formatado, código com syntax highlight, Hex Dump.
  - *Ver Resultado:* PDF, Markdown, planilhas, áudio, vídeo e imagens.
  - *Abrir Pastas & ZIPs:* Navegação SAF e inspeção de arquivos compactados sem extrair lixo no celular.

### S06 — Raio-X Técnico (Scroll-Linked Story em 4 Passos)
Experiência horizontal/sticky em desktop (vertical em mobile) para gerar autoridade máxima entre devs (e jurados do Awwwards):

1. **01 / Captura Universal (`ACTION_VIEW` & `ACTION_SEND`):** Mostra o trecho real de `<intent-filter>` `*/*` + `content` scheme sem roubar foco do que o usuário não quer.
2. **02 / Farejador de Magic Bytes:** Animação de um byte stream (`50 4B 03 04 14 00...`) provando por que um `.xlsx` enviado sem extensão pelo WhatsApp ainda é salvo como `.xlsx`, e não como `.bin`.
3. **03 / Pipe Zero-Permission (`MediaStore.Downloads`):** Diagrama esquemático limpo comparando o modelo antigo (`READ/WRITE_EXTERNAL_STORAGE` negado) vs. gravação direta segura no Android 10–16+.
4. **04 / Sandbox Isolado de Leitura:** Como o app abre um `.html` ou `.svg` recebido de desconhecidos sem jamais executar JavaScript malicioso.

### S07 — Comparativo Honesto (Por que não usar só um Gerenciador de Arquivos ou o Chrome?)
Tabela brutalista minimalista (4 colunas: *Navegador*, *File Manager comum*, *Visualizador de PDF/Office*, **`DWNLD`**) comparando:

- Aparece no *"Open with"* para `.md` / `.zip` / desconhecidos
- Botão Download visível em 0 toques de navegação
- Preserva nome e extensão via Magic Bytes
- Zero anúncios / Zero telemetria / Zero login
- Tamanho do app (`< 6 MB` vs `45–180 MB`)
- Tempo até salvar (`< 1.2s` vs `6–15s`)

### S08 — Hub de Distribuição & Verificação (Escuro `#0B0B0C`)
- Grid com 3 opções claras (com **QR Code SVG dinâmico** no desktop para apontar a câmera do celular na hora):
  1. **Google Play** (Recomendado — atualizações automáticas)
  2. **APK Direto (GitHub Release)** — com `SHA-256` copiável em 1 clique e selo de assinatura reproduzível
  3. **F-Droid / Código-fonte** (ou lista de espera iOS Share Extension)
- Mini-guia visual de 3 passos ("Como tornar o DWNLD seu atalho sem perder flexibilidade"): usar **"Just once"** para arquivos casuais ou **"Always"** e deixar o próprio DWNLD redirecionar para outros apps via botão *"Abrir com outro app"*.

### S09 — FAQ Técnica Direta (Accordion com `grid-template-rows` animation)
Perguntas reais que todo dev vai fazer:

- *“Por que não é só um site/PWA?”* (explicação honesta sobre `file_handlers` não funcionar em WebAPK no Android)
- *“Precisa de permissão de Acesso a Todos os Arquivos?”* (Não — `MediaStore.Downloads` + SAF)
- *“Se eu marcar ‘Always’, fico preso no DWNLD?”* (Não — há ação 1-toque *"Encaminhar para outro app"* e atalho de reset)
- *“Meus arquivos saem do celular?”* (Nunca — zero rede/permissão `INTERNET` removida do APK core!)
- *“Funciona com arquivos de 500 MB ou 2 GB?”* (Sim — streaming em chunks de 64 KB via `ContentResolver.openInputStream`, nunca carrega o arquivo inteiro na RAM)
- *“E para iPhone (iOS)?”* (Web Sandbox funciona já; Share Extension nativa na Fase 3)

### S10 — Footer Brutalista de Encerramento
- Wordmark gigante `DWNLD.` ocupando 100% da largura da tela (`vw`), cortado sutilmente na base.
- Links de utilidade em 3 colunas: Produto, Desenvolvedores (GitHub, Manifesto de Segurança, `Intent Filter`), Legal/Privacidade.
- Linha final em monospace: `FEITO NO BRASIL • ZERO TRACKERS • v1.0.0` + `Voltar ao topo ↑`.

---

## 6. Especificação Funcional do App (O Produto Distribuído pelo Site)

### 6.1 Fluxo Principal — *Zero-Friction Download*
1. Usuário toca em qualquer arquivo no WhatsApp/Telegram/E-mail → escolhe **`DWNLD`** no menu *"Open with"*.
2. **Cold start alvo:** `<= 180ms` (Activity leve dedicada, sem Splash Screen).
3. Tela principal abre em **formato Half/Full Bottom Sheet expandida** (evocando continuidade nativa sobre o app de origem):
   - Cabeçalho: ícone da extensão detectada + nome completo do arquivo + tamanho + origem detectada + indicador de integridade.
   - **Ação Primária (56–64dp de altura, `#00D664`):** **`BAIXAR AGORA`** (salva imediatamente em `/Download/` ou pasta padrão configurada).
   - **Ações Rápidas em linha (compactas):** `Salvar em...` (dispara SAF `ACTION_CREATE_DOCUMENT`), `Compartilhar`, `Abrir em outro app`.
   - **Módulo Expansível Inferior (Extras):** `Ver Código` | `Preview` | `Conteúdo/Pasta`.
4. **Feedback imediato de conclusão:** Haptic leve + transição da barra de progresso real (streaming de bytes) → Estado `✓ SALVO EM /Download/10-alvos-sp.md` com dois botões: **`Abrir pasta`** e **`Fechar`** (ou auto-close opcional em 1.5s para usuários *power*).
5. **Preferência "Auto-Save Mode" (Opcional nas configs):** Para devs no modo ultra-rápido, abrir pelo DWNLD salva automaticamente em `/Download/` em `< 300ms` e já exibe o preview/toast com opção `Desfazer`.

### 6.2 Resolução de Nomes, MIME Types & Magic Bytes
Ordem determinística para **nunca** salvar `item_29384.bin` sem motivo:

1. Consultar `OpenableColumns.DISPLAY_NAME` no `ContentResolver`.
2. Sanitizar caracteres proibidos (`/\:*?"<>|`, controle ASCII, null bytes) preservando UTF-8/acentos.
3. Ler os primeiros `512 bytes` via `BufferedInputStream` para **Magic Bytes Sniffing**:
   - `PK\x03\x04` → inspecionar entradas internas: `[Content_Types].xml` + `xl/` = `.xlsx`; `word/` = `.docx`; `ppt/` = `.pptx`; `AndroidManifest.xml` = `.apk`; padrão = `.zip`.
   - `%PDF-` → `.pdf`
   - `ID3` ou `\xFF\xFB`/`\xFF\xF3` → `.mp3`
   - `ftyp` (offset 4) → `.mp4` / `.m4a` / `.mov`
   - `\x89PNG\r\n\x1A\n` → `.png`
   - `RIFF...WEBP` → `.webp` / `WAVE` → `.wav`
   - UTF-8 válido sem null bytes → usar extensão original (`.md`, `.json`, `.csv`, `.txt`, `.sql`, `.ts`, etc.) ou `.txt` como último fallback.
4. Verificar `ContentResolver.getType(uri)` apenas como pista secundária (pois o WhatsApp frequentemente reporta errado).
5. **Resolução de colisão:** Se `relatorio.pdf` já existir, salvar automaticamente como `relatorio (1).pdf` (via lógica de `MediaStore` ou checagem prévia), com aviso discreto permitindo sobrescrever ou renomear.

### 6.3 Matriz de Visualizadores Secundários (Extras — Carregamento Sob Demanda)

| Categoria | Formatos | Motor "Ver Escrita" | Motor "Ver Resultado" |
| :--- | :--- | :--- | :--- |
| **Markdown & Texto** | `.md`, `.txt`, `.log`, `.env`, `.csv`, `.tsv` | Editor read-only rápido + line numbers + search | Render Markdown GFM (Markwon no Android / `marked` + `DOMPurify` no Web) |
| **Código & Dados** | `.json`, `.xml`, `.yaml`, `.js`, `.ts`, `.py`, `.sql`, `.html`, `.css` | Pretty-print + syntax highlight + toggle minify | `.html` em sandbox **sem JS**; `.json` em árvore colapsável |
| **Planilhas** | `.xlsx`, `.xls`, `.csv`, `.ods` | Texto cru / CSV preview | Tabela paginada read-only com troca de abas |
| **Documentos** | `.pdf` | Extração de texto plano (quando existir camada de texto) | `PdfRenderer` nativo (Android) / `pdf.js` (Web) |
| **Compactados** | `.zip`, `.tar`, `.gz`, `.7z` | Lista de entradas + tamanhos + taxa de compressão | Navegador de pastas interno com **extrair/baixar 1 item** |
| **Áudio & Vídeo** | `.mp3`, `.wav`, `.ogg`, `.m4a`, `.mp4`, `.webm`, `.mkv` | Metadados / ID3 tags / codec info | Media3 ExoPlayer (Android) / HTML5 Player (Web) |
| **Imagens** | `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.svg` | EXIF / SVG XML source | ImageView zoomável (`svg` rasterizado com segurança) |
| **Binários desconhecidos** | `.bin`, `.dat`, `.bak`, sem extensão | **Hex Dump** (primeiros 64 KB em páginas) | Info de entropia + download garantido |

### 6.4 Navegador de Arquivos & Pastas (Recurso Extra Integrado)
- Acesso a partir do ícone principal do app (quando o usuário abre o DWNLD direto da gaveta, sem vir de um *"Open with"*):
  - **Recentes Salvos pelo DWNLD** (histórico 100% local via Room/SQLite — abre, compartilha, deleta, renomeia).
  - **Abrir Arquivo Avulso** (`ACTION_OPEN_DOCUMENT`).
  - **Abrir Pasta** (`ACTION_OPEN_DOCUMENT_TREE` — SAF) respeitando a limitação de segurança do Android 11+ (que bloqueia selecionar a raiz `/Download` inteira, mas permite subpastas e outros diretórios).

---

## 7. Coreografia de Motion & Interação (Critério Awwwards)

- **Biblioteca Web:** `framer-motion` (componentes interativos e layout springs) + `Lenis` (scroll suave sutil, desativado automaticamente em touch devices para manter fluidez nativa).
- **Curva assinatura:** `[0.22, 1, 0.36, 1]` (rápida na saída, assentamento mecânico preciso, sem *bounce* infantil).
- **Propriedades animadas:** Exclusivamente GPU-composited (`transform`, `opacity`, `clip-path`). Zero animação de `width`, `height` ou `top/left` fora de `layout` FLIP.
- **Coreografias-chave:**
  1. Hero *Open with* dispersão spring em 420ms.
  2. Botão magnético com raio de atração `14px` apenas em ponteiros `fine` (`@media (pointer: fine)`).
  3. Scroll scrubbing nas etapas `01 → 04` do Raio-X Técnico (`useScroll` + `useTransform`).
  4. `document.startViewTransition` (com fallback instantâneo) na troca entre abas do Sandbox (`Código` ↔ `Preview` ↔ `Raio-X`).
- **Acessibilidade:** Respeito estrito a `@media (prefers-reduced-motion: reduce)` desligando Lenis, marquee contínuo e transformações de scroll.

---

## 8. Arquitetura Técnica, Stack & Orçamento de Performance

### 8.1 Website & Web Sandbox
- **Framework:** **Next.js (App Router)** ou **Astro + React Islands** *(Recomendação sênior para Awwwards + SEO + ultra-leveza: **Astro 5** com ilhas React/TS apenas no Hero interativo, Sandbox e X-Ray — entrega HTML quase zero-JS fora das ilhas!)*.
- **Estilo:** Tailwind CSS v4 + CSS custom properties dos tokens.
- **Bibliotecas do Sandbox (100% Dynamic Import — zero peso no initial load!):**
  - `fflate` (ZIP ultra-rápido, `< 10 KB` gzip)
  - `marked` + `dompurify` (Markdown seguro)
  - `shiki` (apenas linguagens mais usadas sob demanda)
  - `xlsx` (SheetJS via import dinâmico ao abrir planilha)
  - `pdfjs-dist` (worker separado carregado apenas ao abrir PDF)
- **Web Share Target (Bonus PWA):** `manifest.webmanifest` configurado para receber `ACTION_SEND` em navegadores compatíveis (deixando claro na UI que `ACTION_VIEW` *"Open with"* é exclusivo do app Android).
- **Orçamento de Performance (Budget):**
  - LCP `<= 1.6s` (4G rápido) / `<= 2.2s` (Mobile 4G)
  - CLS `<= 0.02`
  - INP `<= 120ms`
  - Bundle JS inicial da Home (antes de interagir com Sandbox): `<= 110 KB` gzip
  - Lighthouse: `Performance >= 96`, `Accessibility 100`, `Best Practices 100`, `SEO 100`

### 8.2 App Android (Produto Distribuído)
- **Stack Recomendada:** **Kotlin + Jetpack Compose + Material 3 (custom theme alinhado ao Design System)**.
- **Por que NÃO TWA neste caso?** Embora `androidx.browser 1.9.0` permita passar URIs de arquivo para TWA, um app Kotlin nativo garante:
  - Cold start `< 180ms` (vs `> 800ms` da WebView/TWA)
  - Zero permissão `INTERNET` no `AndroidManifest.xml` (prova criptográfica/auditável de privacidade máxima!)
  - Streaming direto de arquivos gigantes (`> 1 GB`) via `ContentResolver` + `MediaStore.Downloads` com uso mínimo de RAM
  - Tamanho final do APK `~4.8 MB` (com R8/ProGuard + shrinkResources).
- **Configuração Crítica do `AndroidManifest.xml` (Snippet de Referência):**

```xml
<!-- Zero permissão INTERNET: prova técnica de 100% offline -->
<!-- Zero WRITE_EXTERNAL_STORAGE / MANAGE_EXTERNAL_STORAGE em API 29+ -->
<uses-permission
    android:name="android.permission.WRITE_EXTERNAL_STORAGE"
    android:maxSdkVersion="28" />

<activity
    android:name=".ui.ReceiverActivity"
    android:exported="true"
    android:launchMode="singleTask"
    android:theme="@style/Theme.DWNLD.Sheet">

    <!-- Abrir com (ACTION_VIEW) para QUALQUER formato via content:// -->
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data android:scheme="content" />
        <data android:mimeType="*/*" />
    </intent-filter>

    <!-- Fallback para URIs sem MIME type informado -->
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <data android:scheme="content" />
    </intent-filter>

    <!-- Compartilhar 1 ou múltiplos arquivos (WhatsApp / Telegram) -->
    <intent-filter>
        <action android:name="android.intent.action.SEND" />
        <category android:name="android.intent.category.DEFAULT" />
        <data android:mimeType="*/*" />
    </intent-filter>
    <intent-filter>
        <action android:name="android.intent.action.SEND_MULTIPLE" />
        <category android:name="android.intent.category.DEFAULT" />
        <data android:mimeType="*/*" />
    </intent-filter>
</activity>
```

> Nota técnica: no `MediaStore.Downloads`, usar `IS_PENDING = 1` durante a escrita em streaming e alternar para `IS_PENDING = 0` ao finalizar — garante que nenhum arquivo corrompido/incompleto apareça no gerenciador de arquivos caso o app seja encerrado no meio.

---

## 9. SEO, OpenGraph, Acessibilidade & Analytics

- **SEO Técnico:** Schema `SoftwareApplication` + `FAQPage` em JSON-LD; páginas `/formatos/[ext]` geradas estaticamente (SSG) atacando cauda longa de dor real (ex: *"como baixar arquivo md do whatsapp android"*, *"abrir arquivo zip whatsapp sem perder nome"*).
- **OpenGraph Dinâmico:** Cards `1200×630` em estilo suíço (`#0B0B0C` + botão verde `#00D664` + extensão em destaque), prontos para compartilhar no X, Reddit (`/r/androidapps`, `/r/brdev`) e grupos de dev.
- **Acessibilidade (WCAG AA/AAA):** Skip link, navegação 100% por teclado no Sandbox e accordions, `aria-live="polite"` para anunciar `"Arquivo salvo com sucesso"`, foco visível (`outline: 2px solid #0B0B0C; outline-offset: 2px`), contraste mínimo `>= 4.5:1` em todos os estados.
- **Analytics (Privacidade Estreita):** **Plausible** ou **Umami** self-hosted (zero cookies, zero banner irritante de GDPR/LGPD). Eventos trackados: `hero_demo_download`, `sandbox_file_dropped` *(apenas extensão, jamais nome/conteúdo!)*, `sandbox_tab_switch`, `cta_apk_click`, `cta_playstore_click`, `checksum_copied`.

---

## 10. Matriz de Segurança, Riscos & Edge Cases

| Cenário / Ameaça | Impacto | Mitigação Obrigatória |
| :--- | :--- | :--- |
| **XSS ao pré-visualizar `.html`, `.svg` ou `.md` malicioso** | Alto | No Web: `DOMPurify` estrito em MD; `.html` em `<iframe sandbox="">` (zero script); `.svg` via `<img>` blob URL. No Android: desabilitar JS em qualquer WebView de preview e impedir acesso a `file://`. |
| **ZIP Bomb (arquivo de 100 KB que expande para 50 GB)** | Alto | Limitar tamanho máximo de inspeção em RAM no Sandbox Web (`25 MB` para extração/preview; download da cópia original continua streaming/blob direto). No Android, nunca descompactar automaticamente; ler apenas central directory e abortar se razão de compressão exceder `100:1`. |
| **Arquivo grande (`> 500 MB` vídeo/backup)** | Médio | Android usa cópia streaming em buffer `64 KB` com `Dispatchers.IO` e notificação foreground para transferências `> 10s`. Preview é opcional/desabilitado para evitar OOM. |
| **Arquivo truncado / WhatsApp ainda baixando** | Médio | Verificar `OpenableColumns.SIZE`, validar bytes lidos e usar `IS_PENDING = 1/0` no `MediaStore.Downloads`; se falhar, deletar entrada órfã e mostrar erro explícito com botão `Tentar novamente`. |
| **Usuário marca “Always” e se arrepende** | Médio | Botão sempre acessível *"Abrir em outro app"* no sheet + instrução 1-toque para abrir `Settings.ACTION_APPLICATION_DETAILS_SETTINGS` e limpar padrões. |
| **Falha no `ACTION_VIEW` para extensões bizarras no Android 14–16** | Alto | Testar em matriz real (Samsung OneUI, Xiaomi HyperOS, Motorola, Pixel Stock) — fabricantes customizam o *ResolverActivity*. Cobrir `ACTION_SEND` e `ACTION_SEND_MULTIPLE` como rota paralela infalível. |
| **Google Play rejeitar permissão** | Alto | Zero `MANAGE_EXTERNAL_STORAGE`, zero `READ_MEDIA_*` desnecessário no MVP (tudo entra por URI concedida temporariamente via `Intent` ou SAF). |
| **Path Traversal em nomes de ZIP (`../../etc/passwd`)** | Alto | Sanitizar e normalizar cada entrada do ZIP verificando `canonicalPath.startsWith(targetDir)` antes de extrair qualquer arquivo individual. |

---

## 11. Roadmap de Entrega & Critérios de Aceite (QA)

### Fase 0 — Validação Rápida (Semana 1)
- Protótipo Figma/código do Hero *Open with* + protótipo Kotlin mínimo que recebe `.md`, `.zip`, `.pdf` do WhatsApp e salva em `MediaStore.Downloads` com `IS_PENDING`.

### Fase 1 — MVP Completo (Semanas 2–4)
- **App Android v1.0:** `ACTION_VIEW` + `ACTION_SEND` + `ACTION_SEND_MULTIPLE`, Magic Bytes Sniffer, gravação zero-permission em `/Download/`, botão `Salvar em...` (SAF), `Abrir com outro app`, histórico local, preview básico (`.md`, `.txt`, `.json`, imagens, PDF, áudio/vídeo e lista ZIP).
- **Website v1.0:** Todas as seções S00–S10, Sandbox client-side funcionando para `.md`, `.zip`, `.pdf`, `.xlsx`, `.mp3`, `.mp4` e binários, páginas `/formatos`, distribuição APK + SHA-256 + QR Code.

### Fase 2 — Power User & Qualidade Editorial (Semanas 5–6)
- Submissão ao Google Play & F-Droid; submissão do site ao **Awwwards / CSSDA / Godly**.
- No App: **Auto-Save Mode**, extração seletiva de pastas/ZIPs, comparador de hash, suporte a tema escuro automático, tradução EN-US completa.

### Fase 3 — Expansão Ecossistema (Semanas 7–10)
- **iOS Share Extension** nativa (Swift/SwiftUI) + app macOS/Windows opcional de bandeja.

### Critérios de Aceite (Checklist de Pronto)
- [ ] **CA-01:** Ao tocar em um arquivo `.md`, `.zip`, `.xlsx`, `.pdf`, `.mp3` e `.bin` no WhatsApp em Android 10–16, **`DWNLD`** aparece na lista *Open with* / *Share*.
- [ ] **CA-02:** Em `<= 1` toque dentro do app, o arquivo é salvo integralmente em `/Download/` com nome UTF-8 preservado, extensão correta e zero permissão pop-up solicitada.
- [ ] **CA-03:** Um arquivo renomeado propositalmente de `planilha.xlsx` para `arquivo.bin` é identificado pelos Magic Bytes e sugere salvar com `.xlsx`.
- [ ] **CA-04:** No website, arrastar um `.md` contendo `<script>alert(1)</script>` renderiza o Markdown com segurança **zero XSS** e permite baixar a cópia original byte-por-byte idêntica.
- [ ] **CA-05:** Lighthouse mobile e desktop atingem `>= 96` Performance e `100` Acessibilidade, com Zero CLS e respeito completo a `prefers-reduced-motion`.
- [ ] **CA-06:** O APK de release não possui a permissão `android.permission.INTERNET` no manifesto final inspecionado via `aapt dump permissions`.
- [ ] **CA-07:** O arquivo `.md` de teste do Hero faz download real no navegador com feedback visual `✓ SALVO` em menos de `150ms`.

---

## 12. Prompt de Handoff Direto (Para Iniciar a Implementação)

> Inicialize um projeto Astro 5 + React + TypeScript + Tailwind v4 + Framer Motion + Lenis seguindo estritamente o PRD **DWNLD v1.0**. Comece configurando os tokens CSS (`#F4F4F0`, `#0B0B0C`, `#00D664`, `#FF3B1F`, fontes `Geist Sans` e `JetBrains Mono` com `tabular-nums`), construa o Header minimalista, o Hero com a simulação interativa do menu ‘Open with’ (inspirado na tela de arquivos `.md` do WhatsApp com download real de exemplo), e o Sandbox client-side 100% offline com `fflate`, `marked` + `DOMPurify` (e lazy imports para `xlsx` e `pdfjs-dist`), priorizando visualmente o botão gigante **BAIXAR CÓPIA ORIGINAL** acima das abas secundárias de leitura/preview. Zero gradientes roxos, zero upload para servidor, Lighthouse >= 96.