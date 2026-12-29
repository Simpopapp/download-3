# PRD técnico — DWNLD web v1

## Fonte de verdade
- Escopo: `.opencode/project1.md`, versão 1.0.0.
- O planejamento existente descreve DWNLD e sua experiência download-first.
- A leitura inicial confirmou uma página vazia e dois pilares com `null`.
- Este PRD adapta o COMO ao TanStack Start obrigatório sem alterar a intenção.
- O monitor não será ativado. OpenCode não produz tarefas deste remix.

## Decisões de plataforma
- React 19 + TypeScript + TanStack Start; não instalar Astro ou Next.js.
- Processamento de arquivos exclusivamente em eventos e efeitos do navegador.
- Sem contas, tabelas, uploads, telemetria personalizada ou APIs externas para arquivos.
- Um site não implementa ACTION_VIEW do Android.
- Não publicar nem fabricar APK, assinatura, checksum ou links de lojas.
- O projeto permite adicionar Expo; um runtime Kotlin não é uma opção integrada.
- A integração Android nativa fica bloqueada por artefato assinado e validação em dispositivo.
- A distribuição web distingue funcionalidades disponíveis de produto Android planejado.
- Não afirmar que o destino do download é /Download/: o navegador escolhe.
- Não afirmar download concluído no dispositivo: informar download iniciado.
- Não prometer funcionamento offline do site sem service worker validado.

## Direção visual
- Industrial Swiss Utility: fundo #F4F4F0, tinta #0B0B0C e sinal #00D664.
- Verde identifica exclusivamente download, integridade e status positivo.
- Vermelho identifica fricção ou erro; nunca decoração gratuita.
- Geist Sans para leitura; JetBrains Mono para metadados.
- Cabeçalhos amplos, grids assimétricos, hairlines e superfícies sólidas.
- Sem gradientes roxos, glassmorphism ou fotografias genéricas.
- Artefato principal feito de interface interativa, não imagem-placeholder.
- Mobile reorganiza duas colunas para uma sem reduzir ações abaixo de 44px.
- Animações de entrada curtas; nenhuma rotação automática necessária.
- Respeitar prefers-reduced-motion e foco de teclado.

## Contratos compartilhados
- Shell compartilhado no __root com navegação, idioma e rodapé.
- Idioma e aba do inspector em parâmetros opcionais da URL.
- Metadados e título próprios por rota.
- Lib de arquivos pura separa sniffing, sanitização, bounds e geração de exemplos.
- Sandbox compartilha implementação entre / e /sandbox.
- Formatos indexados por lista fixa, sem coleção crescente em código.
- Exemplos são explicitamente demonstrativos; não arquivos do negócio.
- Download preserva Blob original; renomear nunca muda conteúdo.
- Nenhum conteúdo escolhido é serializado para o servidor.

## Política de inspeção
- Ler no máximo 64 KiB para texto e dump inicial.
- Hash completo apenas até 25 MiB; arquivos maiores continuam baixáveis.
- ZIP: validar central directory antes de descompactar.
- ZIP: limitar tamanho total expandido a 25 MiB.
- ZIP: rejeitar razão de expansão superior a 100:1.
- ZIP: bloquear nomes absolutos, segmentos .. e caminho Windows.
- ZIP: não descompactar automaticamente ao carregar a página.
- Markdown sanitizado por DOMPurify com perfil HTML.
- HTML em iframe sandbox vazio sem scripts nem navegação.
- SVG via imagem blob, jamais innerHTML.
- PDF lazy-load em componente isolado, worker da mesma versão instalada.
- XLSX lazy-load de parser atualizado, limitar linhas e células renderizadas.
- Media player sem autoplay e preload none.
- Revogar URLs de preview no cleanup.
- URL de download revogada com atraso para não interromper transferência.
- Erros de parser mostrados mantendo download do original.

## Fase 01 — Fundação

Objetivo: Tokens, shell, rotas, manifesto de capacidades.

