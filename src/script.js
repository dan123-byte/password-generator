import './style.css';

const passwordInput = document.getElementById("password");

const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

const message = document.getElementById("message");
const strengthText = document.getElementById("strengthText");
const strengthProgress = document.getElementById("strengthProgress");

const togglePassword = document.getElementById("togglePassword");

const themeToggle = document.getElementById("themeToggle");
const themeText = document.getElementById("themeText");

const uppercaseInput = document.getElementById("uppercase");
const lowercaseInput = document.getElementById("lowercase");
const numbersInput = document.getElementById("numbers");
const symbolsInput = document.getElementById("symbols");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
    themeText.textContent = "Light Mode";
} else {
    themeToggle.textContent = "☀️";
    themeText.textContent = "Dark Mode";
}

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

function savePasswordToHistory(password) {

    let passwordHistory = JSON.parse(
        localStorage.getItem("passwordHistory")
    ) || [];

    const newEntry = {
        id: crypto.randomUUID(),
        password: password,
        date: new Date().toLocaleString()
    };

    passwordHistory.unshift(newEntry);

    localStorage.setItem(
        "passwordHistory",
        JSON.stringify(passwordHistory)
    );

}

function generatePassword() {

    const length = Number(lengthInput.value);

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}";

    let characters = "";
    let password = "";

    const selectedSets = [];

    if (uppercaseInput.checked) {
        characters += uppercase;
        selectedSets.push(uppercase);
    }

    if (lowercaseInput.checked) {
        characters += lowercase;
        selectedSets.push(lowercase);
    }

    if (numbersInput.checked) {
        characters += numbers;
        selectedSets.push(numbers);
    }

    if (symbolsInput.checked) {
        characters += symbols;
        selectedSets.push(symbols);
    }

    if (selectedSets.length === 0) {
        showMessage("⚠️ Please select at least one option.", "error");
        return;
    }

    if (length < selectedSets.length) {
        showMessage("⚠️ Password length is too short for the selected options.", "error");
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

    showMessage("✓ Password generated successfully.", "success");

    checkStrength(password);

    savePasswordToHistory(password);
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
        showMessage("⚠️ Generate a password first.", "error");
        return;
    }

    try {

        await navigator.clipboard.writeText(passwordInput.value);

        showMessage("✓ Password copied successfully.", "success");

    } catch {

        showMessage("⚠️ Unable to copy password.", "error");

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

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {

        themeToggle.textContent = "🌙";
        themeText.textContent = "Light Mode";

        localStorage.setItem("theme", "light");

    } else {

        themeToggle.textContent = "☀️";
        themeText.textContent = "Dark Mode";

        localStorage.setItem("theme", "dark");

    }

});

downloadBtn.addEventListener("click", () => {

    const password = passwordInput.value;

    if (!password) {
        showMessage("⚠️ Generate a password first.", "error");
        return;
    }

    const content = `Generated Password:\n${password}`;

    const blob = new Blob([content], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "generated-password.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

    showMessage("✓ Password downloaded successfully.", "success");

});
