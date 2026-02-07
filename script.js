(function () {
  const pages = Array.from(document.querySelectorAll(".page"));
  const navButtons = Array.from(document.querySelectorAll(".nav-btn"));

  function getPageIndexById(id) {
    return pages.findIndex(p => p.id === id);
  }

  function setActiveByIndex(index) {
    if (index < 0 || index >= pages.length) return;

    pages.forEach(p => p.classList.remove("active"));
    pages[index].classList.add("active");

    const activeId = pages[index].id;
    navButtons.forEach(b => b.classList.toggle("active", b.dataset.target === activeId));

    // Update Back/Next disabled state per page
    const backBtn = pages[index].querySelector('.pager-btn[data-step="-1"]');
    const nextBtn = pages[index].querySelector('.pager-btn[data-step="1"]');
    if (backBtn) backBtn.disabled = (index === 0);
    if (nextBtn) nextBtn.disabled = (index === pages.length - 1);

    // Scroll nicely so the user feels the page changed
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setActiveById(id) {
    const idx = getPageIndexById(id);
    if (idx !== -1) setActiveByIndex(idx);
  }

  // Top navigation buttons
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => setActiveById(btn.dataset.target));
  });

  // Back/Next buttons
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (!t.classList.contains("pager-btn")) return;

    const step = Number(t.dataset.step);
    const currentIndex = pages.findIndex(p => p.classList.contains("active"));
    setActiveByIndex(currentIndex + step);
  });

  // Initialize button highlight
  setActiveByIndex(0);
})();
