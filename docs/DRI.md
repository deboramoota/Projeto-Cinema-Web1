Cine Verse — Documento de Requisitos Iniciais (DRI)

1. Identificação

* Nome da aplicação: Cine Verse
* Contexto escolhido: Sistema web de seleção e reserva de assentos em cinema.
* Data de criação: 05/12/2026
* Data da última atualização: 05/12/2026

Integrantes da equipe

Débora Ribeiro Mota

* GitHub: @deboramoota
* Responsabilidade: Organização do repositório, elaboração do README e implementação JavaScript.

Lívia Martins de Castro

* GitHub: @liviacasttro
* Responsabilidade: Elaboração do wireframe e desenvolvimento HTML.

Ágatha Mille de Sousa Medeiros

* GitHub: @Batmilly
* Responsabilidade: Elaboração do DRI inicial e desenvolvimento CSS.

José William Bezerra Bonfim Neto

* GitHub: @williambonfimm
* Responsabilidade: Planejamento JavaScript, validação e elaboração do relatório de testes.

2. Descrição da aplicação

O Cine Verse é um sistema web desenvolvido como uma simulação de seleção e reserva de assentos em uma sala de cinema. A aplicação tem como público-alvo pessoas interessadas em escolher seus lugares antes de uma sessão, proporcionando uma experiência simples e intuitiva.

Por meio do sistema, o usuário poderá visualizar o mapa de assentos, identificar os lugares disponíveis e ocupados, selecionar e desmarcar assentos e acompanhar um resumo de suas escolhas. A aplicação será utilizada em ambiente web e terá caráter demonstrativo, sem realizar reservas ou pagamentos reais.

3. Requisitos funcionais

ID	Descrição
RF01	Apresentar um mapa de lugares identificados individualmente.
RF02	Permitir selecionar e desmarcar lugares disponíveis por meio de cliques.
RF03	Impedir a seleção de lugares previamente ocupados.
RF04	Atualizar automaticamente a quantidade de lugares selecionados pelo usuário.
RF05	Apresentar um resumo contendo os assentos selecionados pelo usuário.
RF06	Permitir limpar todos os assentos selecionados por meio de um controle na interface.
RF07	Exibir uma mensagem de confirmação após a conclusão da simulação da reserva.

4. Requisitos técnicos

ID	Tecnologia	Requisito
RT01	HTML	Utilizar tags semânticas para estruturar e organizar a página.
RT02	CSS	Utilizar Flexbox na construção e organização do mapa de lugares.
RT03	JavaScript	Implementar toda a lógica de funcionamento e interatividade.

5. Decisões iniciais da equipe

Questão	Decisão
Quantos lugares haverá no mapa?	A quantidade será definida pela equipe durante o planejamento da interface.
Como serão identificados?	Por letras nas fileiras e números nos assentos.
Como serão organizados?	Em fileiras, representando a disposição dos lugares de uma sala de cinema.
Como o usuário identificará os estados dos lugares?	Por cores diferentes para assentos disponíveis, selecionados e ocupados.
Quais informações serão apresentadas na página?	Mapa de assentos, identificação dos lugares, quantidade selecionada e resumo da escolha.

6. Histórico de alterações

Data	Alteração realizada	Motivo
05/12/2026	Criação da primeira versão do DRI.	Registrar a proposta da aplicação, os requisitos funcionais e técnicos e as decisões iniciais da equipe.
