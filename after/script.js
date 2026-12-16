const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  const drifters = [...document.querySelectorAll(".drift")];
  let queued = false;

  const drift = () => {
    queued = false;
    const middle = innerHeight / 2;
    for (const item of drifters) {
      const box = item.parentElement.getBoundingClientRect();
      const distance = (box.top + box.height / 2 - middle) / innerHeight;
      const shift = Math.max(-1, Math.min(1, distance)) * Number(item.dataset.speed);
      const reach = item.closest(".hero") ? 150 : 60;
      item.style.translate = `0 ${(shift * reach).toFixed(1)}px`;
      item.style.rotate = `${(shift * 24).toFixed(1)}deg`;
    }
  };

  const queueDrift = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(drift);
    }
  };

  addEventListener("scroll", queueDrift, { passive: true });
  addEventListener("resize", queueDrift);
  drift();

  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("wait");
        reveal.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px" });

  for (const section of document.querySelectorAll("section")) {
    if (section.getBoundingClientRect().top > innerHeight) {
      section.classList.add("wait");
      reveal.observe(section);
    }
  }

  const hero = document.querySelector(".hero");
  for (let i = 0; i < 26; i++) {
    const drop = document.createElement("i");
    drop.className = "drop";
    drop.style.left = `${Math.random() * 106}%`;
    drop.style.animationDuration = `${0.9 + Math.random() * 0.8}s`;
    drop.style.animationDelay = `${Math.random() * 1.5}s`;
    hero.prepend(drop);
  }
}
