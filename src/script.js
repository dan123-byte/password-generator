import './style.css';

const passwordInput = document.getElementById("password");

const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const message = document.getElementById("message");
const strengthText = document.getElementById("strengthText");

const togglePassword = document.getElementById("togglePassword");

const strengthProgress = document.getElementById("strengthProgress");

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

function generatePassword() {

    const length = Number(lengthInput.value);

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}";

    let characters = "";
    let password = "";

    const selectedSets = [];

    if (document.getElementById("uppercase").checked) {
        characters += uppercase;
        selectedSets.push(uppercase);
    }

    if (document.getElementById("lowercase").checked) {
        characters += lowercase;
        selectedSets.push(lowercase);
    }

    if (document.getElementById("numbers").checked) {
        characters += numbers;
        selectedSets.push(numbers);
    }

    if (document.getElementById("symbols").checked) {
        characters += symbols;
        selectedSets.push(symbols);
    }

    if (selectedSets.length === 0) {
        message.textContent = "Please select at least one option.";
        return;
    }

    if (length < selectedSets.length) {
        message.textContent = "Password length is too short for the selected options.";
        return;
    }

    for (const set of selectedSets) {
        password += set[randomIndex(set.length)];
    }

    for (let i = password.length; i < length; i++) {
        password += characters[randomIndex(characters.length)];
    }

    password = shufflePassword(password);

    passwordInput.value = password;

    message.textContent = "Password generated successfully!";

    checkStrength(password);
}

function randomIndex(max) {
    const values = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    let value;

    do {
        crypto.getRandomValues(values);
        value = values[0];
    } while (value >= limit);

    return value % max;
}

function shufflePassword(password) {

    const characters = password.split("");

    for (let i = characters.length - 1; i > 0; i--) {

        const j = randomIndex(i + 1);

        [characters[i], characters[j]] =
            [characters[j], characters[i]];
    }

    return characters.join("");
}

function checkStrength(password) {

    let score = 0;

    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {

        strengthText.textContent = "Weak";
        strengthText.style.color = "#ef4444";

        strengthProgress.style.width = "33%";
        strengthProgress.style.background = "#ef4444";

    } else if (score <= 4) {

        strengthText.textContent = "Medium";
        strengthText.style.color = "#f59e0b";

        strengthProgress.style.width = "66%";
        strengthProgress.style.background = "#f59e0b";

    } else {

        strengthText.textContent = "Strong";
        strengthText.style.color = "#22c55e";

        strengthProgress.style.width = "100%";
        strengthProgress.style.background = "#22c55e";

    }
}

copyBtn.addEventListener("click", async () => {

    if (!passwordInput.value) {
        message.textContent = "Generate a password first.";
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        message.textContent = "Password copied!";
    } catch {
        message.textContent = "Unable to copy password.";
    }
});

generateBtn.addEventListener("click", generatePassword);

togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});
