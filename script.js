const QUESTIONS = [
  {
    q: "Which movie marked Mahesh Babu’s debut as a lead actor?",
    options: ["Raja Kumarudu", "Murari", "Okkadu America", "Athadu"],
    answer: 0
  },
  {
    q: "Which Pawan Kalyan movie won the National Award for Best Feature Film in Telugu?",
    options: ["Kushi", "Jalsa", "Gabbar Singh", "Tholi Prema"],
    answer: 3
  },
  {
    q: "Who played the female lead in the movie 'Japan'?",
    options: ["Keerthy Suresh", "Sreeleela", "Anu Emmanuel", "Rashmika Mandanna"],
    answer: 1
  },
  {
    q: "What is the old character name of Pawan Kalyan in the movie “Teen Maar”?",
    options: ["Arjun Palwai", "Michael Velayudham", "Siddhu", "Sanjay Sahu"],
    answer: 0
  },
  {
    q: "Which of the following movies was produced by Pawan Kalyan himself under his own banner?",
    options: ["Cameraman Ganga Tho Rambabu", "Johnny", "Sardaar Gabbar Singh", "Vakeel Saab"],
    answer: 1
  }
];

// elements
const homePage = document.getElementById('home-page');
const quizCard = document.getElementById('quiz-card');
const startBtn = document.getElementById('start-btn');
const questionNumEl = document.getElementById('question-num');
const questionTextEl = document.getElementById('question-text');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const progressEl = document.getElementById('progress');
const timerEl = document.getElementById('timer');

let current = 0;
let score = 0;
let timer;
let timeLeft = 10;

// start quiz
startBtn.addEventListener('click', () => {
  homePage.style.display = 'none';
  quizCard.style.display = 'block';
  current = 0;
  score = 0;
  renderQuestion();
  startTimer();
});

// timer
function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      autoMoveToNext();
    }
  }, 1000);
}

function autoMoveToNext() {
  optionsEl.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
  nextBtn.disabled = false;
}

// render question
function renderQuestion() {
  clearInterval(timer);
  startTimer();
  nextBtn.disabled = true;
  const total = QUESTIONS.length;
  const qObj = QUESTIONS[current];
  questionNumEl.textContent = `${current + 1}.`;
  questionTextEl.textContent = qObj.q;
  optionsEl.innerHTML = '';

  qObj.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.dataset.index = idx;
    btn.addEventListener('click', () => onSelectOption(btn, idx));
    optionsEl.appendChild(btn);
  });

  progressEl.textContent = `${current + 1} of ${total} questions`;
}

// handle selection
function onSelectOption(button, idx) {
  const alreadyAnswered = optionsEl.querySelectorAll('.option-btn[disabled]').length > 0;
  if (alreadyAnswered) return;

  const correctIdx = QUESTIONS[current].answer;
  if (idx === correctIdx) {
    button.classList.add('correct');
    score++;
  } else {
    button.classList.add('wrong');
    const correctBtn = optionsEl.querySelector(`button[data-index="${correctIdx}"]`);
    if (correctBtn) correctBtn.classList.add('correct');
  }
  optionsEl.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
  nextBtn.disabled = false;
  clearInterval(timer);
}

// next question
nextBtn.addEventListener('click', () => {
  const total = QUESTIONS.length;
  if (current < total - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});

// show result
function showResult() {
  clearInterval(timer);
  quizCard.innerHTML = `
    <div class="result">
      <h2>${getResultTitle()}</h2>
      <p>Your score: ${score} / ${QUESTIONS.length}</p>
      <div style="margin-top:16px;">
        <button id="home-btn" class="btn-next">Home</button>
        <button id="restart" class="btn-next">Try Again</button>
      </div>
    </div>
  `;
  document.getElementById('restart').addEventListener('click', restartQuiz);
  document.getElementById('home-btn').addEventListener('click', goHome);
}

function getResultTitle() {
  const total = QUESTIONS.length;
  if (score === total) return '🎉 Fantastic! Perfect Score!';
  if (score >= total - 1) return '👍 Great job!';
  if (score >= Math.ceil(total / 2)) return '🙂 Nice try!';
  return '😕 Better luck next time';
}

function restartQuiz() {
  current = 0;
  score = 0;
  quizCard.innerHTML = document.getElementById('quiz-card').outerHTML;
  location.reload();
}

function goHome() {
  location.reload(); // simple and clean reset
}
