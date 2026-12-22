// Bộ kết nối Auth, đồng bộ D1 & thanh tài khoản dùng chung cho PHYSICHOOT 11, PHYSILAB 11 và Admin
(() => {
  const LS_KEYS = {
    mastered: 'physichoot11_mastered_topics_v1',
    wrong: 'physichoot11_wrong_bank_v1',
    bookmarks: 'physichoot11_bookmarks_v1',
    examHistory: 'physichoot11_exam_history_v1',
    leaderboard: 'physichoot11_leaderboard_v1',
    sm2: 'physichoot11_sm2_v1',
    topicStats: 'physichoot11_topic_stats_v1'
  };

  function readObj(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch { return {}; }
  }

  function writeObj(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch { /* ignore */ }
  }

  function mergeSm2(localMap, cloudMap) {
    const out = { ...(cloudMap && typeof cloudMap === 'object' ? cloudMap : {}) };
    Object.entries(localMap && typeof localMap === 'object' ? localMap : {}).forEach(([id, lVal]) => {
      const cVal = out[id];
      if (!cVal || (Number(lVal?.lastTs || 0) >= Number(cVal?.lastTs || 0))) {
        out[id] = lVal;
      }
    });
    return out;
  }

  function mergeTopicStats(localMap, cloudMap) {
    const out = { ...(cloudMap && typeof cloudMap === 'object' ? cloudMap : {}) };
    Object.entries(localMap && typeof localMap === 'object' ? localMap : {}).forEach(([tid, lVal]) => {
      const cVal = out[tid];
      if (!cVal || Number(lVal?.attempts || 0) >= Number(cVal?.attempts || 0)) {
        out[tid] = lVal;
      }
    });
    return out;
  }

  function readArr(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch { return []; }
  }

  function writeArr(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch { /* ignore */ }
  }

  function mergeUnique(localArr, cloudArr) {
    return Array.from(new Set([...(Array.isArray(cloudArr) ? cloudArr : []), ...(Array.isArray(localArr) ? localArr : [])]));
  }

  function injectBarStyles() {
    if (document.getElementById('vl11-auth-bar-style')) return;
    const style = document.createElement('style');
    style.id = 'vl11-auth-bar-style';
    style.textContent = `
      .vl11-user-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #fbf6eb;
        border: 1px solid #eadfc9;
        color: #132a36;
        padding: 7px 12px;
        border-radius: 10px;
        font-size: 12.5px;
        font-weight: 700;
        white-space: nowrap;
      }
      .vl11-user-chip .role-dot {
        background: #18566d;
        color: #fff;
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 6px;
        font-weight: 800;
      }
      .vl11-admin-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none;
        background: #ffffff;
        border: 1.5px solid #18566d;
        color: #18566d;
        padding: 7px 12px;
        border-radius: 10px;
        font-size: 12.5px;
        font-weight: 800;
        white-space: nowrap;
        transition: 0.16s;
      }
      .vl11-admin-link:hover {
        background: #18566d;
        color: #fff;
      }
      .vl11-logout-btn {
        background: transparent;
        border: 1px solid #e0d8c9;
        color: #5b6e78;
        padding: 7px 11px;
        border-radius: 10px;
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
        transition: 0.16s;
      }
      .vl11-logout-btn:hover {
        border-color: #d63649;
        color: #d63649;
        background: #fff5f5;
      }
    `;
    document.head.appendChild(style);
  }

  function renderAccountBar(user) {
    if (!user) return;
    injectBarStyles();
    const container = document.querySelector('.topbar-actions, .header-actions');
    if (!container || container.querySelector('#vl11AccountWrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'vl11AccountWrap';
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;';

    const chip = document.createElement('span');
    chip.className = 'vl11-user-chip';
    chip.innerHTML = `<span>👤 ${escapeHtml(user.display_name)}</span>${user.role === 'admin' ? '<span class="role-dot">Admin</span>' : ''}`;
    wrap.appendChild(chip);

    if (user.role === 'admin' && !location.pathname.endsWith('/admin.html')) {
      const adminLink = document.createElement('a');
      adminLink.href = '/admin.html';
      adminLink.className = 'vl11-admin-link';
      adminLink.textContent = '⚙️ Quản trị ↗';
      wrap.appendChild(adminLink);
    }

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'vl11-logout-btn';
    logoutBtn.textContent = 'Đăng xuất';
    logoutBtn.addEventListener('click', () => window.VL11Auth.logout());
    wrap.appendChild(logoutBtn);

    container.appendChild(wrap);
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let syncTimer = null;

  const authApi = {
    user: null,
    announcements: [],
    materials: [],
    customQuestions: [],
    leaderboard: [],
    ready: false,
    isCloud: /^https?:$/.test(location.protocol),

    async bootstrap() {
      if (!this.isCloud) {
        this.ready = true;
        window.dispatchEvent(new CustomEvent('vl11:ready', { detail: { offline: true } }));
        return null;
      }

      try {
        const res = await fetch('/api/bootstrap', { credentials: 'include', cache: 'no-store' });
        if (res.status === 401) {
          location.href = `/login.html?next=${encodeURIComponent(location.pathname)}`;
          return null;
        }
        if (!res.ok) return null;

        const data = await res.json();
        if (!data?.ok) return null;

        this.user = data.user;
        this.announcements = data.announcements || [];
        this.materials = data.materials || [];
        this.customQuestions = data.customQuestions || [];
        this.leaderboard = data.leaderboard || [];
        this.ready = true;

        window.VL11_USER = this.user;
        window.VL11_ANNOUNCEMENTS = this.announcements;
        window.VL11_MATERIALS = this.materials;
        window.VL11_LEADERBOARD = this.leaderboard;

        // Hòa custom questions do Admin thêm vào window.QUESTIONS (không trùng ID)
        if (Array.isArray(window.QUESTIONS) && this.customQuestions.length) {
          const existing = new Set(window.QUESTIONS.map(q => q.id));
          this.customQuestions.forEach(cq => {
            if (!existing.has(cq.id)) {
              window.QUESTIONS.push(cq);
              existing.add(cq.id);
            }
          });
        }

        // Đồng bộ trạng thái học từ D1 về localStorage
        if (data.userState) {
          if (Array.isArray(data.userState.mastered)) {
            writeArr(LS_KEYS.mastered, mergeUnique(readArr(LS_KEYS.mastered), data.userState.mastered));
          }
          if (Array.isArray(data.userState.wrong)) {
            writeArr(LS_KEYS.wrong, mergeUnique(readArr(LS_KEYS.wrong), data.userState.wrong));
          }
          if (Array.isArray(data.userState.bookmarks)) {
            writeArr(LS_KEYS.bookmarks, mergeUnique(readArr(LS_KEYS.bookmarks), data.userState.bookmarks));
          }
          if (Array.isArray(data.userState.examHistory) && data.userState.examHistory.length > readArr(LS_KEYS.examHistory).length) {
            writeArr(LS_KEYS.examHistory, data.userState.examHistory);
          }
          if (Array.isArray(data.userState.leaderboardLocal) && data.userState.leaderboardLocal.length > readArr(LS_KEYS.leaderboard).length) {
            writeArr(LS_KEYS.leaderboard, data.userState.leaderboardLocal);
          }
          if (data.userState.sm2 && typeof data.userState.sm2 === 'object') {
            writeObj(LS_KEYS.sm2, mergeSm2(readObj(LS_KEYS.sm2), data.userState.sm2));
          }
          if (data.userState.topicStats && typeof data.userState.topicStats === 'object') {
            writeObj(LS_KEYS.topicStats, mergeTopicStats(readObj(LS_KEYS.topicStats), data.userState.topicStats));
          }
        }

        renderAccountBar(this.user);
        window.dispatchEvent(new CustomEvent('vl11:ready', { detail: data }));
        return data;
      } catch {
        return null;
      }
    },

    async saveScore(mode, label, score, accuracy = 0) {
      if (!this.isCloud || !this.user) return;
      try {
        await fetch('/api/scores', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode, label, score, accuracy })
        });
      } catch { /* fail-safe */ }
    },

    syncState() {
      if (!this.isCloud || !this.user) return;
      if (syncTimer) clearTimeout(syncTimer);
      syncTimer = setTimeout(async () => {
        try {
          await fetch('/api/state', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mastered: readArr(LS_KEYS.mastered),
              wrong: readArr(LS_KEYS.wrong),
              bookmarks: readArr(LS_KEYS.bookmarks),
              examHistory: readArr(LS_KEYS.examHistory),
              leaderboardLocal: readArr(LS_KEYS.leaderboard),
              sm2: readObj(LS_KEYS.sm2),
              topicStats: readObj(LS_KEYS.topicStats)
            })
          });
        } catch { /* fail-safe */ }
      }, 600);
    },

    async logout() {
      if (this.isCloud) {
        try {
          await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
        } catch { /* ignore */ }
      }
      location.href = '/login.html';
    }
  };

  window.VL11Auth = authApi;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => authApi.bootstrap());
  } else {
    authApi.bootstrap();
  }
})();
