const SECRET_CODE = "080225";
const HEART_TYPES = ["❤️", "💕", "💗", "💖", "🎀"];

let enteredCode = "";
let heartTimer = null;

function updateDisplay() {
    for (let i = 0; i < SECRET_CODE.length; i++) {
        document.getElementById("box" + i).textContent = enteredCode[i] || "";
    }
}

function press(number) {
    const digit = String(number);
    if (!/^\d$/.test(digit) || enteredCode.length >= SECRET_CODE.length) {
        return;
    }

    enteredCode += digit;
    updateDisplay();
    document.getElementById("error").textContent = "";
}

function clearCode() {
    enteredCode = enteredCode.slice(0, -1);
    updateDisplay();
    document.getElementById("error").textContent = "";
}

function checkCode() {
    const error = document.getElementById("error");

    if (enteredCode.length !== SECRET_CODE.length) {
        error.textContent = "Please enter all 6 digits 💗";
        return;
    }

    if (enteredCode !== SECRET_CODE) {
        error.textContent = "Oops! Wrong code. Try again, sweetheart 💗";
        enteredCode = "";
        updateDisplay();
        return;
    }

    const surprise = document.getElementById("surprise");
    const content = surprise.querySelector(".surprise-content");
    content.scrollTop = 0;
    surprise.style.display = "flex";
    surprise.setAttribute("aria-hidden", "false");
    content.focus({ preventScroll: true });
    startHearts();
}

function closeSurprise() {
    const surprise = document.getElementById("surprise");
    surprise.style.display = "none";
    surprise.setAttribute("aria-hidden", "true");
    enteredCode = "";
    updateDisplay();
    document.querySelector(".key.enter").focus();
    stopHearts();
}

function startHearts() {
    stopHearts();

    heartTimer = setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = HEART_TYPES[Math.floor(Math.random() * HEART_TYPES.length)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = 15 + Math.random() * 25 + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}

function stopHearts() {
    if (heartTimer !== null) {
        clearInterval(heartTimer);
        heartTimer = null;
    }

    document.querySelectorAll(".heart").forEach((heart) => heart.remove());
}

document.addEventListener("keydown", (event) => {
    const surpriseIsOpen = document.getElementById("surprise").getAttribute("aria-hidden") === "false";

    if (event.key === "Escape" && surpriseIsOpen) {
        closeSurprise();
    } else if (!surpriseIsOpen && /^\d$/.test(event.key)) {
        press(event.key);
    } else if (!surpriseIsOpen && event.key === "Backspace") {
        clearCode();
    } else if (!surpriseIsOpen && event.key === "Enter") {
        checkCode();
    }
});