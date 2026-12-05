Cine Verse — Documento de Requisitos Iniciais (DRI)

1. Identificação

* Nome da aplicação: Cine Verse
* Contexto escolhido: Sistema web de seleção e reserva de assentos em cinema.
* Data de criação: 05/12/2026
* Última atualização: 05/12/2026

Integrantes da equipe

Integrante	Usuário do GitHub	Responsabilidade principal
Débora Ribeiro Mota	@deboramoota	Organização do repositório, elaboração do README e implementação JavaScript.
Lívia Martins de Castro	@liviacasttro	Elaboração do wireframe e desenvolvimento HTML.
Ágatha Mille de Sousa Medeiros	@Batmilly	Elaboração do DRI inicial e desenvolvimento CSS.
José William Bezerra Bonfim Neto	@williambonfimm	Planejamento JavaScript, validação e elaboração do relatório de testes.

2. Descrição da aplicação

O Cine Verse é um sistema web desenvolvido para simular a seleção e reserva de assentos em uma sala de cinema. A aplicação permitirá que o usuário visualize um mapa de lugares organizado por fileiras, identificando individualmente cada assento e seus respectivos estados.

Através da interface, o usuário poderá interagir com os assentos disponíveis, selecionar e desmarcar lugares, visualizar suas escolhas e acompanhar as informações referentes à seleção realizada. O sistema será desenvolvido utilizando HTML5, CSS3 e JavaScript, buscando oferecer uma experiência intuitiva, organizada e funcional. As reservas serão simuladas diretamente no navegador, sem realização de pagamentos ou reservas reais.

3. Requisitos funcionais

Os requisitos funcionais descrevem os comportamentos e as funcionalidades que a aplicação deverá apresentar.

ID	Descrição
RF01	Apresentar um mapa de assentos identificados individualmente por fileiras e números.
RF02	Permitir selecionar e desmarcar assentos disponíveis por meio de cliques.
RF03	Impedir a seleção de assentos previamente ocupados.
RF04	Diferenciar visualmente os assentos disponíveis, selecionados e ocupados.
RF05	Exibir a quantidade total de assentos selecionados pelo usuário.
RF06	Apresentar um resumo dos assentos selecionados, identificando suas fileiras e numerações.
RF07	Permitir limpar a seleção realizada e apresentar uma mensagem de confirmação quando a seleção for concluída.

4. Requisitos técnicos

ID	Tecnologia	Requisito
RT01	HTML5	Utilizar tags semânticas para estruturar e organizar os elementos da página.
RT02	CSS3	Utilizar Flexbox na construção e organização do mapa de assentos.
RT03	JavaScript	Implementar a lógica de funcionamento e interatividade da aplicação.

Organização técnica

* Manter os arquivos HTML, CSS e JavaScript separados.
* Utilizar nomes significativos para variáveis, funções, classes e identificadores.
* Organizar imagens e demais recursos em pastas apropriadas.
* Desenvolver a aplicação sem frameworks ou bibliotecas externas.
* Utilizar o GitHub para versionamento e colaboração.
* Disponibilizar a aplicação no GitHub Pages após sua conclusão.

5. Decisões iniciais da equipe

Questão	Decisão
Quantos lugares haverá no mapa?	A quantidade será definida pela equipe durante o planejamento da interface.
Como serão identificados?	Por letras nas fileiras e números nos assentos.
Como serão organizados?	Em fileiras, representando a disposição dos assentos de uma sala de cinema.
Como o usuário identificará os estados dos lugares?	Por diferenciação visual entre assentos disponíveis, selecionados e ocupados.
Quais informações serão apresentadas na página?	Mapa de assentos, identificação dos lugares, quantidade selecionada e resumo da seleção.
Como será realizada a reserva?	Por meio de uma simulação de seleção e confirmação de assentos no navegador.
Quais tecnologias serão utilizadas?	HTML5, CSS3 e JavaScript.

6. Histórico de alterações

Data	Alteração realizada	Motivo
05/12/2026	Criação da primeira versão do Documento de Requisitos Iniciais (DRI).	Registrar a proposta da aplicação, os requisitos funcionais e técnicos e as decisões iniciais da equipe.
