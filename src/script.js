// Versão 0.4 - Contador de assentos
// RF01, RF02, RF03 e RF04

const ocupados = ["A3", "A4", "B7", "C5", "C6", "D2", "E8"];

const selecionados = [];

const quantidade = document.querySelector("#quantidade");

function atualizarContador() {

    quantidade.textContent = selecionados.length;

}

const fileiras = document.querySelectorAll("#assentos .fileira");

fileiras.forEach(function (fileira) {

    const letra = fileira.querySelector("span").textContent;
    const botoes = fileira.querySelectorAll("button");

    botoes.forEach(function (botao, indice) {

        const identificacao = letra + (indice + 1);

        botao.textContent = identificacao;
        botao.dataset.assento = identificacao;

        botao.classList.add("assento");

        if (ocupados.includes(identificacao)) {

            botao.classList.add("ocupado");
            botao.disabled = true;

        } else {

            botao.classList.add("disponivel");

            botao.addEventListener("click", function () {

                if (selecionados.includes(identificacao)) {

                    const posicao = selecionados.indexOf(identificacao);
                    selecionados.splice(posicao, 1);

                    botao.classList.remove("selecionado");
                    botao.classList.add("disponivel");

                } else {

                    selecionados.push(identificacao);

                    botao.classList.remove("disponivel");
                    botao.classList.add("selecionado");

                }

                atualizarContador();

            });

        }

    });

});

atualizarContador();