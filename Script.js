
// ==================================
// LA H 513 SOCCER CLUB
// JavaScript Interactive Features
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    // FEATURE 1: DARK MODE SWITCHER

    const themeToggle = document.querySelector("#themeToggle");

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            // Toggle dark mode on the page
            document.body.classList.toggle("dark-mode");

            // Check which theme is active
            const isDarkMode =
                document.body.classList.contains("dark-mode");

            // Update the button text
            if (isDarkMode) {
                themeToggle.textContent = "☀️ Light Mode";
            } else {
                themeToggle.textContent = "🌙 Dark Mode";
            }

        });

    }


    // FEATURE 2: INTERACTIVE FAQ ACCORDION

    const questions = document.querySelectorAll(".faq-question");

    questions.forEach(function (question) {

        question.addEventListener("click", function () {

            // Find the FAQ item
            const faqItem = question.parentElement;

            // Open or close the answer
            faqItem.classList.toggle("active");

            // Update accessibility information
            const isOpen = faqItem.classList.contains("active");

            question.setAttribute("aria-expanded", isOpen);

        });

    });


    // FEATURE 3: CURRENT YEAR IN FOOTER

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
