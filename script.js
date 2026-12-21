const blowButton = document.getElementById("blowCandle");
const flame = document.getElementById("flame");
const hint = document.getElementById("blowHint");
const heartsLayer = document.getElementById("heartsLayer");
const toGalleryButton = document.getElementById("toGallery");
const music = document.getElementById("birthdayMusic");

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

blowButton.addEventListener("click", () => {
  if (flame.classList.contains("out")) return;
  flame.classList.add("out");
  blowButton.disabled = true;
  blowButton.textContent = "Wish made! 💙";
  hint.textContent = "Your birthday wish is on its way...";
  toGalleryButton.classList.remove("hidden");
  releaseHearts(30);
  music.play().catch(() => {});

});

toGalleryButton.addEventListener("click", () => showPage("gallery"));
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.next));
});

document.getElementById("envelope").addEventListener("click", function () {
  this.classList.add("open");
  setTimeout(() => document.getElementById("paper").classList.add("show"), 550);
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
