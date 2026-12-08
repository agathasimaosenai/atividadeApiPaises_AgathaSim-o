
const btnpesquisarPais = document.getElementById("btnpesquisar");
const btnlimparPais = document.getElementById("btnlimpar");
const resultadoPais = document.getElementById("resultado");

btnpesquisarPais.addEventListener("click", event => {
    event.preventDefault();

    const inputPais = document.getElementById("paisInput");
    const valorPais = inputPais.value.trim();

    if (valorPais === "") {
        alert("Por favor, insira um país válido.");
        return;
    }

    resultadoPais.innerHTML = "Pesquisando...";

    const traducoes = {
        "brasil": "brazil",
        "alemanha": "germany",
        "estados unidos": "united states",
        "reino unido": "united kingdom",
        "japao": "japan",
        "franca": "france",
        "espanha": "spain",
        "italia": "italy",
        "portugal": "portugal",
        "canada": "canada",
        "argentina": "argentina",
        "china": "china",
        "mexico": "mexico",
        "australia": "australia"
    };

    const nomeNormalizado = valorPais
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    const nomePesquisa = traducoes[nomeNormalizado] || nomeNormalizado;

    const url = `https://countries.dev/name/${encodeURIComponent(nomePesquisa)}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("País não encontrado!");
            }

            return response.json();
        })

        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error("País não encontrado!");
            }

            atribuirCampos(data[0]);
            resultadoPais.innerHTML = "País encontrado com sucesso!";
        })

        .catch(erro => {
            console.error("Erro ao buscar país:", erro);
            resultadoPais.innerHTML = "";
            alert("Não foi possível encontrar o país!");
        });
});


function atribuirCampos(data) {
    document.querySelector("#nome").value =
        data.name || "Não informado";

    document.querySelector("#nomeOficial").value =
        data.nativeName || data.name || "Não informado";

    document.querySelector("#capital").value =
        data.capital || "Não informado";

    document.querySelector("#continente").value =
        data.region || "Não informado";

    document.querySelector("#regiao").value =
        data.subregion || "Não informado";

    document.querySelector("#populacao").value =
        data.population
            ? data.population.toLocaleString("pt-BR")
            : "Não informado";

    document.querySelector("#idiomas").value =
        data.languages
            ? data.languages.map(idioma => idioma.name).join(", ")
            : "Não informado";

    document.querySelector("#moeda").value =
        data.currencies
            ? data.currencies.map(moeda => moeda.name).join(", ")
            : "Não informado";

    document.querySelector("#fuso").value =
        data.timezones
            ? data.timezones.join(", ")
            : "Não informado";

    document.querySelector("#bandeira").src =
        data.flags?.png || data.flags?.svg || "";

    document.querySelector("#bandeira").alt =
        "Bandeira de " + data.name;
}


btnlimparPais.addEventListener("click", event => {
    event.preventDefault();

    document.querySelector("#paisInput").value = "";
    document.querySelector("#nome").value = "";
    document.querySelector("#nomeOficial").value = "";
    document.querySelector("#capital").value = "";
    document.querySelector("#continente").value = "";
    document.querySelector("#regiao").value = "";
    document.querySelector("#populacao").value = "";
    document.querySelector("#idiomas").value = "";
    document.querySelector("#moeda").value = "";
    document.querySelector("#fuso").value = "";

    document.querySelector("#bandeira").src = "";
    document.querySelector("#bandeira").alt = "";

    resultadoPais.innerHTML = "";
});
