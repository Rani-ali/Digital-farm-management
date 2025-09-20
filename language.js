// Translation dictionary
const translations = {
  en: {
    home: "Home",
    farms: "Farms",
    diseases: "Diseases",
    dashboard: "Dashboard",
    welcome: "Welcome - Dashboard"
  },
  hi: {
    home: "होम",
    farms: "फार्म्स",
    diseases: "बीमारियाँ",
    dashboard: "डैशबोर्ड",
    welcome: "स्वागत है - डैशबोर्ड"
  }
};

// Function to change language
function setLanguage(lang) {
  localStorage.setItem("selectedLanguage", lang);
  applyTranslations(lang);
}

// Apply translations to page
function applyTranslations(lang) {
  document.querySelectorAll("[data-translate]").forEach(el => {
    let key = el.getAttribute("data-translate");
    el.innerText = translations[lang][key];
  });
}

// Load saved language on page load
document.addEventListener("DOMContentLoaded", () => {
  let lang = localStorage.getItem("selectedLanguage") || "en";
  applyTranslations(lang);
});
