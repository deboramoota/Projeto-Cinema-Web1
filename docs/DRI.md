DOCUMENTO DE REQUISITOS INICIAIS (DRI)

Cine Verse

⸻

1. Identificação

Nome da aplicação: Cine Verse

Contexto escolhido: Sistema web de seleção e reserva de assentos em cinema.

Data de criação: 05/12/2026

Data da última atualização: 06/12/2026

Integrantes da equipe

1. Débora Ribeiro Mota

* GitHub: @deboramoota
* Responsabilidade principal: Organização do repositório, elaboração do README e implementação JavaScript.

2. Lívia Martins de Castro

* GitHub: @liviacasttro
* Responsabilidade principal: Elaboração do wireframe e desenvolvimento HTML.

3. Ágatha Mille de Sousa Medeiros

* GitHub: @Batmilly
* Responsabilidade principal: Elaboração do DRI inicial e desenvolvimento CSS.

4. José William Bezerra Bonfim Neto

* GitHub: @williambonfimm
* Responsabilidade principal: Planejamento JavaScript, validação e elaboração do relatório de testes.

⸻

2. Descrição da aplicação

O Cine Verse é um sistema web de seleção e reserva de assentos em uma sala de cinema, desenvolvido com a finalidade de simular a experiência de escolha de lugares antes de uma sessão. A aplicação tem como público-alvo pessoas interessadas em visualizar e selecionar seus assentos de maneira simples e intuitiva.

Por meio do sistema, o usuário poderá visualizar um mapa de lugares, identificar os assentos disponíveis e ocupados, selecionar e desmarcar lugares e acompanhar um resumo de suas escolhas. A aplicação será executada em ambiente web e terá caráter demonstrativo, sem realizar pagamentos ou reservas reais.

⸻

3. Requisitos funcionais

Os requisitos funcionais descrevem as funcionalidades e os comportamentos que a aplicação deverá apresentar ao usuário.

RF01 — Apresentação do mapa de lugares

Apresentar um mapa de lugares identificados individualmente.

RF02 — Seleção e desmarcação de lugares

Permitir selecionar e desmarcar lugares disponíveis por meio de cliques.

RF03 — Validação de disponibilidade

Impedir a seleção de lugares previamente ocupados.

RF04 — Contagem de lugares selecionados

Atualizar automaticamente a quantidade de lugares selecionados pelo usuário.

RF05 — Resumo da seleção

Apresentar um resumo contendo os assentos selecionados pelo usuário.

RF06 — Limpeza da seleção

Permitir que o usuário remova todos os assentos selecionados por meio de um controle na interface.

RF07 — Confirmação da seleção

Exibir uma mensagem de confirmação após a conclusão da simulação da reserva.

Observação: os requisitos RF04, RF05, RF06 e RF07 envolvem lógica e interatividade em JavaScript.

⸻

4. Requisitos técnicos

Os requisitos técnicos estabelecem as tecnologias e condições necessárias para o desenvolvimento da aplicação.

RT01 — HTML semântico

Utilizar HTML semântico para estruturar e organizar os elementos da página.

RT02 — Flexbox

Utilizar Flexbox na construção e organização do mapa de lugares.

RT03 — JavaScript

Implementar a lógica e a interatividade da aplicação utilizando JavaScript.

⸻

5. Decisões iniciais da equipe

Nesta etapa, foram registradas as questões que orientam o planejamento inicial da aplicação.

1. Quantos lugares haverá no mapa?

Decisão: A quantidade de lugares será definida pela equipe durante o planejamento da interface.

2. Como serão identificados?

Decisão: A identificação dos lugares será definida durante a elaboração do wireframe.

3. Como serão organizados?

Decisão: Os lugares serão apresentados em um mapa que represente a disposição dos assentos de uma sala de cinema.

4. Como o usuário identificará os estados dos lugares?

Decisão: Os assentos disponíveis, selecionados e ocupados terão diferenciação visual na interface.

5. Quais informações serão apresentadas na página?

Decisão: Serão apresentados o mapa de lugares, a identificação dos assentos, a quantidade selecionada e o resumo da escolha do usuário.

⸻

6. Histórico de alterações

# Registro da evolução do planejamento JavaScript e validação — Cine Verse

**Responsável pelo planejamento e validação:** José William Bezerra Bonfim Neto

**Responsável pela implementação:** Débora Ribeiro Mota

## Etapa 1 — Planejamento da identificação dos assentos (RF01)

Foi definida a estratégia de identificação automática dos 50 assentos da sala de cinema, considerando cinco fileiras de A a E, com dez assentos cada. O planejamento estabeleceu a utilização da estrutura HTML existente para atribuir identificações individuais aos assentos.

## Etapa 2 — Planejamento do bloqueio dos assentos ocupados (RF03)

Foi definida a utilização de um array para armazenar os assentos previamente ocupados, estabelecendo que esses lugares deveriam permanecer bloqueados e visualmente diferenciados dos demais.

