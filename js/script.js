const questions = [
  {
    question: "ពាក្យគន្លឹះមួយណាប្រើសម្រាប់ប្រកាសអថេរ (Variable) ក្នុង JavaScript?",
    answers: [
      { text: "let", correct: true },
      { text: "string", correct: false },
      { text: "define", correct: false }
    ]
  },
  {
    question: "សញ្ញាអ្វីប្រើសម្រាប់ Comment មួយបន្ទាត់ក្នុង JavaScript?",
    answers: [
      { text: "<!-- -->", correct: false },
      { text: "//", correct: true },
      { text: "##", correct: false }
    ]
  },
  {
    question: "Method មួយណាប្រើសម្រាប់បង្ហាញសារក្នុង Browser Console?",
    answers: [
      { text: "print()", correct: false },
      { text: "write()", correct: false },
      { text: "console.log()", correct: true }
    ]
  },
  {
    question: "ក្រុមហ៊ុនណាជាអ្នកបង្កើត JavaScript?",
    answers: [
      { text: "Google", correct: false },
      { text: "Netscape", correct: true },
      { text: "Microsoft", correct: false }
    ]
  },
  {
    question: "ពាក្យគន្លឹះមួយណាប្រើសម្រាប់បង្កើតអថេរថេរ (Constant)?",
    answers: [
      { text: "let", correct: false },
      { text: "var", correct: false },
      { text: "const", correct: true }
    ]
  },
  {
    question: "Operator មួយណាប្រើសម្រាប់ប្រៀបធៀបស្មើគ្នាតឹងរឹង (Strict Equality)?",
    answers: [
      { text: "===", correct: true },
      { text: "==", correct: false },
      { text: "=", correct: false }
    ]
  },
  {
    question: "Function មួយណាបង្ហាញប្រអប់សារលើ Browser?",
    answers: [
      { text: "prompt()", correct: false },
      { text: "confirm()", correct: false },
      { text: "alert()", correct: true }
    ]
  },
  {
    question: "Loop មួយណាដំណើរការឡើងវិញ ដរាបណាលក្ខខណ្ឌនៅតែពិត?",
    answers: [
      { text: "switch", correct: false },
      { text: "while", correct: true },
      { text: "if", correct: false }
    ]
  },
  {
    question: "ពាក្យគន្លឹះមួយណាប្រើសម្រាប់បង្កើត Function?",
    answers: [
      { text: "function", correct: true },
      { text: "method", correct: false },
      { text: "def", correct: false }
    ]
  },
  {
    question: "Event មួយណាកើតឡើងនៅពេលចុច Button?",
    answers: [
      { text: "onhover", correct: false },
      { text: "onchange", correct: false },
      { text: "onclick", correct: true }
    ]
  }
];

const totalQuestions = questions.length;
const pointsPerQuestion = 100 / totalQuestions;
let currentQuestionIndex = 0;
let score = 0;

const questionTitle = document.getElementById('question-title');
const answerButtons = document.querySelectorAll('.answer .An');
const quizElement = document.getElementById('quiz');
const backButton = document.querySelector('.btn-back');

let showQuestion =()=> {
  const currentQuestion = questions[currentQuestionIndex];
  questionTitle.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  answerButtons.forEach((button, index) => {
    const answer = currentQuestion.answers[index];
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    button.disabled = false;
    button.classList.remove('correct', 'incorrect');
  });

  backButton.style.visibility = currentQuestionIndex === 0 ? 'hidden' : 'visible';
}

// let showFinalScore =()=> {
//   const correctAnswers = Math.round(score / pointsPerQuestion);
//   const performanceLabel = score === 100 ? 'Perfect score!' : score >= 80 ? 'Great work!' : score >= 60 ? 'Nice effort!' : 'Keep practicing!';

//   quizElement.innerHTML = `
//     <div class="result-screen">
//       <div class="result-header">
//         <span class="result-badge">Final Score</span>
//         <h2>${performanceLabel}</h2>
//       </div>
//       <div class="result-card">
//         <div class="score-circle">${Math.round(score)}</div>
//         <div class="result-details">
//           <p class="result-label">You answered</p>
//           <p class="result-value">${correctAnswers} / ${totalQuestions} correct</p>
//           <p class="result-note">Total score out of <strong>100</strong></p>
//         </div>
//       </div>
//       <button id="restart-btn">Try Again</button>
//     </div>
//   `;

//   const restartButton = document.getElementById('restart-btn');
//   restartButton.addEventListener('click', () => {
//     window.location.reload();
//   });
// }

let showFinalScore = () => {

  const correctAnswers =
    Math.round(score / pointsPerQuestion);

  let performanceLabel = "";
  let emoji = "";

  if (score === 100) {
    performanceLabel = "The Best!";
    emoji = "🏆🤩";
  }
  else if (score >= 50) {
    performanceLabel = "Good Job!";
    emoji = "😎👍";
  }
  else {
    performanceLabel = "Keep Practicing!";
    emoji = "😢";
  }

  quizElement.innerHTML = `
    <div class="result-screen">

      <div class="result-header">

        <span class="result-badge">
          Final Score
        </span>

        <div style="
          font-size:70px;
          margin:10px 0;
        ">
          ${emoji}
        </div>

        <h2>${performanceLabel}</h2>

      </div>

      <div class="result-card">

        <div class="score-circle">
          ${Math.round(score)}
        </div>

        <div class="result-details">

          <p class="result-label">
            You answered
          </p>

          <p class="result-value">
            ${correctAnswers}
            /
            ${totalQuestions}
            correct
          </p>

          <p class="result-note">
            Total score out of
            <strong>100</strong>
          </p>

        </div>

      </div>

      <button id="restart-btn">
        Try Again
      </button>

    </div>
  `;

  const restartButton =
    document.getElementById(
      "restart-btn"
    );

  restartButton.addEventListener(
    "click",
    () => {
      window.location.reload();
    }
  );
}

let handleAnswerClick = (event) => {
  const selectedButton = event.currentTarget;
  const isCorrect = selectedButton.dataset.correct === 'true';

  if (isCorrect) {
    score += pointsPerQuestion;
    selectedButton.classList.add('correct');
  } else {
    selectedButton.classList.add('incorrect');
  }

  answerButtons.forEach(button => button.disabled = true);

  currentQuestionIndex += 1;
  if (currentQuestionIndex < totalQuestions) {
    setTimeout(showQuestion, 500);
  } else {
    setTimeout(showFinalScore, 500);
  }
}

let handleBackClick =()=> {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    score -= pointsPerQuestion;
    if (score < 0) {
      score = 0;
    }
    showQuestion();
  }
}

answerButtons.forEach(button => {
  button.addEventListener('click', handleAnswerClick);
});

backButton.addEventListener('click', handleBackClick);

showQuestion();

