const quizData = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Trainer Marking Language",
    b: "Hyper Text Marketing Language",
    c: "Hyper Text Markup Language",
    d: "Hyper Tool Multi Language",
    correct: "c"
  },
  {
    question: "Which CSS property changes the text color?",
    a: "font-style",
    b: "color",
    c: "background-color",
    d: "text-shadow",
    correct: "b"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    a: "//",
    b: "<!-- -->",
    c: "#",
    d: "**",
    correct: "a"
  },
  {
    question: "Which tag is used to insert JavaScript into HTML?",
    a: "<javascript>",
    b: "<js>",
    c: "<script>",
    d: "<code>",
    correct: "c"
  }
];

const questionEl = document.getElementById('question');
const answerEls = document.querySelectorAll('.answer');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');
const quiz = document.getElementById('quiz');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
  let answer;
  answerEls.forEach(answerEl => {
    if(answerEl.checked) answer = answerEl.id;
  });
  return answer;
}

submitBtn.addEventListener('click', () => {
  const answer = getSelected();
  if(answer) {
    if(answer === quizData[currentQuiz].correct) score++;
    currentQuiz++;
    if(currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `
        <h2>You answered ${score}/${quizData.length} questions correctly ✅</h2>
        <button onclick="location.reload()">Restart Quiz</button>
      `;
    }
  }
});


