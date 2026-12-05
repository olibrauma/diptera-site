// Shared page behaviour: button ripples and the header border that appears on scroll.
document.addEventListener("pointerdown", e => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const r = btn.getBoundingClientRect(), d = Math.hypot(r.width, r.height) * 2;
  const s = document.createElement("span");
  s.className = "ripple";
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  btn.appendChild(s);
  s.addEventListener("animationend", () => s.remove());
});

(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", scrollY > 4);
  addEventListener("scroll", update, { passive: true });
  update();
})();
