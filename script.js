
/* =========================================
   PAGE NAVIGATION
========================================= */

function goTo(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    if (nextPage) {
        nextPage.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

/* =========================================
   FLOATING HEARTS
========================================= */

const heartContainer = document.querySelector(".floating-hearts");

if (heartContainer) {
    heartContainer.querySelectorAll("span").forEach(function(heart, index) {
        heart.style.animationDelay = (index * 0.7) + "s";
    });
}

/* =========================================
   POP BALLOONS
========================================= */

function popBalloon(balloon) {

    if (balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");
    balloon.innerHTML = "✨";

    const remaining = document.querySelectorAll(
        ".balloon:not(.popped)"
    ).length;

    const message = document.getElementById("balloon-message");

    if (remaining === 0) {
        message.textContent =
            "All balloons popped! May all your wishes come true, Lakshmi! ❤️";
    } else {
        message.textContent =
            remaining + " balloons left. Keep going! 💗";
    }
}

/* =========================================
   BLOW THE CANDLE
========================================= */

function blowCandle() {

    const flame = document.getElementById("flame");
    const message = document.getElementById("cake-message");

    if (flame.style.display === "none") {
        message.textContent = "Your birthday wish is already made! ❤️";
        return;
    }

    flame.style.display = "none";

    message.textContent =
        "Wish made! May all your dreams come true, Lakshmi! ❤️✨";
}

/* =========================================
   OPEN FINAL ENVELOPE
========================================= */

function openEnvelope() {

    const note = document.getElementById("finalNote");
    const button = document.getElementById("envelopeButton");

    note.classList.toggle("show");

    if (note.classList.contains("show")) {

        button.innerHTML =
            '<span class="envelope-icon">💗</span>' +
            '<span>Your little wish is open</span>';

    } else {

        button.innerHTML =
            '<span class="envelope-icon">💌</span>' +
            '<span>Open your letter</span>';
    }
}
