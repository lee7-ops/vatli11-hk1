(() => {
  const $ = id => document.getElementById(id);

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function toast(msg, isError = false) {
    const el = $('toastBar');
    el.textContent = msg;
    el.className = `toast-bar${isError ? ' error' : ''}`;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      credentials: 'include',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      ...opts
    });
    const data = await res.json().catch(() => ({ ok: false, error: 'Phản hồi không hợp lệ' }));
    if (!res.ok || !data.ok) throw new Error(data.error || `Lỗi ${res.status}`);
    return data;
  }

  function switchAdminTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('#adminNav .nav-btn').forEach(b => b.classList.toggle('active', b.dataset.atab === tabId));
    $(tabId).classList.add('active');
  }

  // ==================== USERS ====================
  async function loadUsers() {
    try {
      const data = await api('/api/admin/users');
      const users = data.users || [];
      $('usersCount').textContent = users.length;
      const wrap = $('usersList');
      if (!users.length) {
        wrap.innerHTML = '<p class="muted small">Chưa có tài khoản nào.</p>';
        return;
      }
      wrap.innerHTML = users.map(u => `
        <div class="admin-row">
          <div class="admin-row-main">
            <div class="admin-row-title">${esc(u.display_name)} <span class="badge ${u.role === 'admin' ? 'badge-info' : ''}">${u.role === 'admin' ? 'Admin' : 'Học sinh'}</span> ${Number(u.active) === 1 ? '<span class="badge badge-good">Hoạt động</span>' : '<span class="badge badge-bad">Đã khóa</span>'}</div>
            <div class="admin-row-sub">Tên đăng nhập: <strong>${esc(u.username)}</strong></div>
          </div>
          <div class="admin-row-actions">
            <button type="button" class="btn-outline btn-sm" data-reset-id="${u.id}" data-uname="${esc(u.username)}">Đổi MK</button>
            <button type="button" class="btn-outline btn-sm" data-toggle-id="${u.id}" data-active="${Number(u.active) === 1 ? '0' : '1'}">${Number(u.active) === 1 ? 'Khóa' : 'Mở khóa'}</button>
            ${u.id !== window.VL11_USER?.id ? `<button type="button" class="btn-danger-outline btn-sm" data-del-user="${u.id}" data-uname="${esc(u.username)}">Xóa</button>` : ''}
          </div>
        </div>
      `).join('');

      wrap.querySelectorAll('[data-reset-id]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const pw = prompt(`Nhập mật khẩu mới (≥6 ký tự) cho tài khoản "${btn.dataset.uname}":`);
          if (!pw) return;
          try {
            await api(`/api/admin/users/${btn.dataset.resetId}`, {
              method: 'PATCH',
              body: JSON.stringify({ password: pw })
            });
            toast(`Đã đổi mật khẩu cho ${btn.dataset.uname}!`);
          } catch (err) { toast(err.message, true); }
        });
      });

      wrap.querySelectorAll('[data-toggle-id]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const active = btn.dataset.active === '1';
          try {
            await api(`/api/admin/users/${btn.dataset.toggleId}`, {
              method: 'PATCH',
              body: JSON.stringify({ active })
            });
            toast(active ? 'Đã mở khóa tài khoản!' : 'Đã khóa tài khoản!');
            loadUsers();
          } catch (err) { toast(err.message, true); }
        });
      });

      wrap.querySelectorAll('[data-del-user]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm(`Xóa vĩnh viễn tài khoản "${btn.dataset.uname}"?`)) return;
          try {
            await api(`/api/admin/users/${btn.dataset.delUser}`, { method: 'DELETE' });
            toast('Đã xóa tài khoản!');
            loadUsers();
          } catch (err) { toast(err.message, true); }
        });
      });
    } catch (err) {
      toast(err.message, true);
    }
  }

  // ==================== CONTENT LISTS (FROM BOOTSTRAP) ====================
  async function reloadContent() {
    try {
      const data = await api('/api/bootstrap');
      renderAnnouncements(data.announcements || []);
      renderMaterials(data.materials || []);
      renderCustomQuestions(data.customQuestions || []);
      renderLeaderboard(data.leaderboard || []);
    } catch (err) {
      toast(err.message, true);
    }
  }

  function renderAnnouncements(list) {
    $('annCount').textContent = list.length;
    const wrap = $('annList');
    if (!list.length) {
      wrap.innerHTML = '<p class="muted small">Chưa có thông báo nào.</p>';
      return;
    }
    wrap.innerHTML = list.map(a => `
      <div class="admin-row">
        <div class="admin-row-main">
          <div class="admin-row-title"><span class="badge badge-info">${esc(a.tag)}</span> ${esc(a.title)}</div>
          <div class="admin-row-sub">${esc(a.content)}</div>
        </div>
        <button type="button" class="btn-danger-outline btn-sm" data-del-ann="${a.id}">Xóa</button>
      </div>
    `).join('');
    wrap.querySelectorAll('[data-del-ann]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa thông báo này?')) return;
        try {
          await api(`/api/admin/announcements/${btn.dataset.delAnn}`, { method: 'DELETE' });
          toast('Đã xóa thông báo!');
          reloadContent();
        } catch (err) { toast(err.message, true); }
      });
    });
  }

  function renderMaterials(list) {
    $('matCount').textContent = list.length;
    const wrap = $('matList');
    if (!list.length) {
      wrap.innerHTML = '<p class="muted small">Chưa có tài liệu nào.</p>';
      return;
    }
    wrap.innerHTML = list.map(m => `
      <div class="admin-row">
        <div class="admin-row-main">
          <div class="admin-row-title"><span class="badge">${esc(m.kind)}</span> ${esc(m.title)}</div>
          <div class="admin-row-sub">${esc(m.description || '')} • <a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Mở link ↗</a></div>
        </div>
        <button type="button" class="btn-danger-outline btn-sm" data-del-mat="${m.id}">Xóa</button>
      </div>
    `).join('');
    wrap.querySelectorAll('[data-del-mat]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!confirm('Xóa tài liệu này?')) return;
        try {
          await api(`/api/admin/materials/${btn.dataset.delMat}`, { method: 'DELETE' });
          toast('Đã xóa tài liệu!');
          reloadContent();
        } catch (err) { toast(err.message, true); }
      });
    });
  }

  function renderCustomQuestions(list) {
    $('qCustomCount').textContent = list.length;
    const wrap = $('qCustomList');
    if (!list.length) {
      wrap.innerHTML = '<p class="muted small">Chưa có câu hỏi tùy chỉnh nào.</p>';
      return;
    }
    wrap.innerHTML = list.map(q => `
      <div class="admin-row">
        <div class="admin-row-main">
          <div class="admin-row-title"><span class="badge badge-info">${esc(q.id)}</span> <span class="badge">${esc(q.topic)}</span> <span class="badge badge-warn">${esc(q.difficulty)}</span></div>
          <div class="admin-row-sub">${esc(q.question)}</div>
        </div>
        <button type="button" class="btn-danger-outline btn-sm" data-del-q="${esc(q.id)}">Xóa</button>
      </div>
    `).join('');
    wrap.querySelectorAll('[data-del-q]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!confirm(`Xóa câu hỏi ${btn.dataset.delQ}?`)) return;
        try {
          await api(`/api/admin/questions/${btn.dataset.delQ}`, { method: 'DELETE' });
          toast('Đã xóa câu hỏi!');
          reloadContent();
        } catch (err) { toast(err.message, true); }
      });
    });
  }

  function renderLeaderboard(list) {
    const wrap = $('adminLbList');
    if (!list.length) {
      wrap.innerHTML = '<p class="muted small">Bảng vàng đang trống.</p>';
      return;
    }
    wrap.innerHTML = list.map((e, idx) => `
      <div class="admin-row">
        <div class="admin-row-main">
          <div class="admin-row-title">#${idx + 1} ${esc(e.display_name || e.username)} (${esc(e.mode === 'exam' ? 'Thi thử' : 'Kahoot')})</div>
          <div class="admin-row-sub">${esc(e.label)} • Chính xác ${e.accuracy}%</div>
        </div>
        <strong>${e.mode === 'exam' ? `${Number(e.score).toFixed(2).replace('.', ',')}/10` : Number(e.score).toLocaleString('vi-VN')}</strong>
      </div>
    `).join('');
  }

  function toggleQuestionTypeFields() {
    const t = $('qType').value;
    $('boxMcqFields').classList.toggle('hidden', t !== 'mcq');
    $('boxTf4Fields').classList.toggle('hidden', t !== 'tf4');
    $('boxInputFields').classList.toggle('hidden', t !== 'input');
  }

  // ==================== INIT ====================
  function init() {
    document.querySelectorAll('#adminNav .nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchAdminTab(btn.dataset.atab));
    });

    $('btnRefreshUsers').addEventListener('click', loadUsers);
    $('qType').addEventListener('change', toggleQuestionTypeFields);

    $('formCreateUser').addEventListener('submit', async e => {
      e.preventDefault();
      try {
        await api('/api/admin/users', {
          method: 'POST',
          body: JSON.stringify({
            username: $('uUsername').value.trim(),
            display_name: $('uDisplay').value.trim(),
            password: $('uPassword').value,
            role: $('uRole').value
          })
        });
        toast('Cấp tài khoản thành công!');
        e.target.reset();
        loadUsers();
      } catch (err) { toast(err.message, true); }
    });

    $('formCreateAnn').addEventListener('submit', async e => {
      e.preventDefault();
      try {
        await api('/api/admin/announcements', {
          method: 'POST',
          body: JSON.stringify({
            tag: $('aTag').value.trim(),
            title: $('aTitle').value.trim(),
            content: $('aContent').value.trim()
          })
        });
        toast('Đã đăng thông báo mới!');
        $('aTitle').value = '';
        $('aContent').value = '';
        reloadContent();
      } catch (err) { toast(err.message, true); }
    });

    $('formCreateMat').addEventListener('submit', async e => {
      e.preventDefault();
      try {
        await api('/api/admin/materials', {
          method: 'POST',
          body: JSON.stringify({
            topic: $('mTopic').value,
            kind: $('mKind').value,
            title: $('mTitle').value.trim(),
            description: $('mDesc').value.trim(),
            url: $('mUrl').value.trim()
          })
        });
        toast('Đã thêm tài liệu vào kho lớp!');
        e.target.reset();
        reloadContent();
      } catch (err) { toast(err.message, true); }
    });

    $('formCreateQ').addEventListener('submit', async e => {
      e.preventDefault();
      const type = $('qType').value;
      const body = {
        topic: $('qTopic').value,
        category: $('qCat').value,
        type,
        difficulty: $('qDiff').value,
        question: $('qText').value.trim(),
        steps: $('qSteps').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean),
        trap: $('qTrap').value.trim()
      };
      if (type === 'mcq') {
        body.options = [$('qOpt0').value, $('qOpt1').value, $('qOpt2').value, $('qOpt3').value];
        body.correct = Number($('qCorrect').value);
      } else if (type === 'tf4') {
        body.statements = [0, 1, 2, 3].map(i => ({
          text: $(`qSt${i}`).value.trim(),
          correct: $(`qSt${i}Val`).value === 'true'
        }));
      } else {
        body.answer = $('qAnsNum').value.trim();
        body.unit = $('qAnsUnit').value.trim();
      }

      try {
        const res = await api('/api/admin/questions', {
          method: 'POST',
          body: JSON.stringify(body)
        });
        toast(`Đã thêm câu hỏi ${res.id} vào hệ thống!`);
        e.target.reset();
        toggleQuestionTypeFields();
        reloadContent();
      } catch (err) { toast(err.message, true); }
    });

    $('formChangePw').addEventListener('submit', async e => {
      e.preventDefault();
      try {
        await api('/api/auth/change-password', {
          method: 'POST',
          body: JSON.stringify({
            oldPassword: $('pwOld').value,
            newPassword: $('pwNew').value
          })
        });
        toast('Đổi mật khẩu Admin thành công!');
        e.target.reset();
      } catch (err) { toast(err.message, true); }
    });

    $('btnClearGlobalScores').addEventListener('click', async () => {
      if (!confirm('Xóa toàn bộ bảng vàng điểm số cả lớp?')) return;
      try {
        await api('/api/admin/scores', { method: 'DELETE' });
        toast('Đã xóa bảng vàng!');
        reloadContent();
      } catch (err) { toast(err.message, true); }
    });

    window.addEventListener('vl11:ready', () => {
      loadUsers();
      reloadContent();
    });
  }

  window.addEventListener('DOMContentLoaded', init);
})();
