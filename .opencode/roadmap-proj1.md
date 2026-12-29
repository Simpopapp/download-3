# Roadmap — DWNLD web v1

Fonte: project1.md / PRD técnico DWNLD web v1.
Adaptação: TanStack Start; distribuição nativa depende de artefatos externos.

## 01 — Fundação
- [x] Tokens, shell, rotas, manifesto de capacidades.
- Gates: Build OK; shell e favicon; desktop 1280×1800 e mobile 390×844 verificados.

## 02 — Editorial
- [x] Home com demonstração funcional.
- Gates: Home, menu Antes/Com DWNLD, download real, FAQ e CTA verificados.

## 03 — Arquivos
- [x] Pipeline puro e download original.
- Gates: 24 testes verdes; assinatura PDF/PNG/ZIP/XLSX, UTF-8, limites, extração segura e bytes originais.

## 04 — Sandbox
- [x] Inspeção segura e exemplos.
- Gates: Escolha real, presets, busca, word wrap, SHA-256 e cópia; abas por URL e teclado verificados.

## 05 — Visualizadores
- [x] Matriz de previews carregados sob demanda.
- Gates: Markdown XSS, JSON, CSV, XLSX, ZIP individual, PDF de 2 páginas, PNG, WAV e HTML isolado verificados. Vídeo usa controle nativo, codec não ensaiado.

## 06 — Páginas
- [x] Conteúdo técnico e distribuição honesta.
- Gates: Seis páginas verificadas, busca e 404 de formato inválido; distribuição explicitamente indisponível.

## 07 — Qualidade
- [x] Testes e evidência no navegador.
- Gates: 24 testes e 26 verificações de navegador passaram; build OK. Sem afirmações de Lighthouse ou teste Android.

## 08 — Distribuição externa
- [ ] Gates bloqueados por artefatos e dispositivos.
- Gates: bloqueados por APK assinado, listagens de lojas, repositórios confirmados e dispositivos reais. Publicação aguarda autorização.

## Estado de entrega
- Não usar monitor/OpenCode neste remix.
- Pendências externas não impedem concluir a experiência web.
- Próximo remix: fase 08 quando houver artefatos e dispositivos; novo project2 somente após conteúdo fornecido e novo gatilho.
