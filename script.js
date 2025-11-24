let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
    configurarPesquisa();
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ''; // Limpa o container antes de renderizar
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.Descrição}</p>
            <a href="${dado.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a>
        `;

        cardContainer.appendChild(article);
    }
}

function configurarPesquisa() {
    const barraPesquisa = document.getElementById("barra-pesquisa");
    barraPesquisa.addEventListener("input", () => {
        const termoPesquisa = barraPesquisa.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            return dado.nome.toLowerCase().includes(termoPesquisa) ||
                   dado.Descrição.toLowerCase().includes(termoPesquisa);
        });
        renderizarCards(dadosFiltrados);
    });
}

iniciarBusca();
