// Local static interactivity for Viet Spice static HTML export
document.addEventListener('DOMContentLoaded', () => {
  // 1. Smooth scroll for in-page hash links
  document.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      const hashIdx = href.indexOf('#');
      if (hashIdx === -1) return;
      const beforeHash = href.slice(0, hashIdx);
      const targetId = href.slice(hashIdx + 1);
      if (!targetId) return;

      // Only intercept if link points to current page
      if (!beforeHash || window.location.href.endsWith(beforeHash)) {
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // 2. Handle quote / contact form submissions cleanly offline
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let notice = form.querySelector('.local-form-notice');
      if (!notice) {
        notice = document.createElement('div');
        notice.className =
          'local-form-notice mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800';
        form.appendChild(notice);
      }
      notice.textContent = (window.VSP_I18N && window.VSP_I18N.formNotice) || '';
      form.reset();
    });
  });
});
