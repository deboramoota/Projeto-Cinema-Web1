# Relatório de Validação e Testes — Cine Verse

## 1. Identificação

- **Aplicação:** Cine Verse
- **Contexto:** Sistema web de seleção e reserva de assentos em cinema.
- **Instituição:** Instituto Federal do Ceará — Campus Maranguape
- **Disciplina:** Desenvolvimento WEB I
- **Professor:** Thomaz Maia
- **Responsável:** José William Bezerra Bonfim Neto
- **GitHub:** @williambonfimm
- **Versão da aplicação testada:** 0.7
- **Data da última atualização:** 12/12/2026

## 2. Objetivo e metodologia

O presente relatório tem como objetivo documentar o processo de validação das funcionalidades do Cine Verse, verificando se os comportamentos implementados correspondem aos requisitos funcionais estabelecidos no Documento de Requisitos Iniciais (DRI).

Os testes foram realizados manualmente no navegador, por meio da interação com os elementos da interface, comparando os resultados esperados com os resultados efetivamente obtidos.

Foram realizados testes de funcionamento regular e de situações limites, buscando identificar possíveis falhas e verificar a consistência da aplicação.

## 3. Registro dos testes

| ID | RF | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF01 | 12/12/2026 | Abrir a aplicação e verificar o mapa de assentos. | Exibir 50 assentos identificados individualmente. | Os assentos foram exibidos sem identificação individual e sem diferenciação dos ocupados. | Reprovado na primeira execução | William |
| T02 | RF02 | 12/12/2026 | Selecionar o assento A1. | Alterar o estado para selecionado. | O assento ficou dourado e a seleção foi registrada corretamente. | Aprovado | William |
| T03 | RF02 | 12/12/2026 | Clicar novamente no assento A1. | Retornar ao estado disponível. | O assento voltou à cor branca e foi removido da seleção. | Aprovado | William |
| T04 | RF03 | 12/12/2026 | Tentar selecionar o assento ocupado A3. | Impedir a seleção. | O assento permaneceu ocupado, sem alterações no contador ou resumo. | Aprovado | William |
| T05 | RF04 | 12/12/2026 | Selecionar A1, A2 e A5. | Atualizar progressivamente o contador até 3. | O contador apresentou corretamente três assentos selecionados. | Aprovado | William |
| T06 | RF04 | 12/12/2026 | Desmarcar A2. | Reduzir o contador de 3 para 2. | O contador apresentou 2 e os demais assentos permaneceram selecionados. | Aprovado | William |
| T07 | RF05 | 12/12/2026 | Selecionar B2 e E1, mantendo A1 e A5 selecionados. | Exibir as quatro identificações no resumo. | O resumo apresentou A1, A5, B2 e E1, sem duplicações. | Aprovado | William |
| T08 | RF05 | 12/12/2026 | Desmarcar B2. | Remover sua identificação do resumo. | O resumo apresentou somente A1, A5 e E1. | Aprovado | William |
| T09 | RF06 | 12/12/2026 | Acionar o botão Limpar seleção. | Desmarcar todos os assentos selecionados. | Todos os assentos selecionados retornaram ao estado disponível. | Aprovado | William |
| T10 | RF06 | 12/12/2026 | Verificar o contador e o resumo após a limpeza. | Zerar o contador e remover as identificações do resumo. | O contador apresentou 0 e o resumo informou que nenhum assento estava selecionado. | Aprovado | William |
| T11 | RF07 | 12/12/2026 | Selecionar B1 e B2 e clicar em Salvar. | Exibir a confirmação da reserva. | A mensagem de sucesso foi exibida, os assentos ficaram ocupados e a seleção foi zerada. | Aprovado | William |
| T12 | RF07 | 12/12/2026 | Clicar em Salvar sem selecionar assentos. | Impedir a confirmação de uma reserva vazia. | Foi exibida uma mensagem solicitando a seleção de pelo menos um assento. | Aprovado | William |
| T13 | RF02 e RF04 | 12/12/2026 | Clicar seis vezes consecutivas no assento A1. | Alternar corretamente os estados, sem duplicações. | O contador, o resumo e o estado do assento permaneceram consistentes. | Aprovado | William |
| T14 | RF03 e RF06 | 12/12/2026 | Selecionar assentos disponíveis e limpar a seleção após uma reserva. | Preservar os assentos ocupados e reservados. | Os assentos originalmente ocupados e os reservados permaneceram bloqueados. | Aprovado | William |
| T15 | RF04 e RF05 | 12/12/2026 | Realizar uma sequência de seleções e desmarcações em diferentes fileiras. | Manter a consistência entre mapa, contador e resumo. | O contador apresentou 3 e o resumo exibiu A5, C1 e D1 corretamente. | Aprovado | William |