### Requisito 01.01
- Comportamento: Definir tokens semânticos de fundo, borda, texto e ação.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.02
- Comportamento: Aplicar tipografia com fallback estável.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.03
- Comportamento: Substituir o placeholder inicial na mesma entrega.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.04
- Comportamento: Preservar Outlet e QueryClientProvider.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.05
- Comportamento: Criar favicon coerente com a seta de download.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.06
- Comportamento: Criar navegação desktop e móvel.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.07
- Comportamento: Manter links internos no TanStack Router.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.08
- Comportamento: Oferecer skip link para conteúdo principal.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.09
- Comportamento: Aplicar lang pt-BR por padrão.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.10
- Comportamento: Persistir idioma na URL, não em storage.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.11
- Comportamento: Implementar toggle PT e EN funcional.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.12
- Comportamento: Adicionar título e descrição por página.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.13
- Comportamento: Evitar claims de APK disponível.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.14
- Comportamento: Reservar espaço para mockup sem CLS.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 01.15
- Comportamento: Centralizar os limites de inspeção.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 02 — Editorial

Objetivo: Home com demonstração funcional.

### Requisito 02.01
- Comportamento: Exibir título monumental em português.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.02
- Comportamento: Separar explicação do produto e artefato interativo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.03
- Comportamento: Recriar arquivo recebido com nome legível.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.04
- Comportamento: Simular menu Abrir com sem marcas de terceiros.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.05
- Comportamento: Oferecer alternância Antes e Com DWNLD.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.06
- Comportamento: Baixar exemplo real a partir do mockup.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.07
- Comportamento: Diferenciar demonstração web e Android.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.08
- Comportamento: Mostrar faixa de formatos sem autoplay.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.09
- Comportamento: Adicionar seção Download First 70/30.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.10
- Comportamento: Adicionar fluxo técnico em quatro etapas.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.11
- Comportamento: Adicionar comparativo honesto da experiência.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.12
- Comportamento: Adicionar FAQ com details acessível.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.13
- Comportamento: Encerrar com CTA para sandbox.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.14
- Comportamento: Oferecer link para distribuição informativa.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 02.15
- Comportamento: Traduzir conteúdo editorial PT/EN.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 03 — Arquivos

Objetivo: Pipeline puro e download original.

### Requisito 03.01
- Comportamento: Criar downloadBlob para Blob existente.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.02
- Comportamento: Preservar bytes originais sem reencode.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.03
- Comportamento: Sanitizar nome mantendo acentos.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.04
- Comportamento: Bloquear separadores de diretório.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.05
- Comportamento: Remover controles e bytes nulos do nome.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.06
- Comportamento: Usar fallback arquivo sem nome utilizável.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.07
- Comportamento: Detectar assinaturas antes do MIME declarado.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.08
- Comportamento: Identificar PDF por %PDF-.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.09
- Comportamento: Identificar PNG pela assinatura completa.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.10
- Comportamento: Identificar ZIP por cabeçalho local.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.11
- Comportamento: Identificar MP3 por ID3 ou frame sync.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.12
- Comportamento: Identificar MP4 por ftyp no offset quatro.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.13
- Comportamento: Reconhecer texto UTF-8 sem nulos.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.14
- Comportamento: Mostrar dados hex e MIME declarado.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 03.15
- Comportamento: Permitir download de binário desconhecido.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 04 — Sandbox

Objetivo: Inspeção segura e exemplos.

### Requisito 04.01
- Comportamento: Criar input de arquivo com label.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.02
- Comportamento: Implementar drag and drop com alternativa teclado.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.03
- Comportamento: Carregar preset Markdown inicial.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.04
- Comportamento: Gerar exemplos JSON e CSV válidos.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.05
- Comportamento: Gerar ZIP local com conteúdo demonstrativo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.06
- Comportamento: Permitir renomear antes de salvar.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.07
- Comportamento: Permitir substituir arquivo selecionado.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.08
- Comportamento: Manter botão de download dominante.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.09
- Comportamento: Exibir tamanho em bytes sem simular tamanho.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.10
- Comportamento: Oferecer abas Código, Preview e Raio-X.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.11
- Comportamento: Guardar aba selecionada na URL.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.12
- Comportamento: Exibir busca de texto no inspector.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.13
- Comportamento: Oferecer word wrap controlável.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.14
- Comportamento: Calcular SHA-256 real para arquivos limitados.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 04.15
- Comportamento: Copiar hash com tratamento de falha.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 05 — Visualizadores

