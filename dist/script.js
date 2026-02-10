"use strict";
const quiz = document.getElementById("quiz");
const perguntaTexto = document.getElementById("perguntaTexto");
const pontuacaoTexto = document.getElementById("pontuacaoTexto");
const perguntas = document.getElementById("perguntas");
const respostas = document.getElementById("respostas");
const feedback = document.getElementById("feedback");
const result = document.getElementById("resultado");
const telaInicial = document.getElementById("telainicial");
const niveisPerguntas = document.querySelectorAll("[data-nivel]");
let perguntasFiltradas = [];
let perguntaAtual = 0;
let pontos = 0;
console.log(niveisPerguntas);
if (quiz) {
    quiz.style.display = "none";
}
niveisPerguntas.forEach((btn) => {
    btn.addEventListener("click", () => {
        const nivel = btn.dataset.nivel;
        if (nivel) {
            fetchQuestions(nivel);
        }
    });
});
function iniciarJogo() {
    if (!telaInicial)
        return;
    telaInicial.style.display = "none";
    if (quiz)
        quiz.style.display = "block";
    mostrarPergunta();
    atualizarStatus();
}
function atualizarStatus() {
    pontuacaoTexto.innerText = `Pontuação:${pontos}`;
    perguntaTexto.innerText = `Pergunta ${perguntaAtual + 1} de ${perguntasFiltradas.length}`;
}
async function fetchQuestions(nivel) {
    const res = await fetch("/src/perguntas.json");
    const data = await res.json();
    perguntasFiltradas = data[nivel];
    iniciarJogo();
}
function mostrarPergunta() {
    const question = perguntasFiltradas[perguntaAtual];
    perguntas.innerText = question.pergunta;
    respostas.innerText = "";
    question.respostas.forEach((resposta, indice) => {
        const btnResposta = document.createElement("button");
        btnResposta.innerText = resposta;
        btnResposta.classList.add("btn-resposta");
        btnResposta.addEventListener("click", () => verificarResposta(indice));
        respostas?.appendChild(btnResposta);
    });
}
function verificarResposta(indice) {
    const question = perguntasFiltradas[perguntaAtual];
    const btns = document.querySelectorAll(".btn-resposta");
    btns.forEach((btn) => (btn.disabled = true));
    if (indice === question.correta) {
        feedback.innerHTML = "";
        pontos++;
        const acertou = document.createElement("p");
        acertou.innerText = "Acertou!";
        acertou.classList.add("correta");
        feedback?.appendChild(acertou);
        atualizarStatus();
    }
    else {
        const errou = document.createElement("p");
        errou.innerText = "Errou!";
        errou.classList.add("errada");
        feedback?.appendChild(errou);
    }
    setTimeout(() => {
        perguntaAtual++;
        if (perguntaAtual < perguntasFiltradas.length) {
            mostrarPergunta();
            feedback.innerText = "";
            atualizarStatus();
        }
        else {
            mostrarResultado();
        }
    });
}
function mostrarResultado() {
    quiz.style.display = "none";
    result.style.display = "block";
    result.innerText = `Quiz finalizado! Sua pontuação foi de ${pontos} em ${perguntasFiltradas.length}`;
    const btnReiniciar = document.createElement("button");
    btnReiniciar.innerText = "Reiniciar Quiz";
    btnReiniciar.addEventListener("click", () => {
        pontos = 0;
        perguntaAtual = 0;
        telaInicial.style.display = "block";
        result.style.display = "none";
        result.innerText = "";
        feedback.innerText = "";
        iniciarJogo();
    });
    result.appendChild(btnReiniciar);
}