### 3.1. Testes de situações limites

Além dos testes de funcionamento regular, foram executados quatro testes complementares:

- **T12:** tentativa de confirmação sem assentos selecionados.
- **T13:** cliques repetidos sobre um mesmo assento.
- **T14:** limpeza da seleção após a confirmação de uma reserva.
- **T15:** sequência de seleções e desmarcações em diferentes fileiras.

Todos apresentaram resultados satisfatórios, demonstrando que a aplicação manteve a consistência durante as situações avaliadas.

## 4. Problemas e correções

Durante a execução inicial dos testes, foi identificado um problema relacionado ao carregamento das funcionalidades JavaScript.

| Teste | Problema | Causa | Correção | Commit |
|---|---|---|---|---|
| T01 | Assentos sem identificação individual e sem diferenciação dos ocupados. | Ausência do arquivo script.js na versão local utilizada para os testes. | Inclusão do arquivo JavaScript no projeto local. | Não identificado; verificar se houve commit correspondente. |

Após a inclusão do arquivo JavaScript, foi realizada uma nova execução do teste.

## 5. Reexecução dos testes

| Teste | Data | Resultado após a correção | Situação |
|---|---|---|---|
| T01 | 12/12/2026 | Foram exibidos 50 assentos com identificações individuais, distribuídos em cinco fileiras de dez lugares, sendo 43 disponíveis e 7 ocupados inicialmente. | Aprovado |

Os demais testes foram executados após a correção, verificando o funcionamento das funcionalidades relacionadas à seleção, desmarcação, disponibilidade, contador, resumo, limpeza e confirmação da reserva.

## 6. Verificação dos requisitos técnicos

A verificação dos requisitos técnicos foi realizada por meio da análise dos códigos HTML, CSS e JavaScript fornecidos.

| ID | Requisito | Resultado da análise |
|---|---|---|
| RT01 | Utilização de HTML semântico. | Foram utilizadas tags como header, main, section e footer. Foi identificado um fechamento de div excedente, recomendado para revisão. |
| RT02 | Utilização de Flexbox. | O Flexbox foi utilizado na organização do mapa de assentos, das fileiras e dos demais componentes da interface. |
| RT03 | Utilização de JavaScript. | A lógica e a interatividade foram implementadas utilizando JavaScript puro. |

## 7. Resultados gerais

| Indicador | Resultado |
|---|---|
| Testes planejados | 15 |
| Testes executados | 15 |
| Testes aprovados após correção | 15 |
| Testes com falhas pendentes | 0 |
| Problemas identificados durante os testes | 1 |
| Problemas corrigidos | 1 |
| Requisitos funcionais validados | 7 de 7 |
| Testes de situações limites | 4 |
| Taxa final de aprovação | 100% |

## 8. Limitações da aplicação

O Cine Verse possui caráter demonstrativo e não realiza reservas reais, pagamentos ou armazenamento permanente de informações.

Conforme a implementação analisada, as reservas são mantidas temporariamente durante a execução da página, sendo reinicializadas quando ela é recarregada.

Essa característica é compatível com a proposta inicial do projeto.

## 9. Conclusão da equipe

O processo de validação permitiu verificar o funcionamento das funcionalidades previstas no Documento de Requisitos Iniciais do Cine Verse.

A principal dificuldade identificada durante os testes esteve relacionada à ausência do arquivo JavaScript no ambiente local de execução. Após sua inclusão, foi possível validar corretamente a identificação dos assentos e as demais funcionalidades.

Ao final do processo, todos os 15 testes funcionais foram aprovados, incluindo os testes de situações limites. Não foram identificadas falhas funcionais pendentes nos cenários avaliados.

A experiência demonstrou a importância da integração entre HTML, CSS e JavaScript, da realização de testes sistemáticos e do registro das falhas encontradas. Também permitiu compreender que a validação é uma etapa fundamental para garantir a consistência e a confiabilidade de uma aplicação web.

---

**Cine Verse — IFCE Campus Maranguape**

Desenvolvimento WEB I | 2026