Objetivo: Matriz de previews carregados sob demanda.

### Requisito 05.01
- Comportamento: Renderizar Markdown após sanitização.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.02
- Comportamento: Renderizar JSON estruturado sem execução.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.03
- Comportamento: Renderizar CSV como tabela limitada.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.04
- Comportamento: Renderizar XLSX com seleção de sheet.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.05
- Comportamento: Renderizar PDF paginado com canvas.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.06
- Comportamento: Renderizar ZIP como lista de entradas.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.07
- Comportamento: Baixar item de ZIP individual.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.08
- Comportamento: Rejeitar arquivo ZIP perigoso.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.09
- Comportamento: Renderizar imagem com proporção preservada.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.10
- Comportamento: Renderizar áudio com controles nativos.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.11
- Comportamento: Renderizar vídeo sem autoplay.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.12
- Comportamento: Renderizar HTML sem permissão de scripts.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.13
- Comportamento: Mostrar fallback para extensões desconhecidas.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.14
- Comportamento: Cancelar efeitos de arquivo anterior.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 05.15
- Comportamento: Nunca esconder download por erro de preview.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 06 — Páginas

Objetivo: Conteúdo técnico e distribuição honesta.

### Requisito 06.01
- Comportamento: Criar /formatos com busca.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.02
- Comportamento: Criar /formatos/$ext com conteúdo específico.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.03
- Comportamento: Retornar 404 para formato inexistente.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.04
- Comportamento: Criar /arquitetura com fluxo e limites.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.05
- Comportamento: Criar /privacidade com escopo exato.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.06
- Comportamento: Criar /download sem links inventados.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.07
- Comportamento: Criar /changelog com versão web de demonstração.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.08
- Comportamento: Oferecer teste web em distribuição.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.09
- Comportamento: Distinguir Play Store e APK indisponíveis.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.10
- Comportamento: Não criar QR que finja instalar app.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.11
- Comportamento: Não gerar hash de APK inexistente.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.12
- Comportamento: Explicar ACTION_VIEW apenas como plano nativo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.13
- Comportamento: Explicar que preview web usa memória local.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.14
- Comportamento: Não afirmar conformidade legal não verificada.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 06.15
- Comportamento: Traduzir títulos e navegação.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 07 — Qualidade

Objetivo: Testes e evidência no navegador.

### Requisito 07.01
- Comportamento: Testar sanitização de nomes UTF-8.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.02
- Comportamento: Testar nome malicioso com barras.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.03
- Comportamento: Testar fallback de nome vazio.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.04
- Comportamento: Testar PDF renomeado como .bin.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.05
- Comportamento: Testar PNG por assinatura.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.06
- Comportamento: Testar ZIP por assinatura.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.07
- Comportamento: Testar texto mantendo extensão.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.08
- Comportamento: Testar limites de inspeção.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.09
- Comportamento: Testar rejeição de path traversal ZIP.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.10
- Comportamento: Testar ZIP normal e download individual.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.11
- Comportamento: Testar identidade de bytes após download.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.12
- Comportamento: Testar XSS em Markdown no browser.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.13
- Comportamento: Testar idioma e abas navegáveis.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.14
- Comportamento: Testar mobile sem overflow horizontal.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 07.15
- Comportamento: Ler build-errors após última edição.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Fase 08 — Distribuição externa

Objetivo: Gates bloqueados por artefatos e dispositivos.

