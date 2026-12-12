// RF06 - Limpar seleção
// Versão 0.6 - Limpar seleção
// RF01, RF02, RF03, RF04, RF05 e RF06

// Versão 0.5 - Resumo da seleção
// RF01, RF02, RF03, RF04 e RF05

const ocupados = ["A3", "A4", "B7", "C5", "C6", "D2", "E8"];

const selecionados = [];

const quantidade = document.querySelector("#quantidade");
const resumo = document.querySelector("#resumo");

function atualizarContador() {

    quantidade.textContent = selecionados.length;

}

function atualizarResumo() {

    if (selecionados.length === 0) {

        resumo.textContent = "Nenhum assento selecionado.";

    } else {

        resumo.textContent = "Assentos: " + selecionados.join(", ");

    }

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
                atualizarResumo();

            });

        }

    });

});

atualizarContador();
atualizarResumo();
const limpar = document.querySelector("#limpar");

limpar.addEventListener("click", function () {

    const botoesSelecionados = document.querySelectorAll(
        "#assentos .selecionado"
    );

    botoesSelecionados.forEach(function (botao) {

        botao.classList.remove("selecionado");
        botao.classList.add("disponivel");

    });

    selecionados.length = 0;

    atualizarContador();
    atualizarResumo();

});