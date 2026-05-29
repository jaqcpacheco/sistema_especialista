const pergunta = document.getElementById("pergunta");
const botoes = document.getElementById("botoes");
const resultado = document.getElementById("resultado");

let respostas = {};

function mostrarPergunta(texto, sim, nao){

    pergunta.innerHTML = `<h3>${texto}</h3>`;

    botoes.innerHTML = `
        <button onclick="${sim}">Sim</button>
        <button onclick="${nao}">Não</button>
    `;
}

iniciar();

function iniciar(){

    respostas = {};
    resultado.innerHTML = "";

    mostrarPergunta(
        "Deseja trabalhar com desenvolvimento Web?",
        "webSim()",
        "webNao()"
    );
}

function webSim(){

    mostrarPergunta(
        "Você prefere Front-end?",
        "frontSim()",
        "frontNao()"
    );
}

function webNao(){

    mostrarPergunta(
        "Seu foco é desenvolvimento de jogos?",
        "jogosSim()",
        "jogosNao()"
    );
}

function frontSim(){

    mostrarPergunta(
        "Deseja criar interfaces modernas?",
        "mostrarResultado('JavaScript')",
        "mostrarResultado('TypeScript')"
    );
}

function frontNao(){

    mostrarPergunta(
        "Deseja trabalhar com aplicações corporativas?",
        "mostrarResultado('Java')",
        "mostrarResultado('PHP')"
    );
}

function jogosSim(){

    mostrarPergunta(
        "Prefere jogos indie e 2D?",
        "mostrarResultado('C#')",
        "mostrarResultado('C++')"
    );
}

function jogosNao(){

    mostrarPergunta(
        "Tem interesse em Inteligência Artificial?",
        "iaSim()",
        "hardwarePergunta()"
    );
}

function iaSim(){

    mostrarPergunta(
        "Prefere uma linguagem fácil de aprender?",
        "mostrarResultado('Python')",
        "mostrarResultado('R')"
    );
}

function hardwarePergunta(){

    mostrarPergunta(
        "Deseja trabalhar com hardware?",
        "mostrarResultado('C')",
        "mostrarResultado('Go')"
    );
}

function mostrarResultado(linguagem){

    pergunta.innerHTML = "Resultado";

    botoes.innerHTML = `
      <button onclick="iniciar()">
        Reiniciar
      </button>
    `;

    resultado.innerHTML =
      `✅ Linguagem recomendada: ${linguagem}`;
}