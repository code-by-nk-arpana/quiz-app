// array of question objects
const questions = [
    {
        text: "What does HTML stands for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "None of These"],
        answer: "Hyper Text Markup Language"
    },
    {
        text: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "JavaScript"],
        answer: "CSS"
    },
    {
        text: "Which symbol is used for id in CSS?",
        options: [".", "#", "*", "@"],
        answer: "#"
    },
    {
        text: "What does JS stands for?",
        options: ["Java Source", "JavaScript", "Just Style", "Java Server"],
        answer: "JavaScript"
    },
    {
        text: "Which method adds an item to end of an array?",
        options: ["push()", "pop()", "shift()", "add()"],
        answer: "push()"
    },
    {
        text: "What does DOM stands for?",
        options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "None"],
        answer: "Document Object Model"
    },
    {
        text: "Which text is used for largest heading in HTML?",
        options: ["<h6>", "<h3>", "<h1>", "<heading>"],
        answer: "<h1>"
    },
    {
        text: "What is localStorage used for?",
        options: ["Styling", "Storing data in browser", "Making API calls", "Animation"],
        answer: "Storing data in browser"
    },
    {
        text: "Which operator is used for strict equality in JS?",
        options: ["==", "=", "===", "!="],
        answer: "==="
    },
    {
        text: "What does CSS flexbox property 'justfy-content' do?",
        options: ["Align items vertically", "Align items horizontally", "Adds Margin", "Changes font"],
        answer: "Align items horizontally"
    }
];

// quiz stats variables
let currentIndex = 0; // which question we're on
let score = 0; // how many correct answers
let answered = false; // prevent clicking multiple options

// grab elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');

// function to show a specific screen and hide others 
function showScreen(screen) {
  startScreen.classList.add('hidden');
  questionScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  screen.classList.remove('hidden');
}

// function to load current question
function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];

  // update question number
  questionNumber.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  // update question text
  questionText.textContent = q.text;

  // update progress bar width
  const progress = ((currentIndex) / questions.length) * 100;
  progressFill.style.width = progress + '%';

  // clear previous options
  optionsContainer.innerHTML = '';

  // create option buttons dynamically
  q.options.forEach(function(option) {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.textContent = option;
    btn.addEventListener('click', function() {
      selectOption(btn, option, q.answer);
    });
    optionsContainer.appendChild(btn);
  });

  // start timer for this question
  startTimer();
}

// start quiz
document.getElementById('start-btn').addEventListener('click', function() {
  currentIndex = 0;
  score = 0;
  showScreen(questionScreen);
  loadQuestion();
});

// function to handle option selection
function selectOption(selectedBtn, selectedAnswer, correctAnswer) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);  // stop timer when answered

  // check if correct
  if (selectedAnswer === correctAnswer) {
    selectedBtn.classList.add('correct');
    score++;
  } else {
    selectedBtn.classList.add('wrong');
    wrongCount++;
    // show correct answer in green
    document.querySelectorAll('.option-btn').forEach(function(btn) {
      if (btn.textContent === correctAnswer) {
        btn.classList.add('correct');
      }
    });
  }

  updateScoreTracker();

  // wait 1 second then move to next question
  setTimeout(function() {
    currentIndex++;
    if (currentIndex < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

// function to show result screen
function showResult() {
  showScreen(resultScreen);

  const percentage = (score / questions.length) * 100;

  // emoji and title based on score
  if (percentage === 100) {
    document.getElementById('result-emoji').textContent = '🏆';
    document.getElementById('result-title').textContent = 'Perfect Score!';
  } else if (percentage >= 70) {
    document.getElementById('result-emoji').textContent = '🎉';
    document.getElementById('result-title').textContent = 'Great Job!';
  } else if (percentage >= 40) {
    document.getElementById('result-emoji').textContent = '😊';
    document.getElementById('result-title').textContent = 'Good Effort!';
  } else {
    document.getElementById('result-emoji').textContent = '💪';
    document.getElementById('result-title').textContent = 'Keep Practicing!';
  }

  document.getElementById('result-score').textContent =
    `You scored ${score} out of ${questions.length}`;
}

/// restart quiz
document.getElementById('restart-btn').addEventListener('click', function() {
  currentIndex = 0;
  score = 0;
  wrongCount = 0;
  updateScoreTracker();
  showScreen(questionScreen);
  loadQuestion();
});

// ---- TIMER ----
let timerInterval = null;
let timeLeft = 15;

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 15;
  updateTimerDisplay();

  timerInterval = setInterval(function() {
    timeLeft--;
    updateTimerDisplay();

    // warning when 5 seconds left
    if (timeLeft <= 5) {
      document.getElementById('timer-count').classList.add('warning');
    }

    // time's up — move to next question
    if (timeLeft === 0) {
      clearInterval(timerInterval);
      // count as wrong
      wrongCount++;
      updateScoreTracker();
      setTimeout(function() {
        currentIndex++;
        if (currentIndex < questions.length) {
          loadQuestion();
        } else {
          showResult();
        }
      }, 500);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const timerEl = document.getElementById('timer-count');
  timerEl.textContent = timeLeft;
  timerEl.classList.remove('warning');
  if (timeLeft <= 5) timerEl.classList.add('warning');
}

// ---- SCORE TRACKER ----
let wrongCount = 0;

function updateScoreTracker() {
  document.getElementById('correct-count').textContent = score;
  document.getElementById('wrong-count').textContent = wrongCount;
  document.getElementById('remaining-count').textContent = questions.length - currentIndex - 1;

  // update score bar
  const percentage = (score / questions.length) * 100;
  document.getElementById('score-fill').style.width = percentage + '%';
}

// START BUTTON 
document.getElementById('start-btn').addEventListener('click', function() {
  currentIndex = 0;
  score = 0;
  wrongCount = 0;
  updateScoreTracker();
  showScreen(questionScreen);
  loadQuestion();
});