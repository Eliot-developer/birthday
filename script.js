const modal = document.getElementById("wishModal");
const openButton = document.getElementById("wishButton");
const closeButton = document.getElementById("closeModal");

openButton.addEventListener("click", () => {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  launchConfetti();
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function launchConfetti() {
  const colors = ["#ff526d", "#ff9a4b", "#ffe16a", "#64d99b", "#62c5ff", "#9c80ff", "#f58bd4"];
  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.style.position = "fixed";
    piece.style.zIndex = "20";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = "-15px";
    piece.style.width = `${5 + Math.random() * 7}px`;
    piece.style.height = `${8 + Math.random() * 10}px`;
    piece.style.borderRadius = "2px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.pointerEvents = "none";
    piece.style.transition = `transform ${2 + Math.random() * 2}s linear, opacity 2.8s`;
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${Math.random() * 180 - 90}px, ${window.innerHeight + 50}px) rotate(${Math.random() * 900}deg)`;
      piece.style.opacity = "0";
    });
    setTimeout(() => piece.remove(), 4200);
  }
}
const starLayer = document.querySelector(".stars");
for (let i = 0; i < 45; i++) {
  const star = document.createElement("span");
  star.textContent = i % 4 === 0 ? "✦" : "·";
  star.style.position = "fixed";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.color = "#fff";
  star.style.opacity = `${0.15 + Math.random() * 0.35}`;
  star.style.fontSize = `${8 + Math.random() * 13}px`;
  star.style.pointerEvents = "none";
  starLayer.appendChild(star);
}