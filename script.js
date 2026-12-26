const roach = document.querySelector(".cute-roach");

document.querySelector(".cockroach-card").addEventListener("pointermove", (event) => {
  if (!roach || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  roach.style.animation = "none";
  roach.style.translate = `${x * 10}px ${y * 8}px`;
});

document.querySelector(".cockroach-card").addEventListener("pointerleave", () => {
  if (!roach) return;
  roach.style.translate = "";
  roach.style.animation = "";
});
