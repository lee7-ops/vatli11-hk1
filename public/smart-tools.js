// Bộ công cụ học tập thông minh dùng chung cho PHYSILAB 11, PHYSICHOOT 11 & KAHOOT LIVE:
// 1. Spaced Repetition (SM-2) + Heatmap điểm yếu 6 chủ đề
// 2. Gợi ý 3 tầng (Scaffolded Hints)
// 3. Bảng nháp cảm ứng (Canvas) + Bộ đổi đơn vị nhanh + Bảng hằng số
// 4. Chế độ Tập trung (Focus Mode) + Đồng hồ Pomodoro 25/5
// 5. Xuất Phiếu Báo Điểm ảnh PNG (1080x1350)

(() => {
  const SM2_KEY = 'physichoot11_sm2_v1';
  const TOPIC_STATS_KEY = 'physichoot11_topic_stats_v1';
  const DAY_MS = 24 * 3600 * 1000;

  function loadObj(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch { return {}; }
  }

  function saveObj(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch { /* ignore */ }
    if (window.VL11Auth && typeof window.VL11Auth.syncState === 'function') {
      window.VL11Auth.syncState();
    }
  }

  // ==================== 1. SM-2 SPACED REPETITION & HEATMAP ====================
  function recordAttempt(q, isCorrect) {
    if (!q || !q.id) return;
    const now = Date.now();
    // Cập nhật SM-2 (chỉ lưu tối đa 240 thẻ mới nhất để giữ gọn D1)
    const sm2 = loadObj(SM2_KEY);
    const prev = sm2[q.id] || { reps: 0, intervalDays: 0, ease: 2.5, dueTs: now, wrongCount: 0, lastTs: now };
    if (isCorrect) {
      const nextReps = prev.reps + 1;
      let intervalDays = 1;
      if (nextReps === 1) intervalDays = 1;
      else if (nextReps === 2) intervalDays = 3;
      else if (nextReps === 3) intervalDays = 7;
      else intervalDays = Math.min(60, Math.round(prev.intervalDays * prev.ease));
      const ease = Math.max(1.3, Math.round((prev.ease + 0.08) * 100) / 100);
      sm2[q.id] = {
        reps: nextReps,
        intervalDays,
        ease,
        dueTs: now + intervalDays * DAY_MS,
        wrongCount: prev.wrongCount || 0,
        lastTs: now
      };
    } else {
      sm2[q.id] = {
        reps: 0,
        intervalDays: 0,
        ease: Math.max(1.3, Math.round((prev.ease - 0.2) * 100) / 100),
        dueTs: now - 1000, // Nhắc ôn ngay lập tức!
        wrongCount: (prev.wrongCount || 0) + 1,
        lastTs: now
      };
    }

    const keys = Object.keys(sm2);
    if (keys.length > 240) {
      keys.sort((a, b) => (sm2[a].lastTs || 0) - (sm2[b].lastTs || 0));
      while (keys.length > 220) {
        const drop = keys.shift();
        delete sm2[drop];
      }
    }
    saveObj(SM2_KEY, sm2);

    // Cập nhật Heatmap chủ đề
    if (q.topic) {
      const ts = loadObj(TOPIC_STATS_KEY);
      const cur = ts[q.topic] || { attempts: 0, correct: 0, updatedAt: now };
      cur.attempts += 1;
      if (isCorrect) cur.correct += 1;
      cur.updatedAt = now;
      ts[q.topic] = cur;
      saveObj(TOPIC_STATS_KEY, ts);
    }
  }

  function getDueIds(questionMap) {
    const sm2 = loadObj(SM2_KEY);
    const now = Date.now();
    return Object.entries(sm2)
      .filter(([id, rec]) => rec && Number(rec.dueTs) <= now && (!questionMap || questionMap.has(id)))
      .sort((a, b) => (a[1].dueTs || 0) - (b[1].dueTs || 0))
      .map(([id]) => id);
  }

  function getSm2Stats(questionMap) {
    const sm2 = loadObj(SM2_KEY);
    const now = Date.now();
    let due = 0;
    let soon = 0;
    let mastered = 0;
    let total = 0;
    Object.entries(sm2).forEach(([id, rec]) => {
      if (!rec) return;
      if (questionMap && !questionMap.has(id)) return;
      total++;
      if (rec.dueTs <= now) due++;
      else if (rec.intervalDays >= 7) mastered++;
      else soon++;
    });
    return { total, due, soon, mastered };
  }

  function getTopicHeatmap(topics) {
    const stats = loadObj(TOPIC_STATS_KEY);
    return (topics || []).map(t => {
      const s = stats[t.id] || { attempts: 0, correct: 0 };
      const pct = s.attempts > 0 ? Math.round((s.correct / s.attempts) * 100) : null;
      let level = 'cold';
      let label = 'Chưa luyện';
      if (pct !== null) {
        if (pct < 60) { level = 'red'; label = 'Cần ôn gấp'; }
        else if (pct < 85) { level = 'amber'; label = 'Đang chắc dần'; }
        else { level = 'green'; label = 'Vững vàng'; }
      }
      return { ...t, attempts: s.attempts, correct: s.correct, pct, level, label };
    });
  }

  // ==================== 2. GỢI Ý 3 TẦNG (SCAFFOLDED HINTS) ====================
  const TOPIC_BASE_FORMULA = {
    oscillation: 'Công thức gốc: $W = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2A^2$, $A^2 = x^2 + \\frac{v^2}{\\omega^2}$, $f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$.',
    waves: 'Công thức gốc: $v = \\lambda f = \\frac{\\omega}{k}$, $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$, $I = \\frac{P}{4\\pi r^2}$.',
    em: 'Công thức gốc: $\\lambda = \\frac{c}{f}$ ($c = 3\\cdot 10^8\\text{ m/s}$), sóng phản xạ $d = \\frac{c\\Delta t}{2}$, $I \\propto \\frac{1}{r^2}$.',
    interf_mech: 'Công thức gốc (2 nguồn cùng pha): cực đại $d_2 - d_1 = k\\lambda$; cực tiểu $d_2 - d_1 = (k + 0{,}5)\\lambda$.',
    young: 'Công thức gốc: $i = \\frac{\\lambda D}{a}$, vân sáng $x = ki$, vân tối thứ $(n+1)$ có $x = (n + 0{,}5)i$.',
    standing: 'Công thức gốc: 2 đầu cố định $\\ell = k\\frac{\\lambda}{2}$ ($f_k = kf_{\\min}$); 1 đầu tự do $\\ell = (2k+1)\\frac{\\lambda}{4}$ ($f_k = (2k+1)f_{\\min}$).'
  };

  function getScaffoldedHints(q) {
    const t1 = TOPIC_BASE_FORMULA[q?.topic] || 'Đọc kỹ dữ kiện, quy đổi tất cả đại lượng về cùng hệ đơn vị trước khi tính.';
    const t2 = q?.hint || 'Lập tỉ số giữa hai trạng thái để khử các hằng số chưa biết rồi suy ra ẩn cần tìm.';
    const steps = Array.isArray(q?.steps) ? q.steps : [];
    const t3 = steps.length > 0
      ? steps[0]
      : 'Bắt đầu bằng việc liệt kê các đại lượng đã biết và thay vào công thức biến đổi ở Tầng 2.';
    return [
      { tier: 1, title: 'Tầng 1 — Nhắc công thức gốc', text: t1 },
      { tier: 2, title: 'Tầng 2 — Hướng biến đổi & Khử ẩn', text: t2 },
      { tier: 3, title: 'Tầng 3 — Mở bước giải đầu tiên', text: t3 }
    ];
  }

  // ==================== 3. STYLES DÙNG CHUNG ====================
  function injectStyles() {
    if (document.getElementById('vl11-smart-style')) return;
    const style = document.createElement('style');
    style.id = 'vl11-smart-style';
    style.textContent = `
      /* Nút nổi Giấy nháp & Đổi đơn vị */
      .vl11-fab-scratch {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 65;
        border: 1.5px solid #eadfc9;
        background: #18566d;
        color: #fff;
        font-family: 'Be Vietnam Pro', system-ui, sans-serif;
        font-size: 13px;
        font-weight: 800;
        padding: 11px 16px;
        border-radius: 999px;
        box-shadow: 0 10px 26px rgba(19, 42, 54, 0.28);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: 0.16s;
      }
      .vl11-fab-scratch:hover { background: #114153; transform: translateY(-2px); }
      @media (max-width: 960px) {
        .vl11-fab-scratch { bottom: 124px; right: 12px; padding: 9px 13px; font-size: 12px; }
      }

      /* Panel Bảng nháp & Đổi đơn vị */
      .vl11-scratch-modal {
        position: fixed;
        right: 18px;
        bottom: 72px;
        z-index: 80;
        width: min(430px, calc(100vw - 24px));
        background: #ffffff;
        border: 1.5px solid #e6e0d5;
        border-radius: 18px;
        box-shadow: 0 18px 46px rgba(19, 42, 54, 0.24);
        overflow: hidden;
        color: #132a36;
      }
      .vl11-scratch-modal.hidden { display: none !important; }
      @media (max-width: 960px) {
        .vl11-scratch-modal { right: 12px; bottom: 170px; width: calc(100vw - 24px); }
      }
      .vl11-sp-head {
        background: #fbf6eb;
        border-bottom: 1px solid #eadfc9;
        padding: 10px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .vl11-sp-tabs { display: flex; gap: 6px; }
      .vl11-sp-tab {
        border: 1px solid #d5cdbe;
        background: #fff;
        color: #5b6e78;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        padding: 5px 10px;
        border-radius: 8px;
        cursor: pointer;
      }
      .vl11-sp-tab.active { background: #18566d; border-color: #18566d; color: #fff; }
      .vl11-sp-close {
        border: none;
        background: transparent;
        font-size: 18px;
        font-weight: 900;
        color: #5b6e78;
        cursor: pointer;
        padding: 2px 6px;
      }
      .vl11-sp-body { padding: 12px; }
      .vl11-canvas-tools {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }
      .vl11-tool-group { display: flex; gap: 5px; align-items: center; }
      .vl11-color-dot {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2px solid #fff;
        box-shadow: 0 0 0 1.5px #d5cdbe;
        cursor: pointer;
      }
      .vl11-color-dot.active { box-shadow: 0 0 0 2.5px #18566d; transform: scale(1.1); }
      .vl11-mini-btn {
        border: 1px solid #d5cdbe;
        background: #fbf9f4;
        color: #132a36;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 7px;
        cursor: pointer;
      }
      .vl11-mini-btn.active { background: #e6f1f4; border-color: #18566d; color: #18566d; }
      .vl11-canvas-wrap {
        border: 1.5px solid #d5cdbe;
        border-radius: 12px;
        overflow: hidden;
        background: #fffdf8;
      }
      .vl11-canvas-wrap.grid-on {
        background-image: linear-gradient(to right, rgba(24,86,109,0.08) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(24,86,109,0.08) 1px, transparent 1px);
        background-size: 20px 20px;
      }
      #vl11ScratchCanvas { display: block; width: 100%; height: 240px; touch-action: none; cursor: crosshair; }

      /* Unit Converter */
      .vl11-conv-select, .vl11-conv-input {
        width: 100%;
        padding: 9px 11px;
        border-radius: 9px;
        border: 1.5px solid #d5cdbe;
        background: #fbf9f4;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        color: #132a36;
        margin-bottom: 8px;
      }
      .vl11-conv-result {
        background: #fbf6eb;
        border: 1px solid #eadfc9;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 14px;
        font-weight: 800;
        color: #18566d;
        text-align: center;
        margin-bottom: 10px;
      }
      .vl11-const-list {
        background: #fbf9f4;
        border: 1px solid #e6e0d5;
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 12px;
        line-height: 1.7;
        color: #5b6e78;
      }

      /* Focus Mode & Pomodoro Bar */
      .vl11-focus-bar {
        position: fixed;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 95;
        background: #132a36;
        color: #fff;
        border: 1.5px solid #eadfc9;
        border-radius: 999px;
        padding: 7px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 12px 30px rgba(19, 42, 54, 0.35);
        font-size: 12.5px;
        font-weight: 700;
        max-width: calc(100vw - 20px);
        flex-wrap: nowrap;
      }
      .vl11-focus-bar.hidden { display: none !important; }
      .vl11-pomo-time {
        font-family: 'Montserrat', sans-serif;
        font-size: 16px;
        font-weight: 900;
        color: #f5d487;
        min-width: 54px;
        text-align: center;
      }
      .vl11-fb-btn {
        border: 1px solid rgba(255,255,255,0.28);
        background: rgba(255,255,255,0.1);
        color: #fff;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 800;
        padding: 4px 9px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
      }
      .vl11-fb-btn:hover { background: rgba(255,255,255,0.22); }
      body.focus-mode .site-header,
      body.focus-mode .class-board-grid { display: none !important; }
      body.focus-mode .page-shell { padding-top: 64px !important; }

      /* Hint 3-tier UI inside cards */
      .hint-tier-box {
        background: #fbf6eb;
        border: 1px solid #eadfc9;
        border-left: 4px solid #c88a14;
        border-radius: 10px;
        padding: 10px 13px;
        margin-bottom: 8px;
        font-size: 13.5px;
      }
      .hint-tier-title {
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        color: #8c601c;
        letter-spacing: 0.4px;
        margin-bottom: 3px;
      }
      .hint-next-btn {
        border: 1px dashed #c88a14;
        background: #fff;
        color: #8c601c;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        padding: 5px 11px;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  // ==================== 4. BẢNG NHÁP & ĐỔI ĐƠN VỊ ====================
  const UNIT_PAIRS = [
    { id: 'cm_m', label: 'cm ↔ m (Độ dài)', a: 'cm', b: 'm', factor: 0.01 },
    { id: 'mm_m', label: 'mm ↔ m (Khoảng vân / khe)', a: 'mm', b: 'm', factor: 0.001 },
    { id: 'um_nm', label: 'µm ↔ nm (Bước sóng ánh sáng)', a: 'µm', b: 'nm', factor: 1000 },
    { id: 'um_m', label: 'µm ↔ m', a: 'µm', b: 'm', factor: 1e-6 },
    { id: 'kmh_ms', label: 'km/h ↔ m/s (Tốc độ)', a: 'km/h', b: 'm/s', factor: 1 / 3.6 },
    { id: 'min_s', label: 'phút ↔ giây (Thời gian)', a: 'phút', b: 's', factor: 60 },
    { id: 'mhz_hz', label: 'MHz ↔ Hz (Tần số vô tuyến)', a: 'MHz', b: 'Hz', factor: 1e6 },
    { id: 'us_s', label: 'µs ↔ s (Xung ra-đa)', a: 'µs', b: 's', factor: 1e-6 },
    { id: 'mj_j', label: 'mJ ↔ J (Năng lượng)', a: 'mJ', b: 'J', factor: 0.001 },
    { id: 'g_kg', label: 'g ↔ kg (Khối lượng)', a: 'g', b: 'kg', factor: 0.001 }
  ];

  function fmtConv(n) {
    if (!Number.isFinite(n)) return '—';
    const abs = Math.abs(n);
    if (abs !== 0 && (abs < 1e-4 || abs >= 1e6)) return n.toExponential(3).replace('.', ',');
    return String(Math.round(n * 1e6) / 1e6).replace('.', ',');
  }

  function mountScratchpadWidget() {
    injectStyles();
    if (document.getElementById('vl11ScratchFab')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'vl11ScratchFab';
    fab.className = 'vl11-fab-scratch';
    fab.innerHTML = '✏️ Nháp &amp; Đổi đơn vị';
    document.body.appendChild(fab);

    const panel = document.createElement('div');
    panel.id = 'vl11ScratchPanel';
    panel.className = 'vl11-scratch-modal hidden';
    panel.innerHTML = `
      <div class="vl11-sp-head">
        <div class="vl11-sp-tabs">
          <button type="button" class="vl11-sp-tab active" data-sptab="draw">✏️ Giấy nháp</button>
          <button type="button" class="vl11-sp-tab" data-sptab="unit">🔁 Đổi đơn vị</button>
        </div>
        <button type="button" class="vl11-sp-close" id="vl11SpClose">✕</button>
      </div>
      <div class="vl11-sp-body" id="vl11SpDrawPane">
        <div class="vl11-canvas-tools">
          <div class="vl11-tool-group">
            <button type="button" class="vl11-color-dot active" data-color="#18566d" style="background:#18566d;" title="Xanh cổ vịt"></button>
            <button type="button" class="vl11-color-dot" data-color="#c93344" style="background:#c93344;" title="Đỏ nhấn"></button>
            <button type="button" class="vl11-color-dot" data-color="#132a36" style="background:#132a36;" title="Đen mực"></button>
            <button type="button" class="vl11-mini-btn" id="vl11BtnEraser">Tẩy</button>
          </div>
          <div class="vl11-tool-group">
            <button type="button" class="vl11-mini-btn active" id="vl11BtnGrid">Ô ly</button>
            <button type="button" class="vl11-mini-btn" id="vl11BtnUndo">↩ Hoàn tác</button>
            <button type="button" class="vl11-mini-btn" id="vl11BtnClear">Xóa</button>
          </div>
        </div>
        <div class="vl11-canvas-wrap grid-on" id="vl11CanvasWrap">
          <canvas id="vl11ScratchCanvas" width="800" height="480"></canvas>
        </div>
      </div>
      <div class="vl11-sp-body hidden" id="vl11SpUnitPane">
        <select class="vl11-conv-select" id="vl11ConvSelect">
          ${UNIT_PAIRS.map(p => `<option value="${p.id}">${p.label}</option>`).join('')}
        </select>
        <input type="text" class="vl11-conv-input" id="vl11ConvInput" inputmode="decimal" placeholder="Nhập số cần quy đổi (VD: 25)..." value="1" />
        <div class="vl11-conv-result" id="vl11ConvResult">1 cm = 0,01 m</div>
        <div class="vl11-const-list">
          <strong>Hằng số thường dùng Vật Lí 11:</strong><br/>
          • Tốc độ ánh sáng chân không: <code>c = 3×10⁸ m/s</code><br/>
          • Tốc độ âm không khí: <code>v ≈ 340 m/s</code><br/>
          • Gia tốc trọng trường: <code>g ≈ 10 m/s²</code> (hoặc 9,8)<br/>
          • Công thức nhanh Y-âng: <code>i (mm) = λ (µm) · D (m) / a (mm)</code>
        </div>
      </div>
    `;
    document.body.appendChild(panel);

    fab.addEventListener('click', () => panel.classList.toggle('hidden'));
    panel.querySelector('#vl11SpClose').addEventListener('click', () => panel.classList.add('hidden'));

    // Chuyển tab
    panel.querySelectorAll('.vl11-sp-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('.vl11-sp-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const isDraw = btn.dataset.sptab === 'draw';
        panel.querySelector('#vl11SpDrawPane').classList.toggle('hidden', !isDraw);
        panel.querySelector('#vl11SpUnitPane').classList.toggle('hidden', isDraw);
      });
    });

    // Canvas vẽ cảm ứng
    const canvas = panel.querySelector('#vl11ScratchCanvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let penColor = '#18566d';
    let erasing = false;
    const undoStack = [];

    function pushUndo() {
      try {
        if (undoStack.length >= 20) undoStack.shift();
        undoStack.push(canvas.toDataURL());
      } catch { /* ignore */ }
    }

    function getPt(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      pushUndo();
      const pt = getPt(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = erasing ? 28 : 4;
      ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
      ctx.strokeStyle = penColor;
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const pt = getPt(e);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    });
    const endDraw = () => { drawing = false; ctx.closePath(); };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    panel.querySelectorAll('.vl11-color-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        erasing = false;
        panel.querySelector('#vl11BtnEraser').classList.remove('active');
        panel.querySelectorAll('.vl11-color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        penColor = dot.dataset.color;
      });
    });
    panel.querySelector('#vl11BtnEraser').addEventListener('click', (e) => {
      erasing = !erasing;
      e.currentTarget.classList.toggle('active', erasing);
    });
    panel.querySelector('#vl11BtnGrid').addEventListener('click', (e) => {
      const on = panel.querySelector('#vl11CanvasWrap').classList.toggle('grid-on');
      e.currentTarget.classList.toggle('active', on);
    });
    panel.querySelector('#vl11BtnUndo').addEventListener('click', () => {
      if (!undoStack.length) return;
      const prevUrl = undoStack.pop();
      const img = new Image();
      img.onload = () => {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
      img.src = prevUrl;
    });
    panel.querySelector('#vl11BtnClear').addEventListener('click', () => {
      pushUndo();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    // Đổi đơn vị 2 chiều
    const sel = panel.querySelector('#vl11ConvSelect');
    const inp = panel.querySelector('#vl11ConvInput');
    const out = panel.querySelector('#vl11ConvResult');
    function updateConv() {
      const pair = UNIT_PAIRS.find(p => p.id === sel.value) || UNIT_PAIRS[0];
      const raw = Number(String(inp.value || '').trim().replace(/,/g, '.'));
      if (Number.isNaN(raw)) {
        out.textContent = 'Vui lòng nhập số hợp lệ';
        return;
      }
      out.innerHTML = `${fmtConv(raw)} ${pair.a} = <strong>${fmtConv(raw * pair.factor)} ${pair.b}</strong><br/><span style="font-size:12px;color:#5b6e78;font-weight:600;">(Ngược lại: ${fmtConv(raw)} ${pair.b} = ${fmtConv(raw / pair.factor)} ${pair.a})</span>`;
    }
    sel.addEventListener('change', updateConv);
    inp.addEventListener('input', updateConv);
    updateConv();
  }

  // ==================== 5. FOCUS MODE & POMODORO 25/5 ====================
  const pomo = { active: false, mode: 'study', leftSec: 25 * 60, timerId: null };

  function playSoftChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ac.currentTime + 0.2);
      gain.gain.setValueAtTime(0.12, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.72);
    } catch { /* ignore */ }
  }

  function renderPomo() {
    const bar = document.getElementById('vl11FocusBar');
    if (!bar) return;
    const m = Math.floor(pomo.leftSec / 60);
    const s = pomo.leftSec % 60;
    bar.querySelector('#vl11PomoMode').textContent = pomo.mode === 'study' ? '🎯 Học sâu' : '☕ Nghỉ ngắn';
    bar.querySelector('#vl11PomoTime').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    bar.querySelector('#vl11PomoToggle').textContent = pomo.timerId ? '⏸ Tạm dừng' : '▶ Chạy';
  }

  function ensureFocusBar() {
    injectStyles();
    let bar = document.getElementById('vl11FocusBar');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'vl11FocusBar';
    bar.className = 'vl11-focus-bar hidden';
    bar.innerHTML = `
      <span id="vl11PomoMode">🎯 Học sâu</span>
      <span class="vl11-pomo-time" id="vl11PomoTime">25:00</span>
      <button type="button" class="vl11-fb-btn" id="vl11PomoToggle">▶ Chạy</button>
      <button type="button" class="vl11-fb-btn" id="vl11PomoSwitch">25↔5</button>
      <button type="button" class="vl11-fb-btn" id="vl11PomoReset">↺</button>
      <button type="button" class="vl11-fb-btn" id="vl11FocusExit">Thoát</button>
    `;
    document.body.appendChild(bar);

    bar.querySelector('#vl11PomoToggle').addEventListener('click', () => {
      if (pomo.timerId) {
        clearInterval(pomo.timerId);
        pomo.timerId = null;
      } else {
        pomo.timerId = setInterval(() => {
          pomo.leftSec--;
          if (pomo.leftSec <= 0) {
            clearInterval(pomo.timerId);
            pomo.timerId = null;
            playSoftChime();
            pomo.mode = pomo.mode === 'study' ? 'break' : 'study';
            pomo.leftSec = pomo.mode === 'study' ? 25 * 60 : 5 * 60;
          }
          renderPomo();
        }, 1000);
      }
      renderPomo();
    });
    bar.querySelector('#vl11PomoSwitch').addEventListener('click', () => {
      if (pomo.timerId) { clearInterval(pomo.timerId); pomo.timerId = null; }
      pomo.mode = pomo.mode === 'study' ? 'break' : 'study';
      pomo.leftSec = pomo.mode === 'study' ? 25 * 60 : 5 * 60;
      renderPomo();
    });
    bar.querySelector('#vl11PomoReset').addEventListener('click', () => {
      if (pomo.timerId) { clearInterval(pomo.timerId); pomo.timerId = null; }
      pomo.leftSec = pomo.mode === 'study' ? 25 * 60 : 5 * 60;
      renderPomo();
    });
    bar.querySelector('#vl11FocusExit').addEventListener('click', () => toggleFocusMode(false));
    return bar;
  }

  function toggleFocusMode(forceVal) {
    const bar = ensureFocusBar();
    const next = typeof forceVal === 'boolean' ? forceVal : !pomo.active;
    pomo.active = next;
    document.body.classList.toggle('focus-mode', next);
    bar.classList.toggle('hidden', !next);
    renderPomo();
    return next;
  }

  // ==================== 6. XUẤT PHIẾU BÁO ĐIỂM ẢNH PNG (1080x1350) ====================
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function downloadScoreCard(opts = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    // Nền trắng ngà #f6f4ef
    ctx.fillStyle = '#f6f4ef';
    ctx.fillRect(0, 0, 1080, 1350);

    // Header xanh cổ vịt #18566d
    ctx.fillStyle = '#18566d';
    ctx.fillRect(0, 0, 1080, 310);

    // Điểm nhấn be vàng
    ctx.fillStyle = '#c88a14';
    ctx.fillRect(0, 310, 1080, 14);

    ctx.fillStyle = '#e6f1f4';
    ctx.font = '700 28px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HỆ THỐNG ÔN TẬP VẬT LÍ 11 — HK1', 540, 100);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 46px "Montserrat", Arial, sans-serif';
    ctx.fillText('PHIẾU BÁO KẾT QUẢ', 540, 178);

    ctx.fillStyle = '#fbf6eb';
    ctx.font = '700 28px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(String(opts.modeTitle || 'ĐỀ THI THỬ CUỐI KÌ 1').slice(0, 48), 540, 245);

    // Card chính trắng
    roundRect(ctx, 74, 378, 932, 820, 34);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#e6e0d5';
    ctx.stroke();

    // Tên thí sinh
    ctx.fillStyle = '#5b6e78';
    ctx.font = '700 26px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('HỌC SINH / THÍ SINH', 540, 456);

    ctx.fillStyle = '#132a36';
    ctx.font = '900 42px "Montserrat", Arial, sans-serif';
    ctx.fillText(String(opts.playerName || 'Chiến Binh Vật Lí 11').slice(0, 32), 540, 514);

    // Hộp điểm lớn nền be ấm
    roundRect(ctx, 180, 558, 720, 240, 28);
    ctx.fillStyle = '#fbf6eb';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#eadfc9';
    ctx.stroke();

    ctx.fillStyle = '#18566d';
    ctx.font = '900 108px "Montserrat", Arial, sans-serif';
    ctx.fillText(String(opts.bigScore || '10/10'), 540, 686);

    ctx.fillStyle = '#8c601c';
    ctx.font = '800 28px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(String(opts.rankTitle || 'XUẤT SẮC').slice(0, 44), 540, 756);

    // Các ô thống kê thành phần
    const stats = Array.isArray(opts.stats) ? opts.stats.slice(0, 3) : [];
    const boxW = 264;
    const gap = 22;
    const startX = 540 - ((stats.length * boxW + Math.max(0, stats.length - 1) * gap) / 2);
    stats.forEach((st, idx) => {
      const bx = startX + idx * (boxW + gap);
      roundRect(ctx, bx, 848, boxW, 148, 22);
      ctx.fillStyle = '#f6f4ef';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#e6e0d5';
      ctx.stroke();

      ctx.fillStyle = '#18566d';
      ctx.font = '900 36px "Montserrat", Arial, sans-serif';
      ctx.fillText(String(st.value || '—').slice(0, 14), bx + boxW / 2, 916);

      ctx.fillStyle = '#5b6e78';
      ctx.font = '700 20px "Be Vietnam Pro", Arial, sans-serif';
      ctx.fillText(String(st.label || '').slice(0, 20), bx + boxW / 2, 962);
    });

    // Ngày giờ & ghi chú
    const nowStr = new Date().toLocaleString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    ctx.fillStyle = '#5b6e78';
    ctx.font = '600 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(`Thời gian ghi nhận: ${nowStr}`, 540, 1082);

    ctx.fillStyle = '#18566d';
    ctx.font = '800 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(String(opts.footerNote || 'PHYSILAB 11 • PHYSICHOOT 11 • Học Chắc — Luyện Sâu'), 540, 1140);

    // Chữ ký dưới cùng
    ctx.fillStyle = '#8c601c';
    ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('vatli11-hk1.lehoangkhanhlop.workers.dev', 540, 1272);

    const a = document.createElement('a');
    a.download = `phieu-diem-vatli11-${Date.now()}.png`;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  window.VL11Smart = {
    recordAttempt,
    getDueIds,
    getSm2Stats,
    getTopicHeatmap,
    getScaffoldedHints,
    mountScratchpadWidget,
    toggleFocusMode,
    downloadScoreCard
  };
})();
