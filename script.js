
// Run JavaScript after the page loads
document.addEventListener("DOMContentLoaded", function () {

    // Automatically update the footer year
    const footer = document.querySelector("footer p");

    const currentYear = new Date().getFullYear();

    footer.textContent =
        `© ${currentYear} Aarthi. All Rights Reserved.`;

    // Show a welcome message in the browser console
    console.log("Welcome to Aarthi's Portfolio!");

});
