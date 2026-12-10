// Versão 0.2 - Bloqueio dos assentos ocupados
// RF01 e RF03

const ocupados = ["A3", "A4", "B7", "C5", "C6", "D2", "E8"];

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

        }

    });

});