## Etapa 3 — Planejamento da seleção e desmarcação (RF02)

Foi planejada a lógica de interação com os assentos disponíveis, utilizando eventos de clique e um array para armazenar as escolhas do usuário. Também foram definidos os comportamentos de seleção e desmarcação dos lugares.

## Etapa 4 — Planejamento do contador (RF04)

Foi definida a atualização automática da quantidade de assentos selecionados, garantindo que o contador acompanhasse as ações de seleção e desmarcação realizadas pelo usuário.

## Etapa 5 — Planejamento do resumo da seleção (RF05)

Foi estabelecida a apresentação das identificações dos assentos selecionados, permitindo que o usuário acompanhasse suas escolhas antes de confirmar a reserva.

## Etapa 6 — Planejamento da limpeza da seleção (RF06)

Foi definido o comportamento da funcionalidade de limpeza, permitindo remover todas as seleções realizadas, redefinir o contador e o resumo e preservar os assentos ocupados.

## Etapa 7 — Planejamento da confirmação da reserva (RF07)

Foi estabelecida a lógica de confirmação da reserva simulada, incluindo a necessidade de selecionar pelo menos um assento e apresentar uma mensagem de confirmação ao usuário.

## Etapa 8 — Validação das funcionalidades

Após a implementação, foram realizados 15 testes manuais para verificar o atendimento aos sete requisitos funcionais estabelecidos no DRI.

Foram avaliados a identificação dos assentos, o bloqueio dos lugares ocupados, a seleção e desmarcação, o contador, o resumo, a limpeza e a confirmação da reserva.

## Etapa 9 — Identificação de problemas e reexecução

Durante a execução inicial dos testes, foi identificado um problema relacionado à ausência do arquivo JavaScript no ambiente local. Após sua inclusão, o teste foi executado novamente e apresentou o resultado esperado.

Também foram realizados testes de situações limites, verificando a consistência da aplicação diante de cliques repetidos, reservas vazias e sequências de diferentes interações.

## Etapa 10 — Elaboração do relatório de validação e testes

Foram documentados os procedimentos realizados, os resultados esperados e obtidos, o problema identificado, sua correção e a reexecução do teste.

Ao final da validação, os 15 testes foram aprovados e os sete requisitos funcionais foram validados, sem falhas funcionais pendentes nos cenários avaliados.

## Resultado final

O planejamento JavaScript orientou o desenvolvimento das funcionalidades do Cine Verse, estabelecendo a lógica de funcionamento e os comportamentos esperados da aplicação.

O processo de validação permitiu verificar a correspondência entre o planejamento e a implementação, contribuindo para a consistência e o funcionamento da aplicação.

Todas as atividades foram realizadas considerando os requisitos estabelecidos pela equipe e as orientações da disciplina de Desenvolvimento WEB I.


Alteração 01 — 05/12/2026

Descrição:

Desenvolvimento da primeira versão da estilização da interface do Cine Verse utilizando CSS.

Foram realizadas as seguintes atividades:

* Configurações gerais da página;
* Estilização do cabeçalho;
* Organização do conteúdo principal;
* Estilização do painel da sala de cinema;
* Definição da identidade visual com as cores azul-acinzentado, azul-marinho, dourado e branco;
* Utilização do Flexbox para organização dos elementos.

Objetivo da alteração:

Estabelecer a identidade visual inicial do projeto, organizar os elementos da interface e proporcionar uma apresentação visual mais agradável e estruturada.

6. Histórico de alterações

Esta seção apresenta o registro das principais modificações realizadas durante o desenvolvimento do projeto CineVerse, documentando as implementações, suas respectivas datas e as justificativas para cada alteração.

06/12/2026 — Desenvolvimento da estilização da interface (CSS)

Alterações realizadas:

* Implementação da estilização da interface utilizando CSS.
* Definição da identidade visual do CineVerse, com uma paleta de cores composta por azul-marinho, azul-acinzentado e dourado.
* Estilização do cabeçalho, painel da sala, informações da sessão, mapa de assentos, identificação das fileiras e representação da tela do cinema.
* Aplicação do Flexbox para organização, alinhamento e distribuição dos elementos da interface.

* Nesta versão também foram acrescentadas as informações da sessão, incluindo a data e o horário. Também foi criada a estrutura de 50 assentos, distribuídos em cinco fileiras identificadas pelas letras A, B, C, D e E, utilizando dez botões em cada fileira.

Justificativa:

Estabelecer uma identidade visual consistente, aprimorar a organização dos componentes da página e proporcionar uma interface mais intuitiva, funcional e agradável ao usuário.

6. Histórico de Alterações

Esta seção apresenta o registro das principais atualizações realizadas durante o desenvolvimento do CineVerse, descrevendo as modificações implementadas e suas respectivas justificativas.

07/12/2026 – Aprimoramento da interface de seleção de assentos

