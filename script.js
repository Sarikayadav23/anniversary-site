let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if (i === index) {
            slide.classList.add("active");
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function playVideo() {
    document.getElementById("videoContainer").style.display = "block";
}

function showYesMessage() {
    document.getElementById("loveMessage").innerHTML =
        "I love you too baby 💖";
}

function showNoMessage() {
    document.getElementById("loveMessage").innerHTML =
        "Vapas jaao and click YES 😭 how dare you say no";
}
const startDate = new Date("May 27, 2025 00:00:00");

function updateCounter() {

    const now = new Date();

    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    document.getElementById("loveCounter").innerHTML =
        `💖 We've been together for ${days} days, ${hours} hours, and ${minutes} minutes 💖`;
}

updateCounter();

setInterval(updateCounter, 60000);

function showSecretMessage() {

    document.getElementById("secretText").innerHTML =
        "You are genuinely the best thing that ever happened to me. Thank you for loving me the way you do 💖.";
}

const text = "Happy 1 Year Anniversary Babyyyyyyy 💖";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

typeEffect();

const music = document.getElementById("bgMusic");

function toggleMusic() {

    if (music.paused) {

        music.play();

        document.getElementById("musicButton").innerHTML =
            "🎧 Music ON";

    } else {

        music.pause();

        document.getElementById("musicButton").innerHTML =
            "🔇 Music OFF";
    }
}

function showEggMessage() {

    document.getElementById("eggMessage").innerHTML =
        "Hehe 💖 I knew you'd click this. I love you endlessly cutu.";
}