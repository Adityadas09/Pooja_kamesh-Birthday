
/* PAGE NAVIGATION */

function goTo(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    if (!nextPage) {
        console.error("Page not found:", pageId);
        return;
    }

    nextPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageId === "letter") {
        startLetterAnimation();
    }
}


/* PIN: 0319 */

const correctPIN = "0319";

const pinForm = document.getElementById("pinForm");
const pinInputs = Array.from(document.querySelectorAll(".pin-digit"));
const pinMessage = document.getElementById("pin-message");

pinInputs.forEach((input, index) => {

    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(-1);

        if (input.value && index < pinInputs.length - 1) {
            pinInputs[index + 1].focus();
        }
    });

    input.addEventListener("keydown", event => {

        if (event.key === "Backspace" && !input.value && index > 0) {
            pinInputs[index - 1].focus();
        }

        if (event.key === "ArrowLeft" && index > 0) {
            pinInputs[index - 1].focus();
        }

        if (event.key === "ArrowRight" && index < pinInputs.length - 1) {
            pinInputs[index + 1].focus();
        }
    });

    input.addEventListener("paste", event => {
        event.preventDefault();

        const digits = (event.clipboardData || window.clipboardData)
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 4);

        digits.split("").forEach((digit, i) => {
            if (pinInputs[i]) {
                pinInputs[i].value = digit;
            }
        });

        const firstEmpty = pinInputs.find(box => !box.value);

        (firstEmpty || pinInputs[pinInputs.length - 1]).focus();
    });

});


/* PIN SUBMISSION */

if (pinForm) {

    pinForm.addEventListener("submit", event => {
        event.preventDefault();

        const entered = pinInputs.map(input => input.value).join("");

        if (entered === correctPIN) {

            pinMessage.textContent =
                "Correct! Your surprise is ready ❤️";

            pinMessage.classList.add("success");

            setTimeout(() => {
                goTo("birthdayIntro");
            }, 450);

        } else {

            pinMessage.textContent =
                "Oops! That's not the right code. Try again 💗";

            pinMessage.classList.remove("success");

            pinInputs.forEach(input => {
                input.value = "";
            });

            pinInputs[0].focus();
        }
    });

}


/* BUTTON NAVIGATION */

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {
        goTo(button.dataset.go);
    });

});


/* BIRTHDAY INTRO */

const yesButton = document.getElementById("birthdayYes");
const noButton = document.getElementById("birthdayNo");
const birthdayResponse = document.getElementById("birthday-response");

if (yesButton) {

    yesButton.addEventListener("click", () => {

        if (birthdayResponse) {
            birthdayResponse.textContent = "";
        }

        goTo("welcome");

    });

}

if (noButton) {

    noButton.addEventListener("click", () => {

        if (!birthdayResponse) return;

        birthdayResponse.textContent =
            "Awww! 🥺 Come on, Lakshmi! Your surprises are waiting! ❤️";

        birthdayResponse.classList.add("show");

    });

}


/* FLOATING HEARTS */

document.querySelectorAll(".floating-hearts span").forEach((heart, index) => {

    heart.style.animationDelay = `${index * 0.7}s`;

});


/* BALLOONS */

const balloonMessages = [
    "YOU",
    "ARE",
    "SO",
    "SO",
    "SPECIAL"
];

let poppedCount = 0;

document.querySelectorAll(".balloon").forEach((balloon, index) => {

    balloon.addEventListener("click", () => {
        popBalloon(balloon, index);
    });

});


