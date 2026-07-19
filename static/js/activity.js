const activity = window.ACTIVITY_NAME;
const title = document.getElementById("activityTitle");
const question = document.getElementById("question");
const visual = document.getElementById("visualArea");
const answers = document.getElementById("answerArea");
const feedback = document.getElementById("feedback");
const scoreEl = document.getElementById("score");

let score = 0;
let currentAnswer = "";
let currentText = "";

const activities = {
    alphabet: {
        title: "Alphabet Adventure",
        rounds: [
            {q: "Which letter is A?", visual: "🍎", answer: "A", options: ["A","B","C"]},
            {q: "Which letter is B?", visual: "⚽", answer: "B", options: ["D","B","A"]},
            {q: "Which letter is C?", visual: "🐱", answer: "C", options: ["C","E","B"]}
        ]
    },
    numbers: {
        title: "Number Fun",
        rounds: [
            {q: "How many stars?", visual: "⭐ ⭐", answer: "2", options: ["1","2","3"]},
            {q: "How many apples?", visual: "🍎 🍎 🍎", answer: "3", options: ["2","3","4"]},
            {q: "How many balloons?", visual: "🎈 🎈 🎈 🎈", answer: "4", options: ["3","4","5"]}
        ]
    },
    colors: {
        title: "Color Match",
        rounds: [
            {q: "Which one is red?", visual: "RED", answer: "red", options: ["red","blue","green"], colors: true},
            {q: "Which one is blue?", visual: "BLUE", answer: "blue", options: ["yellow","blue","pink"], colors: true},
            {q: "Which one is green?", visual: "GREEN", answer: "green", options: ["green","orange","purple"], colors: true}
        ]
    },
    shapes: {
        title: "Shape Explorer",
        rounds: [
            {q: "Which shape is a circle?", shape: "circle", answer: "Circle", options: ["Square","Circle","Triangle"]},
            {q: "Which shape is a square?", shape: "square", answer: "Square", options: ["Circle","Square","Triangle"]},
            {q: "Which shape is a triangle?", shape: "triangle", answer: "Triangle", options: ["Triangle","Circle","Square"]}
        ]
    },
    candies: {
        title: "Candy Counting",
        rounds: [
            {q: "Count the candies!", visual: "🍬 🍬", answer: "2", options: ["1","2","3"]},
            {q: "Count the lollipops!", visual: "🍭 🍭 🍭", answer: "3", options: ["2","3","4"]},
            {q: "Count the cupcakes!", visual: "🧁 🧁 🧁 🧁", answer: "4", options: ["3","4","5"]}
        ]
    }
};

let roundIndex = 0;

function speak(text) {
    currentText = text;
    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.85;
        utterance.pitch = 1.25;
        speechSynthesis.speak(utterance);
    }
}

function repeatQuestion() {
    speak(currentText || question.textContent);
}

function renderRound() {
    const set = activities[activity] || activities.alphabet;
    title.textContent = set.title;

    if (roundIndex >= set.rounds.length) {
        question.textContent = "Wonderful work!";
        visual.textContent = "🏆 ⭐ 🍭";
        answers.innerHTML = "";
        feedback.textContent = `You scored ${score} stars!`;
        saveProgress();
        playWelcomeTune();
        return;
    }

    const round = set.rounds[roundIndex];
    currentAnswer = round.answer;
    question.textContent = round.q;
    speak(round.q);
    feedback.textContent = "";
    visual.innerHTML = "";

    if (round.colors) {
        const word = document.createElement("div");
        word.className = "color-swatch";
        word.style.background = round.answer;
        visual.appendChild(word);
    } else if (round.shape) {
        const shape = document.createElement("div");
        shape.className = `shape ${round.shape}`;
        visual.appendChild(shape);
    } else {
        visual.textContent = round.visual || "";
    }

    answers.innerHTML = "";
    round.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.textContent = option;
        if (round.colors) button.style.borderBottom = `10px solid ${option}`;
        button.onclick = () => checkAnswer(option);
        answers.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (selected === currentAnswer) {
        score += 1;
        scoreEl.textContent = score;
        feedback.textContent = "Correct! Amazing! ⭐";
        tone(784, .25, "triangle");
        setTimeout(() => {
            roundIndex += 1;
            renderRound();
        }, 900);
    } else {
        feedback.textContent = "Try again—you can do it! 💪";
        tone(220, .18, "sine");
    }
}

async function saveProgress() {
    const total = activities[activity].rounds.length;
    const percent = Math.round((score / total) * 100);

    try {
        await fetch("/save-progress", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({activity, score: percent})
        });
    } catch (error) {
        console.error("Progress could not be saved.");
    }
}

renderRound();
