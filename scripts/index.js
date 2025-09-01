const questoes = [
  {
    question: "Qual maior time do Nordeste?",
    respostas: ["Ceará", "Ferroviário", "Fortaleza", "Iguatu"],
    correct: 2
  },
  {
    question: "Qual linguagem o navegador entende?",
    respostas: ["Python", "JavaScript", "C++", "Java"],
    correct: 1
  },
  {
    question: "A maior dúvida de todos os tempos:",
    respostas: ["Biscoito", "Bolacha"],
    correct: 1
  },
  {
    question: "Quem ganhou a Copa do Mundo de 2014?",
    respostas: ["Itália", "França", "Alemanha", "Brasil"],
    correct: 2
  },
  {
    question: "Quem é o melhor professor do curso de ADS?",
    respostas: ["Renato", "Magno", "Caio", "Thales"],
    correct: 3
  }
];

/* exibe pergunta na tela */
let currentQuestion = 0;

const questaoEl = document.getElementById("questao");
const respostaEl = document.getElementById("respostas");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

function mostrarQuestao() {
  const q = questoes[currentQuestion];
  questaoEl.textContent = q.question;
  respostaEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";

  q.respostas.forEach((resposta, index) => {
    const btn = document.createElement("button");
    btn.textContent = resposta;
    btn.onclick = () => checkResposta(index);
    respostaEl.appendChild(btn);
  });
}

/* verifica se a resposta tá correta */
function checkResposta(selectedIndex) {
  const q = questoes[currentQuestion];
  const buttons = respostaEl.querySelectorAll("button");

  buttons.forEach((btn, index) => {
    if (index === q.correct) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
    btn.disabled = true;
  });

  if (selectedIndex === q.correct) {
    feedbackEl.textContent = "✅ Resposta correta";
  } else {
    feedbackEl.textContent = "❌ Resposta incorreta";
  }

  nextBtn.style.display = "block";
}

/* próxima pergunta */
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questoes.length) {
    mostrarQuestao();
  } else {
    questaoEl.textContent = "Quiz concluído!";
    respostaEl.innerHTML = "";
    feedbackEl.textContent = "Você é uma máquina 🚀!";
    nextBtn.style.display = "none";
  }
});

mostrarQuestao();