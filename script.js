const targetDate = new Date("Sep 03, 2025 00:00:00").getTime();
const TimerElement = document.getElementById("timer");
const SubtitleElement = document.getElementById("subtitle");
const ActionBtnElement = document.getElementById("actionBtn");
const titleElement = document.getElementById("title");
const pElement = document.getElementById("p");
const imgElement = document.querySelector(".img");

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    clearInterval(timer);

    TimerElement.classList.add("fade-out");
    titleElement.classList.add("fade-out");
    pElement.classList.add("fade-out");

    setTimeout(() => {
      TimerElement.style.display = "none";
      titleElement.style.display = "none";
      pElement.style.display = "none";
      SubtitleElement.style.display = "block";
      SubtitleElement.classList.add("fade-in");
      imgElement.style.display = "inline-block";
      imgElement.classList.add("fade-in");
      document.getElementById("bg-music").play();
      launchConfetti();
    }, 600);

    setTimeout(() => {
      ActionBtnElement.style.display = "inline-block";
      ActionBtnElement.classList.add("fade-in");
    }, 600);

    return;
  }

  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("hours").innerText = String(hours).padStart(2, "0");
  document.getElementById("minutes").innerText = String(minutes).padStart(
    2,
    "0"
  );
  document.getElementById("seconds").innerText = String(seconds).padStart(
    2,
    "0"
  );
}

function launchConfetti() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

const timer = setInterval(updateCountdown, 1000);
window.onload = () => updateCountdown();
