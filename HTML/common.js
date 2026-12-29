
// ==========================================
// DARK AND LIGHT THEME
// ==========================================

const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("brewHavenTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeIcon() {
    if (themeButton) {
        themeButton.textContent =
            document.body.classList.contains("dark-mode") ? "☀" : "☾";
    }
}

updateThemeIcon();

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const theme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("brewHavenTheme", theme);
        updateThemeIcon();
    });
}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.className = "back-to-top";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.classList.toggle("visible", window.scrollY > 300);
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
