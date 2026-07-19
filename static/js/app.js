function tone(frequency, duration = 0.18, type = "sine") {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.connect(gain);
    gain.connect(context.destination);

    gain.gain.setValueAtTime(0.15, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

    oscillator.start();
    oscillator.stop(context.currentTime + duration);
}

function playWelcomeTune() {
    [523, 659, 784, 1047].forEach((note, index) => {
        setTimeout(() => tone(note, 0.25, "triangle"), index * 220);
    });
}

function mascotHello(element) {
    const speech = document.getElementById("mascotSpeech");
    if (speech) speech.textContent = "Hello, little learner! 🌟";
    element.style.transform = "scale(1.15)";
    setTimeout(() => element.style.transform = "", 350);
    playWelcomeTune();
}

function cheer() {
    playWelcomeTune();
    alert("You are doing amazing! ⭐");
}
