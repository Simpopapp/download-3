# PRD — DWNLD arquivos reais v2

Fonte: project2.md.
Versão: web v2, sem demos.
Escopo: remover simulações e tornar explícita a entrega de arquivos reais.

## Objetivo e limites

- Fonte de escopo: project2.md.
- Remover toda experiência demonstrativa da interface pública.
- Operar exclusivamente sobre arquivos escolhidos pelo visitante.
- Manter download original como operação principal.
- Não prometer funcionamento universal fora das verificações realizadas.
- Não fabricar APK, link de loja, repositório ou resultado.
- Preservar a identidade editorial existente.
- Manter português e inglês.
- Não introduzir upload sem necessidade e autorização.
- Não habilitar Cloud: este escopo não exige armazenamento nem contas.

## Diagnóstico confirmado

- Home contém mensagens e menu Android simulados.
- Home baixa SAMPLE_TEXT em vez de arquivo do visitante.
- Sandbox carrega sampleFile automaticamente.
- Sandbox oferece cinco presets fictícios.
- Sandbox desabilita download enquanto busy está ativo.
- Falhas de leitura são substituídas por mensagem genérica.
- Download original não captura erros síncronos.
- ZIP individual não captura falhas de entrega.
- Mídia não apresenta erro explícito de decodificação.
- JSON inválido oculta o detalhe do parser.

## Arquitetura

- Preservar TanStack Start e shell compartilhado.
- Políticas puras ficam em src/lib/files.ts.
- UI fica em src/components/dwnld.
- Nenhuma alteração manual em routeTree.gen.ts.
- APIs de arquivo executam apenas em eventos ou efeitos.
- Parsers continuam carregados sob demanda.
- Bytes originais não são modificados.
- Nome de saída passa por safeName.
- Seleção não persiste após fechar a página.
- Dados privados não aparecem em logs de aplicação.

## Download

- Download recebe o Blob original, sem conversão.
- Tamanho zero é um arquivo válido.
- Extensão desconhecida não bloqueia download.
- Preview acima do limite não bloqueia download.
- Falha de hash não bloqueia download.
- Falha de parser não bloqueia download.
- URL temporária deve permanecer disponível por 30 segundos.
- URL deve ser liberada mesmo se clique lançar erro.
- Elemento temporário deve ser removido mesmo com falha.
- Mensagem confirma solicitação ao navegador, não gravação em disco.

## Estado e concorrência

- Estado inicial não contém arquivo.
- Botão principal desabilitado apenas sem arquivo selecionado.
- Seleção atualiza imediatamente original e nome.
- Seleção limpa texto, bytes, hash e mensagens anteriores.
- Leitura em andamento aparece como status, não sucesso.
- Ticket incremental impede leitura antiga de substituir a nova.
- Conclusão antiga não deve apagar erro da seleção atual.
- Preview não deve exibir o arquivo anterior.
- Hash pode concluir depois da leitura inicial.
- Nova seleção não deve herdar página do PDF anterior.

## Falhas e comunicação

- Manter mensagem de Error ou DOMException.
- Usar String para falha não convencional.
- Exibir operação junto do detalhe técnico.
- Erros recuperáveis usam role alert.
- Sucesso de solicitação usa role status.
- Não substituir falha por promessa de sucesso.
- Falha de cópia mostra detalhe e mantém hash selecionável.
- Mídia inválida mostra MediaError e código.
- Parser JSON mostra mensagem real do parser.
- Limites de segurança devem ser explícitos, não mascarados.

## Interface principal

- Substituir telefone simulado por painel real de arquivo.
- Não mostrar horário, bateria, conversa ou aplicativos fictícios.
- Painel oferece escolha real de arquivo.
- Painel mostra nome e tamanho obtidos do File.
- Painel baixa o mesmo File selecionado.
- Painel oferece acesso funcional ao inspector.
- CTA principal leva à ferramenta disponível.
- Header não sugere APK disponível.
- Footer não chama a experiência de demo.
- FAQ diferencia ferramenta web e integração Android indisponível.

## Inspector

- Remover import e uso de sampleFile.
- Remover presets de exemplos.
- Estado inicial orienta escolha ou arraste.
- Busca aplica-se ao conteúdo atual.
- Quebra de linha permanece funcional.
- Abas mantêm estado na URL.
- Raio-X mostra apenas metadados atuais.
- Sem arquivo, mostrar ausência e não dados inventados.
- Download permanece acessível durante leitura.
- Mensagem final não menciona exemplos demonstrativos.

## Segurança

- Não executar conteúdo selecionado.
- Markdown sanitizado pelo DOMPurify.
- HTML isolado com sandbox vazio.
- Bloquear recursos externos no HTML.
- SVG exibido como imagem, sem injeção de DOM.
- ZIP bloqueia caminhos absolutos e traversal.
- ZIP limita expansão e número de entradas.
- Download original continua disponível para ZIP bloqueado.
- Não adicionar proxy público de URLs arbitrárias.
- Não expor conteúdo ou credenciais em erros de serviços.

