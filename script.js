const questionBank = [
  {
    category: "Estrutura da matéria",
    question: "Qual é a menor unidade que conserva as propriedades de um elemento químico?",
    answers: ["Molécula", "Átomo", "Célula", "Núcleo"],
    correct: 1,
    explanation: "O átomo é a menor unidade que mantém as propriedades químicas do elemento."
  },
  {
    category: "Tabela periódica",
    question: "Qual elemento possui o símbolo químico O?",
    answers: ["Ouro", "Ósmio", "Oxigênio", "Prata"],
    correct: 2,
    explanation: "O símbolo O representa o oxigênio."
  },
  {
    category: "Substâncias",
    question: "Qual alternativa representa uma substância composta?",
    answers: ["Fe", "O₂", "H₂O", "He"],
    correct: 2,
    explanation: "H₂O é composta por hidrogênio e oxigênio ligados."
  },
  {
    category: "Estados físicos",
    question: "Que mudança ocorre ao passar do estado líquido para o gasoso?",
    answers: ["Fusão", "Solidificação", "Vaporização", "Condensação"],
    correct: 2,
    explanation: "A passagem do líquido para o gás é chamada vaporização."
  },
  {
    category: "Misturas",
    question: "Qual destes exemplos é uma mistura homogênea?",
    answers: ["Água com areia", "Água e óleo", "Água salgada", "Granito"],
    correct: 2,
    explanation: "Na água salgada, o sal dissolve-se uniformemente e forma uma única fase."
  },
  {
    category: "Reações",
    question: "Em uma reação química, as substâncias que iniciam o processo são chamadas de:",
    answers: ["Produtos", "Reagentes", "Catalisadores", "Solutos"],
    correct: 1,
    explanation: "Reagentes são consumidos e transformados em produtos."
  },
  {
    category: "Ácido-base",
    question: "Qual substância é uma base comum?",
    answers: ["Vinagre", "Ácido sulfúrico", "Soda cáustica", "Água oxigenada"],
    correct: 2,
    explanation: "A soda cáustica (NaOH) é uma base."
  },
  {
    category: "Estrutura da matéria",
    question: "Qual partícula possui carga elétrica negativa?",
    answers: ["Próton", "Elétron", "Nêutron", "Núcleo"],
    correct: 1,
    explanation: "Os elétrons carregam carga elétrica negativa."
  },
  {
    category: "Tabela periódica",
    question: "Qual elemento é representado pelo símbolo Na?",
    answers: ["Nitrogênio", "Nióbio", "Sódio", "Neônio"],
    correct: 2,
    explanation: "Na é o símbolo do sódio."
  },
  {
    category: "Separação de misturas",
    question: "Qual método separa componentes por diferença de ponto de ebulição?",
    answers: ["Filtração", "Destilação", "Decantação", "Peneiração"],
    correct: 1,
    explanation: "Na destilação, os componentes são separados pela ebulição."
  },
  {
    category: "Ligações químicas",
    question: "Quando átomos compartilham elétrons, forma-se uma ligação:",
    answers: ["Iônica", "Covalente", "Metalica", "Nuclear"],
    correct: 1,
    explanation: "Na ligação covalente, elétrons são compartilhados entre átomos."
  },
  {
    category: "Massa",
    question: "Qual unidade é usada para medir massa no Sistema Internacional?",
    answers: ["Litro", "Metro", "Quilograma", "Mol"],
    correct: 2,
    explanation: "A unidade de massa no SI é o quilograma."
  },
  {
    category: "Gases",
    question: "Qual gás é usado pelas plantas na fotossíntese?",
    answers: ["Oxigênio", "Nitrogênio", "Gás carbônico", "Hidrogênio"],
    correct: 2,
    explanation: "As plantas utilizam gás carbônico (CO₂) na fotossíntese."
  },
  {
    category: "Estados físicos",
    question: "A passagem direta do estado sólido para o gasoso é chamada de:",
    answers: ["Fusão", "Condensação", "Sublimação", "Liquefação"],
    correct: 2,
    explanation: "Sublimação é a transformação direta de sólido em gás."
  },
  {
    category: "Concentração",
    question: "Em uma solução, o componente que está em maior quantidade geralmente é:",
    answers: ["Soluto", "Solvente", "Precipitado", "Catalisador"],
    correct: 1,
    explanation: "O solvente é o meio em maior quantidade no qual o soluto se dissolve."
  },
  {
    category: "Elementos",
    question: "Qual elemento químico é representado pela letra C?",
    answers: ["Cálcio", "Carbono", "Cloro", "Cobre"],
    correct: 1,
    explanation: "C é o símbolo do carbono."
  },
  {
    category: "Química ambiental",
    question: "Qual ação ajuda a reduzir a chuva ácida?",
    answers: ["Queimar mais carvão", "Controlar emissões de gases", "Usar mais plástico", "Cortar árvores"],
    correct: 1,
    explanation: "A redução das emissões de óxidos de enxofre e nitrogênio diminui a chuva ácida."
  },
  {
    category: "Reações",
    question: "Uma reação que libera energia na forma de calor é chamada de:",
    answers: ["Endotérmica", "Exotérmica", "Química lenta", "Neutralização apenas"],
    correct: 1,
    explanation: "Reações exotérmicas liberam energia para o ambiente."
  },
  {
    category: "Leis",
    question: "Na conservação das massas, os átomos em uma reação são:",
    answers: ["Criados", "Destruídos", "Reorganizados", "Eliminados"],
    correct: 2,
    explanation: "Os átomos são rearranjados, mas não criados nem destruídos."
  },
  {
    category: "Cálculos",
    question: "Quantas moléculas de hidrogênio existem em 2H₂?",
    answers: ["Uma", "Duas", "Quatro", "Oito"],
    correct: 1,
    explanation: "O coeficiente 2 indica duas moléculas de H₂."
  }
];

