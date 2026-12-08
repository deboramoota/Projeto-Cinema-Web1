// Versão 0.1 - Identificação automática dos assentos
// RF01

const fileiras = document.querySelectorAll("#assentos .fileira");

fileiras.forEach(function (fileira) {

    const letra = fileira.querySelector("span").textContent;
    const botoes = fileira.querySelectorAll("button");

    botoes.forEach(function (botao, indice) {

        const identificacao = letra + (indice + 1);

        botao.textContent = identificacao;
        botao.dataset.assento = identificacao;

        botao.classList.add("assento", "disponivel");

    });

});