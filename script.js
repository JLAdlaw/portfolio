const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const trigger = window.innerHeight * 0.85;
    if (top < trigger) el.classList.add("active");
  });
});

const textArray = [
  "UX Designer",
  "Front-End Developer",
  "AI Automation Builder"
];

let index = 0;
let charIndex = 0;
const typedText = document.getElementById("typed-text");

function type() {
  if (charIndex < textArray[index].length) {
    typedText.textContent += textArray[index].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 2000);
  }
}

function erase() {
  if (charIndex > 0) {
    typedText.textContent = textArray[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 60);
  } else {
    index = (index + 1) % textArray.length;
    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", type);

// Ensure no legacy theme classes are present on load
document.body.classList.remove("dark", "grayscale", "split-dark");

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  const active = document.body.classList.toggle("split-dark");
  // ensure other theme classes are not present
  document.body.classList.remove("grayscale", "dark");
  toggle.textContent = active ? "☀️" : "🌙";
});

