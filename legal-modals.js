(function () {
  if (document.getElementById('legal-modals-root')) return;

  var PRIVACY_HTML = `
    <h2 id="legal-modal-privacy-title" class="legal-modal__title">Privacy Policy</h2>
    <p class="legal-modal__meta">Last updated: April 14, 2026</p>

    <h3>I. Introduction</h3>
    <p>Emberly Limited ("Emberly", "we", "us", or "our") provides B2B software solutions for iGaming operators, including affiliate management tools, AML and anti-fraud systems, and analytics platforms.</p>
    <p>We are committed to protecting personal data and ensuring transparency in how we collect, use, and safeguard information.</p>
    <p>This Privacy Policy explains:</p>
    <ul>
      <li>what data we collect</li>
      <li>how we use it</li>
      <li>how we protect it</li>
      <li>your rights in relation to your data</li>
    </ul>
    <p>By using our website or interacting with us, you acknowledge that you have read and understood this Policy.</p>

    <h3>II. Data Controller</h3>
    <p>The data controller responsible for your personal data is:</p>
    <p>Emberly Limited<br>
    Unit 1603, 16th Floor, The L. Plaza<br>
    367-375 Queen's Road Central<br>
    Sheung Wan, Hong Kong<br>
    Email: <a href="mailto:contact@emberlyltd.com">contact@emberlyltd.com</a></p>

    <h3>III. Scope of Processing</h3>
    <p>We process personal data primarily in the context of:</p>
    <ul>
      <li>providing B2B software solutions to iGaming operators</li>
      <li>managing business relationships with clients and partners</li>
      <li>operating our website and communication channels</li>
    </ul>
    <p>We do not provide services directly to end-users (players) and act solely as a technology provider.</p>

    <h3>IV. Legal Grounds for Processing</h3>
    <p>We process personal data only where a valid legal basis exists, including:</p>
    <ul>
      <li>Performance of a contract - to deliver services or respond to requests</li>
      <li>Legitimate interests - to operate, secure, and improve our services</li>
      <li>Legal obligations - to comply with regulatory requirements</li>
      <li>Consent - where required (e.g., marketing communications)</li>
    </ul>

    <h3>V. Types of Data We Collect</h3>
    <p>We may collect the following categories of data:</p>
    <p><strong>Business and Contact Data</strong></p>
    <ul>
      <li>name</li>
      <li>email address</li>
      <li>company name</li>
      <li>role or position</li>
    </ul>
    <p><strong>Technical Data</strong></p>
    <ul>
      <li>IP address</li>
      <li>browser type and version</li>
      <li>device information</li>
    </ul>
    <p><strong>Usage Data</strong></p>
    <ul>
      <li>interaction with the website</li>
      <li>pages visited</li>
      <li>session duration</li>
    </ul>
    <p><strong>Communication Data</strong></p>
    <ul>
      <li>information provided when contacting us</li>
    </ul>
    <p>We do not intentionally collect sensitive personal data via our website.</p>

    <h3>VI. How We Use Personal Data</h3>
    <p>We use personal data to:</p>
    <ul>
      <li>provide and maintain our services</li>
      <li>respond to inquiries and manage relationships</li>
      <li>improve performance, usability, and reliability of our systems</li>
      <li>ensure security and prevent fraud or misuse</li>
      <li>comply with legal and regulatory obligations</li>
      <li>communicate relevant updates or business information</li>
    </ul>
    <p>We do not engage in automated decision-making that produces legal or similarly significant effects without appropriate safeguards.</p>

    <h3>VII. Data Sharing</h3>
    <p>We may share personal data with:</p>
    <ul>
      <li>service providers (hosting, infrastructure, analytics, support)</li>
      <li>professional advisors (legal, compliance, financial)</li>
      <li>regulatory authorities, where required by law</li>
    </ul>
    <p>All third parties are required to process data in accordance with applicable data protection standards.</p>
    <p>We do not sell personal data.</p>

    <h3>VIII. International Transfers</h3>
    <p>As a global technology provider, we may process and transfer personal data across jurisdictions.</p>
    <p>Where data is transferred outside regions with equivalent data protection standards, we apply appropriate safeguards, including contractual protections.</p>

    <h3>IX. Data Retention</h3>
    <p>We retain personal data only for as long as necessary:</p>
    <ul>
      <li>to fulfill the purposes described in this Policy</li>
      <li>to comply with legal obligations</li>
      <li>to resolve disputes and enforce agreements</li>
    </ul>

    <h3>X. Data Security</h3>
    <p>We implement technical and organizational measures to protect personal data, including:</p>
    <ul>
      <li>access controls</li>
      <li>secure infrastructure</li>
      <li>monitoring and risk management processes</li>
    </ul>
    <p>However, no system can guarantee absolute security.</p>

    <h3>XI. Your Rights</h3>
    <p>Depending on applicable law, you may have the right to:</p>
    <ul>
      <li>access your personal data</li>
      <li>request correction of inaccurate data</li>
      <li>request deletion of your data</li>
      <li>restrict or object to processing</li>
      <li>request data portability</li>
      <li>withdraw consent where applicable</li>
    </ul>
    <p>To exercise your rights, please contact us at: <a href="mailto:contact@emberlyltd.com">contact@emberlyltd.com</a></p>

    <h3>XII. Cookies</h3>
    <p>We use cookies and similar technologies to:</p>
    <ul>
      <li>ensure proper website functionality</li>
      <li>analyze usage and performance</li>
      <li>improve user experience</li>
    </ul>
    <p>You can manage cookie preferences via your browser settings.</p>

    <h3>XIII. Updates</h3>
    <p>We may update this Privacy Policy from time to time. The latest version will always be available on our website.</p>
  `;

  var TERMS_HTML = `
    <h2 id="legal-modal-terms-title" class="legal-modal__title">Terms &amp; Conditions</h2>
    <p class="legal-modal__meta">Last updated: April 14, 2026</p>

    <h3>I. Introduction</h3>
    <p>These Terms &amp; Conditions ("Terms") govern access to and use of the Emberly Limited website.</p>
    <p>By using the website, you agree to these Terms. If you do not agree, you must discontinue use.</p>

    <h3>II. Nature of Services</h3>
    <p>Emberly provides B2B software solutions for iGaming operators, including:</p>
    <ul>
      <li>affiliate tracking and management platforms</li>
      <li>AML and anti-fraud systems</li>
      <li>analytics and reporting tools</li>
      <li>modular infrastructure components</li>
    </ul>
    <p>All services are intended for business use only.</p>
    <p>We do not operate gambling services or interact with end-users (players).</p>

    <h3>III. Website Use</h3>
    <p>By using the website, you confirm that:</p>
    <ul>
      <li>you are acting in a business capacity</li>
      <li>you have legal authority to represent your organization</li>
      <li>you will use the website in compliance with applicable laws</li>
    </ul>
    <p>You agree not to:</p>
    <ul>
      <li>attempt unauthorized access</li>
      <li>interfere with system operations</li>
      <li>introduce malicious software</li>
      <li>misuse the website for unlawful purposes</li>
    </ul>

    <h3>IV. Intellectual Property</h3>
    <p>All website content, software, and materials are owned by or licensed to Emberly.</p>
    <p>You are granted a limited right to use the website for informational and business purposes only.</p>
    <p>Any reproduction, distribution, or modification without prior written consent is prohibited.</p>

    <h3>V. No Offer of Regulated Services</h3>
    <p>Nothing on this website constitutes:</p>
    <ul>
      <li>a regulated financial service</li>
      <li>legal or compliance advice</li>
      <li>an offer directed at specific jurisdictions</li>
    </ul>
    <p>Clients are responsible for ensuring compliance with their local regulatory requirements.</p>

    <h3>VI. Limitation of Liability</h3>
    <p>To the maximum extent permitted by law:</p>
    <ul>
      <li>the website is provided "as is"</li>
      <li>we do not guarantee uninterrupted access or accuracy</li>
      <li>we are not liable for indirect or consequential damages</li>
    </ul>

    <h3>VII. Suspension and Termination</h3>
    <p>We may suspend or restrict access if:</p>
    <ul>
      <li>these Terms are violated</li>
      <li>required by law or regulatory obligations</li>
      <li>necessary to protect our systems or users</li>
    </ul>

    <h3>VIII. Communications</h3>
    <p>Any information submitted through the website must be accurate and lawful.</p>
    <p>We may use such information to respond to inquiries and improve our services.</p>

    <h3>IX. Security</h3>
    <p>You must not attempt to compromise the security of the website or underlying systems.</p>
    <p>We apply reasonable safeguards but cannot guarantee absolute protection.</p>

    <h3>X. Governing Law</h3>
    <p>These Terms are governed by the laws of Hong Kong.</p>
    <p>Any disputes shall be subject to the jurisdiction of Hong Kong courts.</p>

    <h3>XI. Contact</h3>
    <p>For any questions:</p>
    <p>Emberly Limited<br>
    Email: <a href="mailto:contact@emberlyltd.com">contact@emberlyltd.com</a></p>
  `;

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
