import './style.css';

const historyContainer = document.getElementById("historyContainer");
const historyCount = document.getElementById("historyCount");
const searchHistory = document.getElementById("searchHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const message = document.getElementById("message");

const themeToggle = document.getElementById("themeToggle");
const themeText = document.getElementById("themeText");

const HISTORY_KEY = "passwordHistory";

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
    themeText.textContent = "Light Mode";
} else {
    themeToggle.textContent = "☀️";
    themeText.textContent = "Dark Mode";
}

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

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

function getPasswordHistory() {
    try {
        return JSON.parse(
            localStorage.getItem(HISTORY_KEY)
        ) || [];
    } catch {
        return [];
    }
}

function displayHistory(searchTerm = "") {

    const passwordHistory = getPasswordHistory();
    historyContainer.innerHTML = "";
    historyCount.textContent = passwordHistory.length;
    const filteredHistory = passwordHistory.filter(entry => {
        return (
            entry.password.toLowerCase().includes(searchTerm.toLowerCase()) ||
            entry.date.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    if (passwordHistory.length === 0) {
        historyContainer.innerHTML = `
            <div class="empty-history">
                <span>🕒</span>
                <h3>No Password History</h3>
                <p>Your generated passwords will appear here.</p>
            </div>
        `;
        return;
    }

    if (filteredHistory.length === 0) {
        historyContainer.innerHTML = `
            <div class="empty-history">
                <span>🔍</span>
                <h3>No Results Found</h3>
                <p>Try searching for another password.</p>
            </div>
        `;
        return;
    }

    filteredHistory.forEach(entry => {

        const item = document.createElement("div");
        item.className = "history-item";

        const details = document.createElement("div");
        details.className = "history-details";

        const password = document.createElement("p");
        password.className = "history-password";
        password.textContent = entry.password;

        const date = document.createElement("span");
        date.className = "history-date";
        date.textContent = entry.date;

        details.appendChild(password);
        details.appendChild(date);

        const actions = document.createElement("div");
        actions.className = "history-actions";

        const copyButton = document.createElement("button");
        copyButton.textContent = "Copy";

        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(entry.password);
                showMessage("✓ Password copied successfully.", "success");
            } catch {
                showMessage("⚠️ Unable to copy password.", "error");
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-history-btn";

        deleteButton.addEventListener("click", () => {
            deletePassword(entry.id);
        });

        actions.appendChild(copyButton);
        actions.appendChild(deleteButton);

        item.appendChild(details);
        item.appendChild(actions);

        historyContainer.appendChild(item);
    });
}

function deletePassword(id) {

    const passwordHistory = getPasswordHistory();

    const updatedHistory = passwordHistory.filter(entry => {
        return entry.id !== id;
    });

    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(updatedHistory)
    );

    displayHistory(searchHistory.value);

    showMessage("✓ Password deleted successfully.", "success");
}

searchHistory.addEventListener("input", () => {
    displayHistory(searchHistory.value);
});

clearHistoryBtn.addEventListener("click", () => {

    const passwordHistory = getPasswordHistory();

    if (passwordHistory.length === 0) {
        showMessage("⚠️ No password history to clear.", "error");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete all password history?"
    );

    if (!confirmClear) return;

    localStorage.removeItem(HISTORY_KEY);

    searchHistory.value = "";

    displayHistory();

    showMessage("✓ All password history cleared.", "success");

});

displayHistory();