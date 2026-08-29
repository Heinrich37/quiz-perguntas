const progressoEl = document.getElementById('progresso');
const perguntaEl = document.getElementById('pergunta');
const opcoesEl = document.getElementById('opcoes');
const areaPergunta = document.getElementById('areaPergunta');
const areaResultado = document.getElementById('areaResultado');
const resultadoTextoEl = document.getElementById('resultadoTexto');
const btnReiniciar = document.getElementById('btnReiniciar');

let indiceAtual = 0;
let acertos = 0;

function mostrarPergunta() {
    const dadosPergunta = PERGUNTAS[indiceAtual];
    progressoEl.textContent = `Pergunta ${indiceAtual + 1} de ${PERGUNTAS.length}`;
    perguntaEl.textContent = dadosPergunta.pergunta;

    opcoesEl.innerHTML = '';
    dadosPergunta.opcoes.forEach((opcao, indice) => {
        const botao = document.createElement('button');
        botao.textContent = opcao;
        botao.addEventListener('click', () => responder(indice));
        opcoesEl.appendChild(botao);
    });
}

function responder(indiceEscolhido) {
    const dadosPergunta = PERGUNTAS[indiceAtual];
    const botoes = opcoesEl.querySelectorAll('button');

    botoes.forEach((botao, indice) => {
        botao.disabled = true;
        if (indice === dadosPergunta.respostaCorreta) {
            botao.classList.add('correta');
        } else if (indice === indiceEscolhido) {
            botao.classList.add('errada');
        }
    });

    if (indiceEscolhido === dadosPergunta.respostaCorreta) {
        acertos++;
    }

    setTimeout(proximaPergunta, 900);
}

function proximaPergunta() {
    indiceAtual++;
    if (indiceAtual < PERGUNTAS.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    areaPergunta.style.display = 'none';
    areaResultado.style.display = 'block';
    resultadoTextoEl.textContent = `Voce acertou ${acertos} de ${PERGUNTAS.length} perguntas!`;
}

function reiniciarQuiz() {
    indiceAtual = 0;
    acertos = 0;
    areaPergunta.style.display = 'block';
    areaResultado.style.display = 'none';
    mostrarPergunta();
}

btnReiniciar.addEventListener('click', reiniciarQuiz);

mostrarPergunta();
