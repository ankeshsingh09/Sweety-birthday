
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const modal = document.getElementById("surpriseModal");

// Birthday countdown
const birthday = new Date("2026-12-10T00:00:00");

function updateCountdown() {
  const now = new Date();
  const difference = birthday - now;
  const countdown = document.getElementById("countdown");

  if (difference <= 0) {
    countdown.innerHTML = "🎂 HAPPY BIRTHDAY NIKKI! ❤️";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );
  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );
  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  countdown.innerHTML =
    `${days} Days ${hours} Hours<br>
     ${minutes} Minutes ${seconds} Seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Background music
async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.innerText = "⏸ Pause Music";
    } catch (error) {
      alert("Please add your love.mp3 file in the music folder.");
    }
  } else {
    music.pause();
    musicBtn.innerText = "🎵 Play Music";
  }
}

// Open surprise
function openSurprise() {
  modal.style.display = "flex";
  celebrate();

  if (music.paused) {
    toggleMusic();
  }
}

// Close surprise
function closeSurprise() {
  modal.style.display = "none";
}

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");

  heart.className = "floating-heart";

  const emojis = ["❤️", "💕", "💗", "💖", "🌹", "✨"];

  heart.innerText =
    emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize =
    (20 + Math.random() * 30) + "px";

  heart.style.animationDuration =
    (4 + Math.random() * 5) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

// Automatic hearts
setInterval(createHeart, 600);

// Birthday celebration
function celebrate() {
  for (let i = 0; i < 50; i++) {
    setTimeout(createHeart, i * 80);
  }
}

// Close modal outside
modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    closeSurprise();
  }
});

// Escape key closes popup
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeSurprise();
  }
});
