(() => {
  // Video interaction: each chip toggles its own active class.
  document.querySelectorAll(".basic-chips .basic-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const active = chip.classList.toggle("active");
      chip.setAttribute("aria-pressed", String(active));
    });
  });

  const chips = document.querySelectorAll(".premium-chips button");
  chips.forEach(chip => {
    chip.onclick = () => {
      const active = chip.classList.toggle("active");
      chip.setAttribute("aria-pressed", String(active));
    };
  });
})();