### Requisito 08.01
- Comportamento: Manter APK pendente sem simular release.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.02
- Comportamento: Exigir APK assinado real do proprietário.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.03
- Comportamento: Exigir link Play Store publicado real.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.04
- Comportamento: Exigir repositório F-Droid real.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.05
- Comportamento: Exigir source repository confirmado.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.06
- Comportamento: Exigir dispositivo Android para ACTION_VIEW.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.07
- Comportamento: Testar ACTION_SEND no Android real.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.08
- Comportamento: Testar MIME desconhecido no Android real.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.09
- Comportamento: Testar arquivo grande em streaming nativo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.10
- Comportamento: Inspecionar permissões reais do APK.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.11
- Comportamento: Medir cold start no dispositivo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.12
- Comportamento: Medir Time to Save no dispositivo.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.13
- Comportamento: Validar assinatura e checksum do release.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.14
- Comportamento: Publicar somente com autorização do usuário.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
### Requisito 08.15
- Comportamento: Manter gate pendente no roadmap.
- Aceite: evidência verificável em teste ou interação; pendências externas não contam como aprovação.
- Gate: concluir requisitos executáveis e registrar impedimentos sem inventar evidência.

## Contrato do formato md
- Categoria: Markdown.
- MIME esperado: text/markdown.
- Detecção: Texto UTF-8 e extensão .md.
- Preview: Markdown sanitizado.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato json
- Categoria: JSON.
- MIME esperado: application/json.
- Detecção: Texto válido com extensão .json.
- Preview: Árvore textual formatada.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato csv
- Categoria: CSV.
- MIME esperado: text/csv.
- Detecção: Texto delimitado com extensão .csv.
- Preview: Tabela limitada.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato zip
- Categoria: ZIP.
- MIME esperado: application/zip.
- Detecção: PK 03 04.
- Preview: Central directory validado.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato pdf
- Categoria: PDF.
- MIME esperado: application/pdf.
- Detecção: %PDF-.
- Preview: Canvas paginado.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato xlsx
- Categoria: Planilha.
- MIME esperado: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.
- Detecção: ZIP com xl/ e [Content_Types].xml.
- Preview: Tabela por sheet.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato mp3
- Categoria: Áudio.
- MIME esperado: audio/mpeg.
- Detecção: ID3 ou frame sync.
- Preview: Player nativo.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato mp4
- Categoria: Vídeo.
- MIME esperado: video/mp4.
- Detecção: ftyp em offset 4.
- Preview: Player nativo.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato png
- Categoria: Imagem.
- MIME esperado: image/png.
- Detecção: 89 50 4E 47 0D 0A 1A 0A.
- Preview: Imagem blob.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato svg
- Categoria: Vetor.
- MIME esperado: image/svg+xml.
- Detecção: Texto com extensão .svg.
- Preview: Imagem blob isolada.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato html
- Categoria: HTML.
- MIME esperado: text/html.
- Detecção: Texto com extensão .html.
- Preview: Iframe sandbox vazio.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Contrato do formato unknown
- Categoria: Desconhecido.
- MIME esperado: application/octet-stream.
- Detecção: Sem assinatura reconhecida.
- Preview: Dump hex limitado.
- Original: manter objeto Blob sem modificação.
- Nome: normalizar caracteres proibidos sem perder UTF-8.
- Limite: não ler arquivo inteiro acima de 25 MiB.
- Falha: erro legível, botão de download permanece ativo.
- Entrada: arquivo escolhido ou solto pelo visitante.
- Segurança: nunca executar conteúdo como código.
- Telemetria: nenhuma informação do arquivo enviada.
- Teste: selecionar fixture válida e observar preview.
- Teste de identidade: comparar bytes da cópia baixada.

## Paralelismo e limites operacionais
- Contratos compartilhados definidos antes dos pacotes de UI e formatos.
- A skill subagentes-3-pilares referenciada pelo protocolo não consta nas skills instaladas.
- Nenhum subagente será usado sem seu contrato e documentação obrigatórios.
- Execução integrada pelo agente principal mantém ownership exclusivo e gates centralizados.

## Critério final
- Web só é concluída com testes verdes e checks de navegador.
- Roadmap identifica bloqueios Android e publicação separadamente.
- Métricas Lighthouse não são declaradas sem medição.
- Não registrar conclusão de gates de dispositivo sem dispositivo.
