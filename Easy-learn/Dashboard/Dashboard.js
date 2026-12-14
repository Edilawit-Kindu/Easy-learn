
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";


// Firebase configuration

const firebaseConfig = {
    apiKey: "AIzaSyB3BVfXpfk5Apl9zVKiTZJ08WiDcp2yRgA",
    authDomain: "easy-learn-db248.firebaseapp.com",
    projectId: "easy-learn-db248",
    storageBucket: "easy-learn-db248.firebasestorage.app",
    messagingSenderId: "86939519964",
    appId: "1:86939519964:web:1f9f2625090fcb812a5d19"
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const provider = new GoogleAuthProvider();


// HTML elements

const signInButton = document.getElementById("google-signin");
const accountStatus = document.getElementById("account-status");
const scoresList = document.getElementById("scores-list");
const emptyMessage = document.getElementById("empty-message");
const streakCount = document.getElementById("streak-count");


// Google sign-in

async function handleGoogleSignIn() {
    try {
        await signInWithPopup(auth, provider);
    } catch (error) {
        console.error("Google sign-in error:", error);
        accountStatus.textContent = error.message;
    }
}


// Google sign-out

async function handleSignOut() {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Sign-out error:", error);
    }
}


// Display previous quiz results

async function loadQuizResults(user) {
    scoresList.innerHTML = "";
    emptyMessage.textContent = "Loading results...";

    try {
        const scoresRef = collection(
            db,
            "users",
            user.uid,
            "quizScores"
        );

        const scoresQuery = query(
            scoresRef,
            orderBy("completedAt", "desc")
        );

        const snapshot = await getDocs(scoresQuery);

        if (snapshot.empty) {
            emptyMessage.textContent =
                "No quiz results available yet.";
            return;
        }

        emptyMessage.textContent = "";

        snapshot.forEach((documentSnapshot) => {
            const data = documentSnapshot.data();

            const row = document.createElement("tr");

            const quizCell = document.createElement("td");
            const scoreCell = document.createElement("td");
            const dateCell = document.createElement("td");

            quizCell.textContent =
                `${data.grade || ""} - ${data.subject || "Quiz"}`;

            scoreCell.textContent =
                `${data.score}/${data.totalQuestions}`;

            const date = data.completedAt?.toDate();

            dateCell.textContent = date
                ? date.toLocaleDateString()
                : "Date unavailable";

            row.appendChild(quizCell);
            row.appendChild(scoreCell);
            row.appendChild(dateCell);

            scoresList.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading quiz results:", error);
        emptyMessage.textContent =
            "Could not load quiz results.";
    }
}


// Convert a date into a calendar-day number

function getDayNumber(date) {
    return Math.floor(
        Date.UTC(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        ) / 86400000
    );
}


// Calculate learning streak

async function loadLearningStreak(user) {

    streakCount.textContent = "0";

    try {
        const scoresRef = collection(
            db,
            "users",
            user.uid,
            "quizScores"
        );

        const snapshot = await getDocs(scoresRef);

        const completedDays = new Set();

        snapshot.forEach((documentSnapshot) => {

            const data = documentSnapshot.data();

            // Only normally completed quizzes count.
            if (data.completed !== true) {
                return;
            }

            if (!data.completedAt) {
                return;
            }

            const completedDate = data.completedAt.toDate();

            // Store the local calendar date as a day number.
            const dayNumber = getDayNumber(completedDate);

            completedDays.add(dayNumber);
        });

        if (completedDays.size === 0) {
            streakCount.textContent = "0";
            return;
        }

        // Sort completed days from newest to oldest.
        const sortedDays = Array.from(completedDays)
            .sort((a, b) => b - a);

        const today = getDayNumber(new Date());
        const yesterday = today - 1;

        const latestDay = sortedDays[0];

        // If the latest completed quiz was before yesterday,
        // the current streak has already ended.
        if (latestDay < yesterday) {
            streakCount.textContent = "0";
            return;
        }

        // Count consecutive calendar days.
        let streak = 0;
        let expectedDay = latestDay;

        for (const day of sortedDays) {

            if (day === expectedDay) {
                streak++;
                expectedDay--;
            } else if (day < expectedDay) {
                break;
            }
        }

        streakCount.textContent = streak;

    } catch (error) {
        console.error("Error loading learning streak:", error);
        streakCount.textContent = "0";
    }
}


// Authentication state

onAuthStateChanged(auth, async function(user) {

    if (user) {

        accountStatus.textContent =
            "Signed in as " + (user.displayName || user.email);

        signInButton.textContent = "Sign out";
        signInButton.onclick = handleSignOut;

        // Load previous quiz scores.
        await loadQuizResults(user);

        // Calculate and display learning streak.
        await loadLearningStreak(user);

    } else {

        accountStatus.textContent = "You are not signed in.";

        signInButton.textContent = "Sign in with Google";
        signInButton.onclick = handleGoogleSignIn;

        scoresList.innerHTML = "";

        emptyMessage.textContent =
            "Sign in to see your quiz results.";

        streakCount.textContent = "0";
    }

});