function popBalloon(balloon, index) {

    if (balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");

    const word = balloon.querySelector(".balloon-word");

    if (word) {
        word.textContent = balloonMessages[index] || "LOVE";
    }

    poppedCount++;

    const message = document.getElementById("balloon-message");
    const finalMessage = document.getElementById("balloon-final-message");

    const remaining =
        document.querySelectorAll(".balloon:not(.popped)").length;

    if (remaining === 0) {

        message.textContent =
            "You found all your little messages! 💕";

        finalMessage.textContent =
            "YOU ARE SO SO SPECIAL! ❤️✨";

    } else {

        message.textContent =
            remaining + " more balloon" +
            (remaining === 1 ? "" : "s") +
            " to go! 💗";

    }

}


/* CANDLE BLOWING ANIMATION */

let candleBlown = false;

const blowButton = document.getElementById("blowButton");

if (blowButton) {

    blowButton.addEventListener("click", blowCandle);

}


function blowCandle() {

    const flame = document.getElementById("flame");
    const candle = document.getElementById("candleWrap");
    const smoke = document.getElementById("candleSmoke");
    const cakeStage = document.getElementById("cakeStage");
    const wind = document.getElementById("windEffect");
    const message = document.getElementById("cake-message");

    if (
        !flame ||
        !candle ||
        !smoke ||
        !cakeStage ||
        !wind ||
        !message ||
        candleBlown
    ) {
        return;
    }

    candleBlown = true;

    if (blowButton) {
        blowButton.disabled = true;
    }

    // Make flame flicker faster.

    flame.style.animationDuration = "0.07s";

    // Animate the wind.

    wind.classList.remove("blow");

    void wind.offsetWidth;

    wind.classList.add("blow");

    // After the wind reaches the candle, extinguish the flame.

    setTimeout(() => {

        candle.classList.add("blown");

        // Show rising smoke.

        smoke.classList.remove("show");

        void smoke.offsetWidth;

        smoke.classList.add("show");

        // Shake the cake slightly.

        cakeStage.classList.remove("shake");

        void cakeStage.offsetWidth;

        cakeStage.classList.add("shake");

        // Show birthday wish.

        message.textContent =
            "✨ Wish made! May all your dreams come true, My Lakshmi! ❤️";

        message.classList.remove("wish-show");

        void message.offsetWidth;

        message.classList.add("wish-show");

        setTimeout(() => {
            cakeStage.classList.remove("shake");
        }, 750);

    }, 650);

}


/* LETTER TYPING ANIMATION */

let letterAnimationStarted = false;


function startLetterAnimation() {

    if (letterAnimationStarted) {
        return;
    }

    const letterBody = document.getElementById("letterBody");

    if (!letterBody) {
        return;
    }

    letterAnimationStarted = true;

    const walker = document.createTreeWalker(
        letterBody,
        NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {

        const node = walker.currentNode;

        if (node.nodeValue.trim()) {

            nodes.push({
                node: node,
                text: node.nodeValue
            });

        }

    }

    nodes.forEach(item => {
        item.node.nodeValue = "";
    });

    let nodeIndex = 0;
    let charIndex = 0;


    function typeNext() {

        if (nodeIndex >= nodes.length) {
            return;
        }

        const current = nodes[nodeIndex];

        if (charIndex < current.text.length) {

            current.node.nodeValue +=
                current.text.charAt(charIndex);

            charIndex++;

            setTimeout(typeNext, 9);

        } else {

            nodeIndex++;
            charIndex = 0;

            setTimeout(typeNext, 100);

        }

    }

    typeNext();

}


/* FINAL ENVELOPE */

const envelopeButton = document.getElementById("envelopeButton");

if (envelopeButton) {

    envelopeButton.addEventListener("click", openEnvelope);

}


function openEnvelope() {

    const note = document.getElementById("finalNote");

    if (!note || !envelopeButton) {
        return;
    }

    note.classList.toggle("show");

    if (note.classList.contains("show")) {

        envelopeButton.innerHTML =
            '<span class="envelope-icon">💗</span>' +
            '<span>Your little wish is open</span>';

    } else {

        envelopeButton.innerHTML =
            '<span class="envelope-icon">💌</span>' +
            '<span>Open your letter</span>';

    }

}


/* FOCUS FIRST PIN BOX */

window.addEventListener("DOMContentLoaded", () => {

    if (pinInputs.length) {
        pinInputs[0].focus();
    }

});
