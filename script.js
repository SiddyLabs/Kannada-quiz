const alphabetPairs = [

    // Swaragalu

    { kannada: "ಅ", hindi: "अ" },
    { kannada: "ಆ", hindi: "आ" },
    { kannada: "ಇ", hindi: "इ" },
    { kannada: "ಈ", hindi: "ई" },
    { kannada: "ಉ", hindi: "उ" },
    { kannada: "ಊ", hindi: "ऊ" },
    { kannada: "ಋ", hindi: "ऋ" },
    { kannada: "ಎ", hindi: "ए" },
    { kannada: "ಏ", hindi: "ए" },
    { kannada: "ಐ", hindi: "ऐ" },
    { kannada: "ಒ", hindi: "ओ" },
    { kannada: "ಓ", hindi: "ओ" },
    { kannada: "ಔ", hindi: "औ" },

    // Vyanjanagalu

    { kannada: "ಕ", hindi: "क" },
    { kannada: "ಖ", hindi: "ख" },
    { kannada: "ಗ", hindi: "ग" },
    { kannada: "ಘ", hindi: "घ" },
    { kannada: "ಙ", hindi: "ङ" },

    { kannada: "ಚ", hindi: "च" },
    { kannada: "ಛ", hindi: "छ" },
    { kannada: "ಜ", hindi: "ज" },
    { kannada: "ಝ", hindi: "झ" },
    { kannada: "ಞ", hindi: "ञ" },

    { kannada: "ಟ", hindi: "ट" },
    { kannada: "ಠ", hindi: "ठ" },
    { kannada: "ಡ", hindi: "ड" },
    { kannada: "ಢ", hindi: "ढ" },
    { kannada: "ಣ", hindi: "ण" },

    { kannada: "ತ", hindi: "त" },
    { kannada: "ಥ", hindi: "थ" },
    { kannada: "ದ", hindi: "द" },
    { kannada: "ಧ", hindi: "ध" },
    { kannada: "ನ", hindi: "न" },

    { kannada: "ಪ", hindi: "प" },
    { kannada: "ಫ", hindi: "फ" },
    { kannada: "ಬ", hindi: "ब" },
    { kannada: "ಭ", hindi: "भ" },
    { kannada: "ಮ", hindi: "म" },

    { kannada: "ಯ", hindi: "य" },
    { kannada: "ರ", hindi: "र" },
    { kannada: "ಲ", hindi: "ल" },
    { kannada: "ವ", hindi: "व" },

    { kannada: "ಶ", hindi: "श" },
    { kannada: "ಷ", hindi: "ष" },
    { kannada: "ಸ", hindi: "स" },
    { kannada: "ಹ", hindi: "ह" },

    { kannada: "ಳ", hindi: "ळ" }

];

const startBtn = document.getElementById("start-btn");

const nextBtn = document.getElementById("next-btn");

const startScreen = document.getElementById("start-screen");

const quizScreen = document.getElementById("quiz-screen");

const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");

const letter = document.getElementById("letter");

const options = document.getElementById("options");

const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");

const questionCountSelect =
    document.getElementById("question-count");

let questions = [];

let currentQuestionIndex = 0;

let score = 0;

let currentCorrectAnswer = "";

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

function startQuiz() {

   const questionCount =
    parseInt(questionCountSelect.value);

if (
    isNaN(questionCount) ||
    questionCount < 5 ||
    questionCount > 47
) {

    alert("Please enter a number between 5 and 47");

    return;
} 

    questions = [...alphabetPairs]

        .sort(() => Math.random() - 0.5)

        .slice(0, questionCount);

    currentQuestionIndex = 0;

    score = 0;

    startScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {

    feedback.innerHTML = "";

    nextBtn.classList.add("hidden");

    options.innerHTML = "";

    const currentQuestion =
        questions[currentQuestionIndex];

    currentCorrectAnswer =
        currentQuestion.hindi;

    questionNumber.innerText =
        `Question ${currentQuestionIndex + 1} / ${questions.length}`;

    letter.innerText =
        currentQuestion.kannada;

    const allAnswers =
        alphabetPairs.map(pair => pair.hindi);

    let wrongAnswers =
        allAnswers.filter(
            answer => answer !== currentCorrectAnswer
        );

    wrongAnswers =
        wrongAnswers.sort(() => Math.random() - 0.5);

    const selectedWrong =
        wrongAnswers.slice(0, 3);

    const answerOptions = [

        currentCorrectAnswer,

        ...selectedWrong

    ].sort(() => Math.random() - 0.5);

    answerOptions.forEach(option => {

        const button =
            document.createElement("button");

        button.innerText = option;

        button.addEventListener("click", () => {

            checkAnswer(option, button);

        });

        options.appendChild(button);

    });

}

function checkAnswer(selectedAnswer, clickedButton) {

    const buttons =
        document.querySelectorAll("#options button");

    buttons.forEach(button => {

        button.disabled = true;

        if (button.innerText === currentCorrectAnswer) {

            button.classList.add("correct");
        }

    });

    if (selectedAnswer === currentCorrectAnswer) {

        score++;

        feedback.innerHTML =
            `✅ Correct!`;

    } else {

        clickedButton.classList.add("wrong");

        feedback.innerHTML =
            `❌ Wrong! Correct answer: ${currentCorrectAnswer}`;
    }

    nextBtn.classList.remove("hidden");
}

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
}

function showResult() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.innerHTML =
        `Final Score: ${score} / ${questions.length}`;
}