
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close the menu after clicking a navigation link

  const links = navLinks.querySelectorAll("a");

  links.forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    });

  });

}


// ==============================
// CURRENT YEAR
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


// ==============================
// BACK TO TOP
// ==============================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

  backToTop.addEventListener("click", (event) => {

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


// ==============================
// DOWNLOAD BUTTON
// ==============================

// Replace the # in the download button's href
// with the actual installer file path when it is ready.

const downloadButton = document.getElementById("download-button");

if (downloadButton) {

  downloadButton.addEventListener("click", (event) => {

    if (downloadButton.getAttribute("href") === "#") {

      event.preventDefault();

      alert("The BankingApp installer is not available yet.");

    }

  });

}
