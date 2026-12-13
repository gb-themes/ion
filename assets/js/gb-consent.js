// gb-consent: cookie choices. Off until <html data-gb-consent>: then a first visit shows a banner where rejecting is as
// easy as accepting, and the answer is kept 12 months ("gb-consent" in localStorage). Optional scripts are written
// <script type="text/plain" data-gb-consent="analytics|marketing" src="…"> and run only once that kind is allowed;
// document gets a "gb:consent" event with the choice. Any [data-gb-consent-open] button opens the settings, even
// with the banner off, so a cookie page can always offer them. window.gbConsent() returns the current choice or null.
(() => {
  const KEY = 'gb-consent', YEAR = 365 * 864e5;
  const kinds = [
    ['necessary', 'Necessary', 'Your colour mode, preset and this choice. Always on: the site needs them to remember what you asked for.'],
    ['analytics', 'Analytics', 'Counts visits and pages read, so we can see what helps. No personal profile.'],
    ['marketing', 'Marketing', 'Lets advertising partners show you relevant offers on other sites.'],
  ];
  const read = () => {
    try { const c = JSON.parse(localStorage.getItem(KEY)); return c && Date.now() - c.at < YEAR ? c : null; } catch { return null; }
  };
  window.gbConsent = read;

  const run = (c) => {
    document.querySelectorAll('script[type="text/plain"][data-gb-consent]').forEach((old) => {
      if (!c[old.dataset.gbConsent]) return;
      const s = document.createElement('script');
      [...old.attributes].forEach((a) => a.name !== 'type' && s.setAttribute(a.name, a.value));
      s.text = old.text;
      old.replaceWith(s);
    });
    document.dispatchEvent(new CustomEvent('gb:consent', { detail: c }));
  };
  const save = (analytics, marketing) => {
    const c = { necessary: true, analytics, marketing, at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(c));
    banner?.remove();
    banner = null;
    run(c);
    window.gbToast?.('Cookie choices saved.');
  };

  const btn = (label, cls, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `btn ${cls}`; b.textContent = label;
    b.addEventListener('click', fn);
    return b;
  };

  let dialog;
  const settings = () => {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'dialog gb-consent-dialog';
      dialog.setAttribute('aria-labelledby', 'gbConsentTitle');
      const c = read() ?? {};
      dialog.innerHTML = `<form class="gb-panel m-0" method="dialog">
        <button type="button" class="gb-close" aria-label="Close"></button>
        <h2 class="gb-block-title" id="gbConsentTitle">Cookie <b>settings</b></h2>
        <p>Choose which optional cookies we may use. You can change this any time on the <a href="cookies.html">cookie policy</a> page.</p>
        ${kinds.map(([k, name, text]) => `<div class="form-field"><input type="checkbox" class="check" id="gbc-${k}" name="${k}"${k === 'necessary' ? ' checked disabled' : c[k] ? ' checked' : ''} aria-describedby="gbc-${k}-text"><label for="gbc-${k}"><b>${name}</b><br><span class="gb-small" id="gbc-${k}-text">${text}</span></label></div>`).join('')}
        <div class="gb-consent-actions"></div></form>`;
      const box = dialog.querySelector('.gb-consent-actions');
      const close = () => dialog.close();
      box.append(
        btn('Save choices', 'gb-btn-dark', () => { save(dialog.querySelector('#gbc-analytics').checked, dialog.querySelector('#gbc-marketing').checked); close(); }),
        btn('Reject all', 'gb-btn-light', () => { save(false, false); close(); }),
        btn('Accept all', 'gb-btn-light', () => { save(true, true); close(); }),
      );
      dialog.querySelector('.gb-close').addEventListener('click', close);
      document.body.append(dialog);
    }
    const c = read() ?? {};
    ['analytics', 'marketing'].forEach((k) => { dialog.querySelector(`#gbc-${k}`).checked = !!c[k]; });
    dialog.showModal();
  };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-gb-consent-open]')) settings(); });

  let banner = null;
  const c = read();
  if (c) run(c);
  else if (document.documentElement.hasAttribute('data-gb-consent')) {
    banner = document.createElement('section');
    banner.className = 'gb-panel gb-consent';
    banner.setAttribute('aria-label', 'Cookie choices');
    banner.innerHTML = '<p class="mb-0"><b>Cookies.</b> We use necessary cookies to make the site work. With your OK we also use analytics and marketing cookies. <a href="cookies.html">Read more</a></p><div class="gb-consent-actions"></div>';
    banner.querySelector('.gb-consent-actions').append(
      btn('Accept all', 'gb-btn-dark', () => save(true, true)),
      btn('Reject all', 'gb-btn-dark', () => save(false, false)),
      btn('Settings', 'gb-btn-light', settings),
    );
    document.body.append(banner);
  }
})();
