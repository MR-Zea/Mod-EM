/* ==========================================================================
   INTERACTIVE HOME UPGRADES (CURSOR GLOW, 3D CARD TILT & TOAST)
   ========================================================================== */
(function initInteractiveHome() {
  if (document.body.dataset.interactiveInit === "true") return;
  document.body.dataset.interactiveInit = "true";

  // 1. Cursor ambient glow
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  window.addEventListener("pointermove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });

  // 2. Toast helper
  const toast = document.createElement("div");
  toast.className = "mod-toast";
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  // 3. 3D tilt & interactive feedback pada kartu platform
  const cards = document.querySelectorAll(".platform-card");
  cards.forEach((card, index) => {
    const label = card.querySelector("span")?.textContent?.trim() || "Platform";
    const isComingSoon = card.getAttribute("href") === "#";

    const badge = document.createElement("span");
    badge.className = "platform-badge";
    badge.textContent = isComingSoon ? "Segera Hadir" : "Masuk Katalog →";
    card.appendChild(badge);

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 14;
      const rotateX = -y * 14;
      card.style.transform = `translateY(-8px) perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

    card.addEventListener("click", (e) => {
      if (isComingSoon) {
        e.preventDefault();
        showToast(`${label} masih dalam tahap pengembangan (coming soon).`);
      } else {
        showToast(`Membuka katalog ${label}...`);
      }
    });

    // Animasi muncul bertahap
    card.style.opacity = "0";
    card.style.transform = "translateY(14px)";
    setTimeout(() => {
      card.style.transition = "all 0.45s cubic-bezier(0.25, 1, 0.5, 1)";
      card.style.opacity = "1";
      card.style.transform = "";
    }, 120 + index * 120);
  });
})();