Foi implementada uma legenda visual para identificar os diferentes estados dos assentos: disponíveis, selecionados e ocupados. Além disso, foram realizados ajustes na organização do mapa de assentos e na disposição das informações referentes à sessão.

Justificativa: Melhorar a usabilidade da plataforma, facilitar a identificação dos assentos e proporcionar uma experiência de navegação mais intuitiva, organizada e visualmente consistente.

6. Histórico de alterações

Esta seção apresenta o registro das principais atualizações realizadas durante o desenvolvimento do CineVerse, documentando as modificações implementadas, suas respectivas finalidades e contribuições para a evolução do projeto.

08/12/2026 — Atualização da estrutura e estilização da interface

Foi realizada uma atualização da estrutura HTML, com a inclusão da legenda de identificação dos assentos, do botão Salvar e do rodapé da página. Também foram desenvolvidos os estilos CSS correspondentes, incluindo efeitos visuais e interativos nos assentos e no botão. Além disso, foram implementados ajustes de responsividade, garantindo uma melhor adaptação da interface a diferentes tamanhos de tela.

Justificativa: Aprimorar a organização visual e a usabilidade do CineVerse, facilitar a identificação dos estados dos assentos e proporcionar uma experiência de navegação mais intuitiva, organizada e adaptável a dispositivos móveis.

Versão 3.0 — Identificação dos assentos e legenda

Nesta versão, foram adicionadas identificações individuais para os assentos e classes para representar seus diferentes estados: disponível, selecionado e ocupado                                                                                                                                                                                                                                                                                             Versão 4.0 — Finalização da estrutura HTML
Nesta versão, foi finalizada a estrutura HTML da página de seleção de assentos do CineVerse. Foi acrescentado o botão de salvar                                                                                                  Versão 5.0:                                                                                                 Foram acrescentados um contador de assentos selecionados e uma área de resumo da seleção, permitindo apresentar ao usuário informações sobre os assentos escolhidos. Também foi adicionado o botão “Limpar seleção”, além da manutenção do botão “Salvar”.

Registro da evolução do JavaScript — Cine Verse

Responsável pela implementação: Débora Ribeiro Mota
Responsável pelo planejamento: José William Bezerra Bonfim Neto

Versão 0.1 — Identificação automática dos assentos (RF01)

Foi implementada a identificação automática dos 50 assentos da sala de cinema, organizados em cinco fileiras de A a E, com dez assentos cada. O JavaScript passou a atribuir uma identificação individual a cada botão, como A1, A2 e B1, utilizando a estrutura HTML existente.

Versão 0.2 — Bloqueio dos assentos ocupados (RF03)

Foi criado um array para armazenar os assentos previamente ocupados. Esses assentos passaram a apresentar a cor cinza e foram desabilitados, impedindo que o usuário os selecionasse. Também foram realizados ajustes no CSS para diferenciar visualmente os estados dos assentos.

Versão 0.3 — Seleção e desmarcação dos assentos (RF02)

Foi implementada a interação com os assentos disponíveis. Ao clicar em um assento, ele passa da cor branca para a dourada, indicando sua seleção. Ao clicar novamente, retorna ao estado disponível. Também foi criado um array para armazenar os assentos selecionados.

Versão 0.4 — Contador de assentos selecionados (RF04)

Foi adicionado um contador que informa a quantidade de assentos selecionados pelo usuário. O valor é atualizado automaticamente sempre que um assento é selecionado ou desmarcado. Foram realizadas alterações no HTML, CSS e JavaScript.

Versão 0.5 — Resumo dos assentos selecionados (RF05)

Foi implementado um resumo que apresenta as identificações dos assentos selecionados. A listagem é atualizada automaticamente conforme as interações do usuário. Durante essa etapa, também foi corrigida uma duplicação do contador no HTML.

Versão 0.6 — Limpeza da seleção (RF06)

Foi adicionado o botão “Limpar seleção”, permitindo desmarcar todos os assentos selecionados de uma só vez. A funcionalidade também redefine o contador e o resumo, sem alterar os assentos previamente ocupados.

Versão 0.7 — Confirmação da reserva (RF07)

Foi implementado o funcionamento do botão “Salvar”, incluindo a validação de pelo menos um assento selecionado. Após a confirmação, os assentos reservados passam para o estado ocupado e ficam bloqueados. O sistema apresenta uma mensagem de sucesso e redefine o contador e o resumo da seleção.

Resultado final

O desenvolvimento ocorreu de forma incremental, com a implementação de uma nova funcionalidade em cada versão, preservando as funcionalidades anteriores. A aplicação foi desenvolvida utilizando HTML, CSS e JavaScript puro, seguindo o planejamento estabelecido pela equipe.

A reserva funciona de maneira simulada, sem armazenamento permanente dos dados.

⸻

Cine Verse — IFCE Campus Maranguape

Disciplina: Desenvolvimento WEB I

Professor: Thomaz Maia

Ano: 2026