const levelTimes = { iniciante: 30, intermediario: 20, avancado: 15 };
const maxLives = 10;
let level = "iniciante";
let questions = [];
let current = 0;
let score = 0;
let lives = maxLives;
let streak = 0;
let bestStreak = 0;
let correctCount = 0;
let timeLeft = levelTimes[level];
let timerId = null;
let answering = false;
let soundEnabled = true;

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const soundButton = document.getElementById("soundButton");

document.querySelectorAll(".difficulty-card").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".difficulty-card").forEach(card => card.classList.remove("selected"));
    button.classList.add("selected");
    level = button.dataset.level;
  });
});

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function playTone(frequency, duration = 0.08) {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = frequency;
  oscillator.type = "sine";
  gain.gain.setValueAtTime(0.035, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
}

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.classList.toggle("muted", !soundEnabled);
  soundButton.setAttribute("aria-label", soundEnabled ? "Desativar som" : "Ativar som");
  if (soundEnabled) playTone(440);
});

function showScreen(screen) {
  [startScreen, gameScreen, resultScreen].forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
}

function startGame() {
  questions = shuffle(questionBank).slice(0, 10);
  current = 0;
  score = 0;
  lives = maxLives;
  streak = 0;
  bestStreak = 0;
  correctCount = 0;
  document.getElementById("questionTotal").textContent = questions.length;
  showScreen(gameScreen);
  renderQuestion();
}

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", () => showScreen(startScreen));

function renderQuestion() {
  answering = false;
  const item = questions[current];
  document.getElementById("questionNumber").textContent = current + 1;
  document.getElementById("score").textContent = String(score).padStart(3, "0");
  document.getElementById("category").textContent = item.category;
  document.getElementById("questionText").textContent = item.question;
  document.getElementById("progressFill").style.width = `${((current + 1) / questions.length) * 100}%`;
  updateHearts();

  const answerContainer = document.getElementById("answers");
  answerContainer.innerHTML = "";
  const feedback = document.getElementById("feedback");
  feedback.textContent = "";
  feedback.className = "feedback";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => selectAnswer(index));
    answerContainer.appendChild(button);
  });

  timeLeft = levelTimes[level];
  updateTimer();
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      selectAnswer(-1);
    }
  }, 1000);
}

function updateTimer() {
  document.getElementById("timeValue").textContent = timeLeft;
  const fullTime = levelTimes[level];
  const circumference = 119.38;
  document.getElementById("timerRing").style.strokeDashoffset =
    String(circumference - (timeLeft / fullTime) * circumference);
  document.getElementById("timer").classList.toggle("danger", timeLeft <= 3);
}

function updateHearts() {
  const hearts = document.getElementById("hearts");
  hearts.textContent = `${"♥ ".repeat(lives)}${"♡ ".repeat(maxLives - lives)}`.trim();
  hearts.setAttribute("aria-label", `${lives} tentativas restantes`);
}

function selectAnswer(index) {
  if (answering) return;
  answering = true;
  clearInterval(timerId);

  const item = questions[current];
  const isCorrect = index === item.correct;
  const buttons = [...document.querySelectorAll(".answer")];

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === item.correct) button.classList.add("correct");
    if (buttonIndex === index && !isCorrect) button.classList.add("wrong");
  });

  const feedback = document.getElementById("feedback");
  if (isCorrect) {
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    correctCount++;
    const timeBonus = timeLeft * 10;
    const streakBonus = streak >= 3 ? 50 : 0;
    score += 100 + timeBonus + streakBonus;
    feedback.textContent = `Correto! ${item.explanation}`;
    feedback.className = "feedback correct";
    document.getElementById("score").textContent = String(score).padStart(3, "0");
    playTone(620, 0.12);
  } else {
    lives--;
    streak = 0;
    updateHearts();
    feedback.textContent = index === -1
      ? `Tempo esgotado. ${item.explanation}`
      : `Não foi desta vez. ${item.explanation}`;
    feedback.className = "feedback wrong";
    playTone(180, 0.18);
  }

  setTimeout(() => {
    current++;
    if (lives <= 0 || current >= questions.length) {
      finishGame();
    } else {
      renderQuestion();
    }
  }, 1800);
}

function finishGame() {
  clearInterval(timerId);
  document.getElementById("finalScore").textContent = score;
  document.getElementById("finalCorrect").textContent = `${correctCount}/${questions.length}`;
  document.getElementById("finalStreak").textContent = bestStreak;

  const percent = correctCount / questions.length;
  let title = "Continue estudando!";
  let message = "Cada desafio ajuda a fixar um conceito novo.";
  let badge = "↻";
  if (percent >= 0.8) {
    title = "Excelente trabalho!";
    message = "Você dominou os principais conceitos desta missão.";
    badge = "✓";
  } else if (percent >= 0.5) {
    title = "Bom progresso!";
    message = "Você está no caminho certo. Revise e tente novamente.";
    badge = "★";
  }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
  document.getElementById("resultBadge").textContent = badge;
  showScreen(resultScreen);
}
