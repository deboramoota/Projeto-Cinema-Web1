# Planejamento JavaScript — Cine Verse

## 1. Identificação

- **Nome da aplicação:** Cine Verse
- **Contexto:** Sistema web de seleção e reserva de assentos em cinema.
- **Data de criação:** 07/12/2026
- **Última atualização:** 07/12/2026
- **Responsável pelo planejamento:** José William Bezerra Bonfim Neto (@williambonfimm)
- **Responsável pela implementação:** Débora Ribeiro Mota (@deboramoota)

---

## 2. Estratégia de funcionamento

A lógica da aplicação será desenvolvida utilizando JavaScript puro, aproveitando a estrutura HTML e as classes CSS existentes.

O mapa será composto por 50 assentos, distribuídos em cinco fileiras de dez lugares, identificados automaticamente pelo JavaScript.

Serão utilizados dois arrays:

- Um para armazenar as identificações dos assentos ocupados.
- Outro para controlar os assentos selecionados pelo usuário.

### Estados dos assentos

| Estado | Classe CSS | Cor |
| :--- | :--- | :--- |
| Disponível | `disponivel` | Branco |
| Selecionado | `selecionado` | Dourado |
| Ocupado | `ocupado` | Cinza-azulado |

A aplicação funcionará como uma simulação, sem armazenamento permanente de informações.

---

## 3. Tabela de planejamento das funcionalidades

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RF01** | Acessar a página. | `#assentos`, `.fileira`, `span` e `button`. | Percorrer as fileiras e seus respectivos botões, combinando a letra da fileira com uma numeração crescente para identificar individualmente cada assento. | `querySelectorAll()`, `querySelector()`, `forEach()`, `textContent`, `dataset` e `classList`. | Débora |
| **RF02** | Clicar em um assento disponível ou selecionado. | `.assento` | Verificar o estado do assento. Caso esteja disponível, adicionar sua identificação ao array de selecionados. Caso já esteja selecionado, removê-la. Atualizar sua classe CSS, a contagem e o resumo. | `addEventListener()`, `dataset`, `if/else`, `includes()`, `push()`, `indexOf()`, `splice()` e `classList`. | Débora |
| **RF03** | Acessar a página ou tentar selecionar um assento ocupado. | `.assento` | Consultar um array com identificações previamente definidas como ocupadas, aplicar a classe correspondente e desabilitar esses botões, impedindo sua seleção. | Array, `includes()`, `forEach()`, `if/else`, `dataset`, `classList` e `disabled`. | Débora |
| **RF04** | Selecionar, desmarcar, limpar ou confirmar uma seleção. | `#quantidade` | Consultar a quantidade de elementos presentes no array de selecionados e atualizar automaticamente o contador. | `length`, `querySelector()`, `textContent` e funções. | Débora |
| **RF05** | Selecionar, desmarcar, limpar ou confirmar uma seleção. | `#resumo` | Apresentar as identificações dos assentos selecionados, separadas por vírgulas. Caso não existam assentos selecionados, apresentar uma mensagem informativa. | `join()`, `textContent`, `if/else` e funções. | Débora |
| **RF06** | Clicar no botão Limpar seleção. | `#limpar` e `.assento`. | Retornar os assentos selecionados ao estado disponível, esvaziar o array de selecionados e atualizar a contagem e o resumo, preservando os assentos ocupados. | `addEventListener()`, `forEach()`, `classList`, arrays e funções. | Débora |
| **RF07** | Clicar no botão Salvar. | `#salvar` e `.assento`. | Verificar se existem assentos selecionados. Caso não existam, apresentar um aviso. Caso existam, confirmar a simulação da reserva, adicionar os assentos à lista de ocupados, alterar seus estados, desabilitá-los, limpar a seleção e atualizar a contagem e o resumo. | `addEventListener()`, `if/else`, `length`, `alert()`, `forEach()`, `push()`, `classList` e `disabled`. | Débora |

---

## 4. Adequações necessárias na interface

Para atender aos requisitos funcionais, deverão ser acrescentados os seguintes elementos à estrutura HTML:

| Elemento | Identificador previsto | Finalidade |
| :--- | :--- | :--- |
| Contador | `quantidade` | Apresentar a quantidade de assentos selecionados. |
| Resumo | `resumo` | Apresentar as identificações dos assentos selecionados. |
| Botão Limpar seleção | `limpar` | Permitir a remoção de toda a seleção. |

Os identificadores poderão ser ajustados durante o desenvolvimento, conforme as necessidades da equipe.

A quantidade e a posição dos assentos inicialmente ocupados serão definidas pela equipe.

---

## 5. Ordem prevista de implementação

| Etapa | Requisito | Funcionalidade |
| :---: | :---: | :--- |
| 01 | RF01 | Identificação automática dos assentos. |
| 02 | RF03 | Definição e bloqueio dos assentos ocupados. |
| 03 | RF02 | Seleção e desmarcação dos assentos. |
| 04 | RF04 | Atualização automática da contagem. |
| 05 | RF05 | Atualização do resumo da seleção. |
| 06 | RF06 | Limpeza da seleção. |
| 07 | RF07 | Confirmação da reserva. |

Essa ordem considera a dependência entre as funcionalidades, facilitando o desenvolvimento progressivo e a realização dos testes.

---

## 6. Revisões

| Data | Requisito | Mudança | Motivo |
| :--- | :--- | :--- | :--- |
| 07/12/2026 | RF01 a RF07 | Elaboração da versão inicial do planejamento JavaScript. | Definir a lógica e os recursos previstos antes da implementação. |

As mudanças significativas realizadas durante a implementação deverão ser registradas nesta seção, acompanhadas de suas respectivas justificativas.

---

**Cine Verse — IFCE Campus Maranguape**

**Disciplina:** Desenvolvimento WEB I

**Professor:** Thomaz Maia

**Ano:** 2026
