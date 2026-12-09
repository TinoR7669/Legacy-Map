/* Shared behaviour for every Quadrant Labs page. Settings live in site-config.js. */
(function () {
  const C = window.QL_CONFIG || {};
  const pay = C.pay || {};
  const mailto = (subject, body) =>
    'mailto:' + C.email + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : '');

  function wire(root) {
    root = root || document;
    root.querySelectorAll('[data-ql]').forEach(el => {
      const v = C[el.dataset.ql];
      if (v) el.textContent = v;
    });
    root.querySelectorAll('a[data-ql-mail]').forEach(a => {
      a.href = mailto(a.dataset.qlMail || (C.company + ' inquiry'));
    });
    root.querySelectorAll('a[data-ql-tel]').forEach(a => {
      a.href = 'tel:+1' + String(C.phone || '').replace(/\D/g, '');
    });
    /* Payment buttons: Stripe link if set, otherwise an invoice request by email */
    root.querySelectorAll('a[data-pay]').forEach(a => {
      const link = pay[a.dataset.pay];
      const label = a.dataset.label || a.textContent.trim();
      if (link && /^https:\/\//.test(link)) {
        a.href = link;
        a.rel = 'noopener';
        a.dataset.live = '1';
      } else {
        a.href = mailto('Invoice request: ' + label,
          'Hi Quadrant Labs,\n\nPlease send me an invoice for: ' + label + '\n\nName:\nFirm:\nBilling email:\n');
        if (a.dataset.fallback) a.textContent = a.dataset.fallback;
        a.dataset.live = '0';
      }
    });
  }

  /* Send a form: to the form service if configured, otherwise open the visitor's email app. */
  async function send(subject, fields) {
    const body = Object.entries(fields).map(([k, v]) => k + ': ' + (v || '-')).join('\n');
    if (C.formEndpoint) {
      const res = await fetch(C.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.assign({ _subject: subject }, fields))
      });
      if (!res.ok) throw new Error('send failed');
      return { mode: 'sent', body };
    }
    location.href = mailto(subject, body);
    return { mode: 'mail', body };
  }

  window.QL = { config: C, mailto, wire, send };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => wire());
  else wire();
})();
