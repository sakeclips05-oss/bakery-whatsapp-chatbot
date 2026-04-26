/* ============================================================
   Bangalore Bakery Since 1962 — Main JavaScript
   File: js/main.js
   ============================================================ */

/**
 * filterMenu
 * Filters menu cards by category when a tab is clicked.
 * @param {string} cat  - Category string e.g. 'cake', 'pizza', or 'all'
 * @param {HTMLElement} btn - The clicked tab button element
 */
function filterMenu(cat, btn) {
  // Remove active state from all tabs
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
  // Set active state on clicked tab
  btn.classList.add('on');
  // Show/hide cards based on category
  document.querySelectorAll('.card').forEach(card => {
    const match = cat === 'all' || card.dataset.cat === cat;
    card.classList.toggle('on', match);
  });
}

/**
 * initScrollFade
 * Uses IntersectionObserver to trigger fade-in animation
 * on elements with the .fade class as they scroll into view.
 */
function initScrollFade() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade').forEach(el => observer.observe(el));
}

// ── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollFade();
});
