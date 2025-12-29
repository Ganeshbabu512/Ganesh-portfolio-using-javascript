console.log("Portfolio JavaScript Loaded");

// ===============================
// DOM Elements
// ===============================
const form = document.querySelector("form");
const nameInput = document.querySelector('input[type="text"]');
const emailInput = document.querySelector('input[type="email"]');
const messageInput = document.querySelector("textarea");
const heroText = document.querySelector("#hero p");

// ===============================
// Reusable Functions
// ===============================
function showError(input, message) {
    input.style.borderColor = "red";
    alert(message);
}

function showSuccess(input) {
    input.style.borderColor = "green";
}

function validateForm() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        return false;
    } else {
        showSuccess(nameInput);
    }

    if (!emailInput.value.includes("@")) {
        showError(emailInput, "Enter a valid email");
        return false;
    } else {
        showSuccess(emailInput);
    }

    if (messageInput.value.trim().length < 10) {
        showError(messageInput, "Message must be at least 10 characters");
        return false;
    } else {
        showSuccess(messageInput);
    }

    return true;
}

// ===============================
// Form Submission
// ===============================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
        alert("✅ Message Sent Successfully!");
        form.reset();
    }
});

// ===============================
// Hero Text Interaction
// ===============================
heroText.addEventListener("mouseover", () => {
    heroText.textContent = "I love building interactive websites ❤️";
});

heroText.addEventListener("mouseout", () => {
    heroText.textContent =
        "A beginner web developer learning HTML, CSS, and JavaScript 🚀";
});

// ===============================
// Dark Mode Toggle
// ===============================
const darkModeBtn = document.createElement("button");
darkModeBtn.textContent = "🌙 Toggle Dark Mode";
darkModeBtn.style.marginTop = "15px";
document.querySelector("header").appendChild(darkModeBtn);

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
});

// ===============================
// Load Theme from Local Storage
// ===============================
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// ===============================
// Skills Click Interaction
// ===============================
document.querySelectorAll("#skills li").forEach(skill => {
    skill.addEventListener("click", () => {
        alert(`You clicked on ${skill.textContent}`);
    });
});
