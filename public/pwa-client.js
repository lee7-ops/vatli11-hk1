// PWA Client: Đăng ký Service Worker an toàn Auth & hiện nút cài app (Android/PC + hướng dẫn iOS)
(() => {
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const isIos = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent || '') && !window.MSStream;

  let deferredPrompt = null;

  function injectStyles() {
    if (document.getElementById('vl11-pwa-style')) return;
    const style = document.createElement('style');
    style.id = 'vl11-pwa-style';
    style.textContent = `
      .vl11-pwa-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background: #fbf6eb;
        border: 1.5px solid #eadfc9;
        color: #8c601c;
        padding: 7px 12px;
        border-radius: 10px;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
        transition: 0.16s;
      }
      .vl11-pwa-btn:hover {
        background: #f5ebd3;
        border-color: #d8c39b;
      }
      .vl11-pwa-modal {
        position: fixed;
        inset: 0;
        z-index: 200;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(19, 42, 54, 0.48);
        backdrop-filter: blur(4px);
      }
      .vl11-pwa-modal.hidden { display: none !important; }
      .vl11-pwa-dialog {
        width: 100%;
        max-width: 390px;
        background: #ffffff;
        border: 1.5px solid #e6e0d5;
        border-radius: 18px;
        padding: 22px;
        color: #132a36;
        box-shadow: 0 20px 50px rgba(19, 42, 54, 0.25);
      }
      .vl11-pwa-dialog h3 {
        font-family: 'Montserrat', 'Be Vietnam Pro', sans-serif;
        font-size: 18px;
        font-weight: 900;
        margin-bottom: 10px;
        color: #18566d;
      }
      .vl11-pwa-steps {
        background: #fbf6eb;
        border: 1px solid #eadfc9;
        border-radius: 12px;
        padding: 12px 14px 12px 28px;
        font-size: 13.5px;
        line-height: 1.65;
        margin: 10px 0 16px;
      }
      .vl11-pwa-close {
        width: 100%;
        border: none;
        background: #18566d;
        color: #fff;
        font-family: inherit;
        font-size: 14px;
        font-weight: 800;
        padding: 10px 16px;
        border-radius: 10px;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function showIosModal() {
    injectStyles();
    let modal = document.getElementById('vl11PwaIosModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'vl11PwaIosModal';
      modal.className = 'vl11-pwa-modal';
      modal.innerHTML = `
        <div class="vl11-pwa-dialog">
          <h3>📲 Cài Vật Lí 11 lên iPhone / iPad</h3>
          <p style="font-size:13.5px;color:#5b6e78;">Dùng như app riêng trên màn hình chính, mở cực nhanh:</p>
          <ol class="vl11-pwa-steps">
            <li>Bấm nút <strong>Chia sẻ (Share ⬆️)</strong> ở thanh công cụ Safari.</li>
            <li>Cuộn xuống chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong>.</li>
            <li>Bấm <strong>Thêm (Add)</strong> ở góc trên bên phải là xong!</li>
          </ol>
          <button type="button" class="vl11-pwa-close" id="vl11PwaIosClose">Đã hiểu</button>
        </div>
      `;
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.id === 'vl11PwaIosClose') {
          modal.classList.add('hidden');
        }
      });
      document.body.appendChild(modal);
    }
    modal.classList.remove('hidden');
  }

  function ensureInstallButton() {
    if (isStandalone()) return;
    if (!deferredPrompt && !isIos()) return;
    const container = document.querySelector('.topbar-actions, .header-actions, .site-bar-inner');
    if (!container || document.getElementById('vl11PwaInstallBtn')) return;
    injectStyles();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'vl11PwaInstallBtn';
    btn.className = 'vl11-pwa-btn';
    btn.textContent = '📲 Cài App';
    if (container.classList.contains('site-bar-inner')) {
      btn.style.marginLeft = 'auto';
    }
    btn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const res = await deferredPrompt.userChoice;
          if (res && res.outcome === 'accepted') btn.remove();
        } catch { /* ignore */ }
        deferredPrompt = null;
      } else if (isIos()) {
        showIosModal();
      }
    });
    container.appendChild(btn);
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    ensureInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    const btn = document.getElementById('vl11PwaInstallBtn');
    if (btn) btn.remove();
    deferredPrompt = null;
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (isIos() && !isStandalone()) ensureInstallButton();
    });
  } else if (isIos() && !isStandalone()) {
    ensureInstallButton();
  }
})();
