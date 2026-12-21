(() => {
  function initInstallButton() {
    if (document.getElementById('h3InstallWrap')) return;

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (isStandalone) return;

    // Find the main login / enter button or form card
    const buttons = Array.from(document.querySelectorAll('button'));
    const enterBtn =
      buttons.find((b) => /enter|login|start|continue/i.test(b.textContent || '')) ||
      buttons[0];

    if (!enterBtn || !enterBtn.parentElement) return;

    const wrap = document.createElement('div');
    wrap.id = 'h3InstallWrap';
    wrap.style.cssText = 'margin-top:12px; width:100%; text-align:center;';

    const btn = document.createElement('button');
    btn.id = 'installAppBtn';
    btn.type = 'button';
    btn.textContent = 'Download / Install App';
    btn.style.cssText = [
      'width:100%',
      'padding:12px 16px',
      'border-radius:12px',
      'border:1px solid rgba(16,185,129,0.45)',
      'background:rgba(16,185,129,0.12)',
      'color:#34d399',
      'font-weight:700',
      'font-size:14px',
      'cursor:pointer',
      'display:none'
    ].join(';');

    const hint = document.createElement('p');
    hint.id = 'installHint';
    hint.innerHTML = 'Browser install block ho toh Chrome menu (<b>⋮</b>) se <b>Create shortcut</b> ya <b>Add to Home screen</b> dabao.';
    hint.style.cssText = 'display:none; margin:8px 0 0; font-size:12px; line-height:1.4; color:#94a3b8;';

    wrap.appendChild(btn);
    wrap.appendChild(hint);
    enterBtn.insertAdjacentElement('afterend', wrap);

    let deferredPrompt = null;

    const fallbackTimer = setTimeout(() => {
      if (!deferredPrompt) {
        btn.style.display = 'block';
        hint.style.display = 'block';
      }
    }, 2000);

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      clearTimeout(fallbackTimer);
      deferredPrompt = e;
      btn.style.display = 'block';
      btn.textContent = 'Install H3LIUM OMR App';
      hint.style.display = 'none';
    });

    btn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        btn.style.display = 'none';
      } else {
        hint.style.display = 'block';
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      wrap.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInstallButton);
  } else {
    initInstallButton();
  }
})();
