"use strict";

// =====================================
// 1. AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 2. ANIMATED TYPING EFFECT
// =====================================

const typingText = document.getElementById("typing-text");

const roles = [
    "Aspiring Software Developer",
    "Python Programmer",
    "Web Development Learner",
    "Building Digital Experiences"
];

let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) {
        return;
    }

    const currentRole = roles[roleIndex];

    if (deleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    typingText.textContent = currentRole.substring(0, letterIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && letterIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && letterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =====================================
// 3. WEBSITE CONSOLE MESSAGE
// =====================================

console.log("Apochi's portfolio is running successfully!");