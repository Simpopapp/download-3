# Roadmap — DWNLD arquivos reais v2

Fonte: project2.md / prd-project2.md.

## 01 — Contratos
- [x] Confirmar projeto vigente e completar PRD.
- Gates: project2 confirmado; decisões derivadas de leitura do código.

## 02 — Remover demos
- [x] Remover telefone simulado, fixtures automáticas e presets.
- [x] Atualizar chamadas e documentação da ferramenta web.
- Gates: Home e inspector sem fixtures, presets ou menu Android simulado; escolha real verificada.

## 03 — Download independente
- [x] Disponibilizar original desde a seleção, independentemente da leitura.
- [x] Tratar erro real e liberar recursos temporários.
- Gates: bytes comparados no navegador; arquivo vazio, desconhecido, ZIP bloqueado e >25 MiB verificados.

## 04 — Visualizadores
- [x] Mostrar erros de JSON, mídia, ZIP e leitura.
- [x] Limpar estado entre seleções e manter limites de segurança.
- Gates: JSON, imagem, PDF e áudio inválidos exibem falha; PDF paginado, XLSX, CSV, ZIP e HTML isolado verificados.

## 05 — Qualidade
- [x] Testes unitários e navegador desktop/mobile.
- [x] Verificação de tipos e evidências finais.
- Gates: 29 testes Vitest e 22 verificações Playwright passam; build OK em 2026-12-29.

## 06 — Dependências externas
- [ ] APK assinado, lojas e dispositivo Android — aguardam fornecimento.
- [ ] Publicação — aguarda autorização.
- Gates: não inventar artefatos nem declarar dispositivos não ensaiados.

## Estado
- Monitor/OpenCode não utilizado.
- Escopo web concluído; codecs de vídeo, Safari/iOS e Android real não ensaiados.
- Próximo remix: novo project3 após coleta e novo gatilho, conforme exceção de pendências externas.