## Validação

- Executar testes existentes com até dois workers.
- Adicionar testes para entrega original e erro real.
- Adicionar testes de leitura independente do download.
- Exercitar Home no navegador com arquivo real.
- Exercitar inspector no navegador com bytes conhecidos.
- Comparar bytes baixados aos bytes enviados ao input.
- Exercitar arquivo inválido sem bloquear download.
- Exercitar arquivo maior que limite de preview.
- Verificar desktop e mobile.
- Ler build-errors após última alteração.

## Contrato de formato: Markdown

- Entrada: File real escolhido pelo visitante; extensão típica .md.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: HTML sanitizado.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: JSON

- Entrada: File real escolhido pelo visitante; extensão típica .json.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: JSON.parse com erro real.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: CSV

- Entrada: File real escolhido pelo visitante; extensão típica .csv.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: tabela limitada.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: XLSX

- Entrada: File real escolhido pelo visitante; extensão típica .xlsx.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: planilhas reais.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: ZIP

- Entrada: File real escolhido pelo visitante; extensão típica .zip.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: extração segura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: PDF

- Entrada: File real escolhido pelo visitante; extensão típica .pdf.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: renderização paginada.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: PNG

- Entrada: File real escolhido pelo visitante; extensão típica .png.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: imagem local.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: JPEG

- Entrada: File real escolhido pelo visitante; extensão típica .jpg.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: imagem local.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: GIF

- Entrada: File real escolhido pelo visitante; extensão típica .gif.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: imagem local.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: WebP

- Entrada: File real escolhido pelo visitante; extensão típica .webp.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: imagem local.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: SVG

- Entrada: File real escolhido pelo visitante; extensão típica .svg.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: imagem local isolada.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: WAV

- Entrada: File real escolhido pelo visitante; extensão típica .wav.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: áudio nativo.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: MP3

- Entrada: File real escolhido pelo visitante; extensão típica .mp3.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: áudio nativo.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: OGG

- Entrada: File real escolhido pelo visitante; extensão típica .ogg.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: áudio nativo.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: MP4

- Entrada: File real escolhido pelo visitante; extensão típica .mp4.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: vídeo nativo.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: WebM

- Entrada: File real escolhido pelo visitante; extensão típica .webm.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: vídeo nativo.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: Texto

- Entrada: File real escolhido pelo visitante; extensão típica .txt.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: XML

- Entrada: File real escolhido pelo visitante; extensão típica .xml.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: CSS

- Entrada: File real escolhido pelo visitante; extensão típica .css.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: JavaScript

- Entrada: File real escolhido pelo visitante; extensão típica .js.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código sem execução.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: TypeScript

- Entrada: File real escolhido pelo visitante; extensão típica .ts.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código sem execução.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: SQL

- Entrada: File real escolhido pelo visitante; extensão típica .sql.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código sem execução.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: YAML

- Entrada: File real escolhido pelo visitante; extensão típica .yaml.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: Log

- Entrada: File real escolhido pelo visitante; extensão típica .log.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: Ambiente

- Entrada: File real escolhido pelo visitante; extensão típica .env.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: código somente leitura.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: APK

- Entrada: File real escolhido pelo visitante; extensão típica .apk.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: bytes sem instalação.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Contrato de formato: Binário desconhecido

- Entrada: File real escolhido pelo visitante; extensão típica .bin.
- Origem: escolha explícita ou arraste; nunca fixture carregada automaticamente.
- Nome: preservar o nome informado, sanitizando apenas caracteres proibidos.
- Tamanho: usar File.size, sem valores ilustrativos.
- Entrega: passar o File original ao helper de download.
- Integridade: nenhum parser substitui o Blob de entrega.
- Visualização: hex limitado.
- Limite: respeitar 25 MiB de inspeção e 64 KiB de texto.
- Falha de reconhecimento: manter o original disponível.
- Falha de visualização: mostrar detalhe sem substituir conteúdo.
- Estado: limpar resultados do arquivo anterior ao selecionar este.
- Concorrência: ignorar resultados atrasados da seleção anterior.
- Privacidade: conteúdo não enviado pelo fluxo de arquivos.
- Aceite: não apresentar resultado gerado ou tamanho simulado.
- Verificação: downloads principais comparados por bytes no navegador; codecs dependem do navegador.

## Dependências externas

- APK assinado não está disponível no projeto.
- Links de lojas e repositórios não serão inventados.
- Testes Android exigem artefato e dispositivo reais.
- Safari/iOS não foi disponibilizado neste ambiente.
- Publicação depende de autorização do usuário.
- Nenhuma tarefa periódica ou monitor será ativada.

## Ordem de execução

1. Completar PRD e roadmap v2.
2. Remover dados e ações simulados.
3. Separar entrega e inspeção.
4. Explicitar erros dos visualizadores.
5. Testar regras e downloads no navegador.
6. Registrar resultados e dependências externas.
