// 🔁 LANGUAGE TOGGLE FUNCTIONALITY

function toggleLanguage() {
  const currentLang = localStorage.getItem("language") || "en";
  const newLang = currentLang === "en" ? "te" : "en";
  localStorage.setItem("language", newLang);
  updateLanguage(newLang);
}

function updateLanguage(lang) {
  const elements = document.querySelectorAll("[data-en]");
  elements.forEach(el => {
    const translation = el.getAttribute(`data-${lang}`);
    if (translation) {
      el.textContent = translation;
    }
  });

  const btnText = document.getElementById("lang-btn-text");
  if (btnText) {
    btnText.textContent = lang === "en" ? "Toggle Language" : "భాష మార్చు";
  }
}

// 🌙 DARK MODE TOGGLE FUNCTIONALITY

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const mode = document.body.classList.contains("dark-mode") ? "enabled" : "disabled";
  localStorage.setItem("darkMode", mode);
}

function loadDarkMode() {
  const savedMode = localStorage.getItem("darkMode");
  if (savedMode === "enabled") {
    document.body.classList.add("dark-mode");
  }
}

// ✅ INITIAL LOAD: Set saved language and dark mode
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("language") || "en";
  updateLanguage(savedLang);

  loadDarkMode();
});
