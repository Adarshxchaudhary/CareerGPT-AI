/* =========================================================
   ui.js — mobile drawer behaviour ONLY.
   This file is intentionally separate from app.js.
   It does not touch chat logic, API calls, forms, modals,
   or any existing IDs' business logic — it only toggles a
   "mobile-open" class for the responsive sidebar/right-panel
   drawers introduced by the redesign.
   ========================================================= */

(function () {
  const sidebar        = document.querySelector('.sidebar');
  const rightPanel      = document.querySelector('.right-panel');
  const sidebarToggle   = document.getElementById('sidebarToggle');
  const panelToggle     = document.getElementById('panelToggle');
  const sidebarOverlay  = document.getElementById('sidebarOverlay');
  const panelOverlay    = document.getElementById('panelOverlay');

  function openSidebar() {
    sidebar?.classList.add('mobile-open');
    sidebarOverlay?.classList.add('visible');
  }
  function closeSidebar() {
    sidebar?.classList.remove('mobile-open');
    sidebarOverlay?.classList.remove('visible');
  }
  function openPanel() {
    rightPanel?.classList.add('mobile-open');
    panelOverlay?.classList.add('visible');
  }
  function closePanel() {
    rightPanel?.classList.remove('mobile-open');
    panelOverlay?.classList.remove('visible');
  }

  sidebarToggle?.addEventListener('click', () => {
    sidebar?.classList.contains('mobile-open') ? closeSidebar() : openSidebar();
  });

  panelToggle?.addEventListener('click', () => {
    rightPanel?.classList.contains('mobile-open') ? closePanel() : openPanel();
  });

  sidebarOverlay?.addEventListener('click', closeSidebar);
  panelOverlay?.addEventListener('click', closePanel);

  /* Close the sidebar drawer automatically after picking a nav
     item on small screens — purely a UX nicety, does not
     interfere with app.js's own click handling on these <li>s
     since we only listen, never stopPropagation/preventDefault. */
  document.querySelectorAll('.sidebar nav li').forEach((li) => {
    li.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 900px)').matches) {
        closeSidebar();
      }
    });
  });

  document.querySelector('.new-chat')?.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 900px)').matches) closeSidebar();
  });

  /* Reset drawer state on resize past the breakpoint so nothing
     gets stuck open when rotating a device or resizing a window. */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeSidebar();
    if (window.innerWidth > 1080) closePanel();
  });
})();