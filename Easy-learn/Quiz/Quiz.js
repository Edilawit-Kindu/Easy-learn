
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";


// FIREBASE CONFIGURATION

const firebaseConfig = {
    apiKey: "AIzaSyB3BVfXpfk5Apl9zVKiTZJ08WiDcp2yRgA",
    authDomain: "easy-learn-db248.firebaseapp.com",
    projectId: "easy-learn-db248",
    storageBucket: "easy-learn-db248.firebasestorage.app",
    messagingSenderId: "86939519964",
    appId: "1:86939519964:web:1f9f2625090fcb812a5d19"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


// GOOGLE SHEETS API

const API_URL = "https://script.google.com/macros/s/AKfycby2snPKf8tqy8PeYvYsn3R_S8AYa7AWxStUPmw1wYZvW7Sf7MOA04REg5DM6KXmhGtz/exec";


// QUIZ VARIABLES

let allQuestions = [];
let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let answeredCount = 0;
let answered = false;
let timerInterval;
let timeLeft = 20 * 60;
let quizFinished = false;


// HTML ELEMENTS

const selectionPage = document.getElementById("selectionPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");

const gradeSelect = document.getElementById("gradeSelect");
const subjectSelect = document.getElementById("subjectSelect");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const retakeBtn = document.getElementById("retakeBtn");
const homeBtn = document.getElementById("homeBtn");

const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const optionsContainer = document.getElementById("optionsContainer");

const timer = document.getElementById("timer");
const feedback = document.getElementById("feedback");

const progressBar = document.getElementById("progressBar");
const loadingMessage = document.getElementById("loadingMessage");


// LOAD QUESTIONS

async function loadQuestions() {
    try {
        loadingMessage.textContent = "Loading questions...";
        startBtn.disabled = true;

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(
                `Server error: ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            console.error("Unexpected API response:", data);
            throw new Error(
                "The Google Sheets API did not return a list of questions."
            );
        }

        allQuestions = data;

        if (allQuestions.length === 0) {
            throw new Error("No questions were found in Google Sheets.");
        }

        updateSubjects();

        loadingMessage.textContent = "";

    } catch (error) {
        console.error("Question loading error:", error);

        loadingMessage.textContent =
            "Unable to load questions: " + error.message;

        startBtn.disabled = true;
    }
}


// UPDATE SUBJECTS

function updateSubjects() {
    const selectedGrade = gradeSelect.value;

    subjectSelect.innerHTML =
        '<option value="">Select Subject</option>';

    startBtn.disabled = true;

    if (!selectedGrade) {
        return;
    }

    const subjects = [
        ...new Set(
            allQuestions
                .filter(q => String(q.Grade) === selectedGrade)
                .map(q => String(q.Subject))
        )
    ].sort();

    subjects.forEach(subject => {
        const option = document.createElement("option");

        option.value = subject;
        option.textContent = subject;

        subjectSelect.appendChild(option);
    });
}


// CHECK SELECTION

function checkSelection() {
    startBtn.disabled =
        allQuestions.length === 0 ||
        !gradeSelect.value ||
        !subjectSelect.value;
}

gradeSelect.addEventListener("change", () => {
    updateSubjects();
    checkSelection();
});

subjectSelect.addEventListener("change", checkSelection);


// START QUIZ

function startQuiz() {

    // Require Google sign-in before starting.
    if (!auth.currentUser) {
        alert("Please sign in with Google before starting the quiz.");
        return;
    }

    const grade = gradeSelect.value;
    const subject = subjectSelect.value;

    quizQuestions = allQuestions.filter(q => {
        return String(q.Grade) === grade &&
               String(q.Subject) === subject;
    });

    if (quizQuestions.length !== 10) {
        alert(
            `This quiz currently has ${quizQuestions.length} questions. Please add exactly 10 questions to this grade and subject in Google Sheets.`
        );

        return;
    }

    // Randomize question order.
    quizQuestions = [...quizQuestions].sort(
        () => Math.random() - 0.5
    );

    currentQuestion = 0;
    score = 0;
    answeredCount = 0;
    timeLeft = 20 * 60;
    quizFinished = false;

    selectionPage.hidden = true;
    resultPage.hidden = true;
    quizPage.hidden = false;

    displayQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            finishQuiz(false);
        }
    }, 1000);
}


// DISPLAY QUESTION

function displayQuestion() {

    answered = false;

    nextBtn.disabled = true;

    feedback.textContent = "";
    feedback.className = "";

    const question = quizQuestions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    questionText.textContent = question.Question;

    progressBar.style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    const options = [
        { value: "A", text: question.OptionA },
        { value: "B", text: question.OptionB },
        { value: "C", text: question.OptionC },
        { value: "D", text: question.OptionD }
    ];

    options.forEach(option => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.textContent =
            `${option.value}. ${option.text}`;

        button.addEventListener("click", () => {
            selectAnswer(option.value, button);
        });

        optionsContainer.appendChild(button);
    });

    nextBtn.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Finish Quiz"
            : "Next Question";
}


// SELECT ANSWER

function selectAnswer(selected, selectedButton) {

    if (answered) return;

    answered = true;
    answeredCount++;

    const question = quizQuestions[currentQuestion];

    const correctAnswer =
        String(question.CorrectAnswer).trim().toUpperCase();

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {

        button.disabled = true;

        const optionLetter =
            button.textContent.trim().charAt(0);

        if (optionLetter === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {

        score++;

        feedback.textContent = "Correct answer!";
        feedback.className = "correct-text";

    } else {

        selectedButton.classList.add("incorrect");

        feedback.textContent =
            `Incorrect. The correct answer is ${correctAnswer}.`;

        feedback.className = "incorrect-text";
    }

    nextBtn.disabled = false;
}


// NEXT QUESTION

nextBtn.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        displayQuestion();
    } else {
        finishQuiz(true);
    }
});


// UPDATE TIMER

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


// SAVE QUIZ RESULT TO FIRESTORE

async function saveQuizResult(completed) {

    const user = auth.currentUser;

    const saveStatus = document.getElementById("saveStatus");

    if (!user) {
        saveStatus.textContent =
            "Please sign in to save your score.";
        return;
    }

    try {

        await addDoc(
            collection(db, "users", user.uid, "quizScores"),
            {
                grade: gradeSelect.value,
                subject: subjectSelect.value,
                score: score,
                totalQuestions: quizQuestions.length,

                percentage: Math.round(
                    (score / quizQuestions.length) * 100
                ),

                completedAt: serverTimestamp(),
                completed: completed
            }
        );

        saveStatus.textContent =
            "Your result was saved successfully!";

        console.log("Quiz result saved successfully!");

    } catch (error) {

        console.error("Saving error:", error);

        saveStatus.textContent =
            "Unable to save your result. Please try again.";
    }
}


// FINISH QUIZ

async function finishQuiz(completed = true) {

    if (quizFinished) return;

    quizFinished = true;

    clearInterval(timerInterval);

    quizPage.hidden = true;
    resultPage.hidden = false;

    const total = quizQuestions.length;

    const incorrect = answeredCount - score;
    const unanswered = total - answeredCount;

    const percentage =
        Math.round((score / total) * 100);

    document.getElementById("score").textContent =
        `${score}/${total}`;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("correctCount").textContent =
        score;

    document.getElementById("incorrectCount").textContent =
        incorrect;

    document.getElementById("unansweredCount").textContent =
        unanswered;

    document.getElementById("saveStatus").textContent =
        "Saving your result...";

    await saveQuizResult(completed);
}


// RETAKE QUIZ

retakeBtn.addEventListener("click", () => {
    startQuiz();
});


// CHOOSE ANOTHER QUIZ

homeBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    resultPage.hidden = true;
    selectionPage.hidden = false;
});


// START BUTTON

startBtn.addEventListener("click", startQuiz);


// LOAD QUESTIONS

loadQuestions();

