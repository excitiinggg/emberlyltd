(function () {
  if (document.getElementById('legal-modals-root')) return;

  var PRIVACY_HTML =
    '<h2 id="legal-modal-privacy-title" class="legal-modal__title">Privacy Policy</h2>' +
    '<p class="legal-modal__meta">Last updated: April 2026</p>' +
    '<p>Emberly (“we”, “us”) respects your privacy. This policy describes how we handle information when you visit our website or contact us.</p>' +
    '<h3>Information we collect</h3>' +
    '<p>We may collect your name, email address, company name, messaging handles (e.g. Telegram or WhatsApp), and any details you include in a contact form or email. Technical data such as IP address, browser type, and approximate location may be collected automatically by our hosting or analytics tools.</p>' +
    '<h3>How we use information</h3>' +
    '<p>We use this information to respond to inquiries, operate and improve our site, comply with legal obligations, and protect against abuse or fraud.</p>' +
    '<h3>Sharing</h3>' +
    '<p>We do not sell your personal data. We may share information with service providers who assist us (e.g. email or form delivery), when required by law, or to protect our rights.</p>' +
    '<h3>Retention</h3>' +
    '<p>We retain messages and related data only as long as needed for the purposes above or as required by law.</p>' +
    '<h3>Your rights</h3>' +
    '<p>Depending on your location, you may have rights to access, correct, or delete your personal data, or to object to certain processing. Contact us at <a href="mailto:contact@emberlyltd.com">contact@emberlyltd.com</a> to make a request.</p>' +
    '<h3>Changes</h3>' +
    '<p>We may update this policy from time to time. Continued use of the site after changes means you accept the updated policy.</p>';

  var TERMS_HTML =
    '<h2 id="legal-modal-terms-title" class="legal-modal__title">Terms &amp; Conditions</h2>' +
    '<p class="legal-modal__meta">Last updated: April 2026</p>' +
    '<p>These terms govern your use of the Emberly website and any information or materials made available through it. By using the site, you agree to these terms.</p>' +
    '<h3>Website use</h3>' +
    '<p>The site is provided for general information about Emberly’s B2B iGaming software and related services. It does not constitute an offer or binding contract unless we agree otherwise in writing.</p>' +
    '<h3>Intellectual property</h3>' +
    '<p>Content on this site (including text, graphics, and branding) is owned by Emberly or its licensors. You may not copy, modify, or distribute it without our prior written consent, except as allowed by applicable law.</p>' +
    '<h3>Disclaimer</h3>' +
    '<p>The site is provided “as is”. We strive for accuracy but do not warrant that content is complete, current, or error-free. To the extent permitted by law, we disclaim liability for indirect or consequential damages arising from your use of the site.</p>' +
    '<h3>Third-party links</h3>' +
    '<p>The site may link to third-party sites. We are not responsible for their content or practices.</p>' +
    '<h3>Contact</h3>' +
    '<p>For questions about these terms, contact <a href="mailto:contact@emberlyltd.com">contact@emberlyltd.com</a>.</p>' +
    '<h3>Changes</h3>' +
    '<p>We may update these terms periodically. The “Last updated” date will change accordingly. Your continued use of the site after updates constitutes acceptance of the revised terms.</p>';

  function buildShell() {
    var root = document.createElement('div');
    root.id = 'legal-modals-root';
    root.innerHTML =
      '<div id="legal-modal-backdrop" class="legal-modal-backdrop" hidden></div>' +
      '<div id="legal-modal-dialog" class="legal-modal" role="dialog" aria-modal="true" aria-labelledby="" hidden tabindex="-1">' +
      '<div class="legal-modal__panel">' +
      '<div class="legal-modal__header">' +
      '<button type="button" class="legal-modal__close" aria-label="Close">&times;</button>' +
      '</div>' +
      '<div class="legal-modal__body" id="legal-modal-body"></div>' +
      '</div></div>';
    document.body.appendChild(root);
    return {
      backdrop: document.getElementById('legal-modal-backdrop'),
      dialog: document.getElementById('legal-modal-dialog'),
      body: document.getElementById('legal-modal-body'),
      closeBtn: root.querySelector('.legal-modal__close'),
    };
  }

  var els = buildShell();
  var lastFocus = null;

  function openModal(which) {
    var html = which === 'terms' ? TERMS_HTML : PRIVACY_HTML;
    var titleId = which === 'terms' ? 'legal-modal-terms-title' : 'legal-modal-privacy-title';
    els.body.innerHTML = html;
    els.dialog.setAttribute('aria-labelledby', titleId);
    els.backdrop.hidden = false;
    els.dialog.hidden = false;
    document.body.classList.add('legal-modal-open');
    lastFocus = document.activeElement;
    els.closeBtn.focus();
  }

  function closeModal() {
    els.backdrop.hidden = true;
    els.dialog.hidden = true;
    els.body.innerHTML = '';
    document.body.classList.remove('legal-modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    lastFocus = null;
  }

  function onDocClick(e) {
    var t = e.target.closest('[data-legal-modal]');
    if (!t) return;
    e.preventDefault();
    var which = t.getAttribute('data-legal-modal');
    if (which === 'privacy' || which === 'terms') openModal(which);
  }

  els.backdrop.addEventListener('click', closeModal);
  els.closeBtn.addEventListener('click', closeModal);
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !els.dialog.hidden) {
      e.preventDefault();
      closeModal();
    }
  });

  els.dialog.addEventListener('click', function (e) {
    if (e.target === els.dialog) closeModal();
  });
})();
