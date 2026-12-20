const openButton = document.getElementById("openSurprise");
const toCakeButton = document.getElementById("toCake");
const blowButton = document.getElementById("blowCandle");
const flame = document.getElementById("flame");
const message = document.getElementById("birthdayMessage");
const hint = document.getElementById("blowHint");
const music = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");
const heartsLayer = document.getElementById("heartsLayer");

openButton.addEventListener("click", () => {
  document.getElementById("album").scrollIntoView({ behavior: "smooth" });
  music.play().then(() => {
    musicToggle.textContent = "♫ Pause our music";
    musicToggle.setAttribute("aria-pressed", "true");
  }).catch(() => {});
});

toCakeButton.addEventListener("click", () => {
  document.getElementById("cake").scrollIntoView({ behavior: "smooth" });
});

blowButton.addEventListener("click", () => {
  if (flame.classList.contains("out")) return;
  flame.classList.add("out");
  blowButton.disabled = true;
  blowButton.textContent = "Wish made! 💙";
  hint.textContent = "Your birthday wish is on its way...";
  message.classList.remove("hidden");
  releaseHearts(30);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = "♫ Pause our music";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch {
      musicToggle.textContent = "Add your music file first";
    }
  } else {
    music.pause();
    musicToggle.textContent = "♫ Play our music";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

function releaseHearts(count) {
  const symbols = ["♡", "♥", "💙", "✧"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (14 + Math.random() * 24) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heart.style.animationDelay = (Math.random() * 1.2) + "s";
    heartsLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}
