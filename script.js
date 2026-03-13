// Enable JS-aware styling
document.documentElement.classList.add("js-enabled");

// Dynamic year in footer
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Greeting message on homepage
const greetingElement = document.getElementById("greeting-message");
if (greetingElement) {
  const hour = new Date().getHours();
  let greetingText = "";

  if (hour < 12) {
    greetingText = "Good morning, thanks for visiting my portfolio.";
  } else if (hour < 18) {
    greetingText = "Good afternoon, welcome to my portfolio.";
  } else {
    greetingText = "Good evening, thanks for taking a look at my work.";
  }

  greetingElement.textContent = greetingText;
}

// Safe reveal animation
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);