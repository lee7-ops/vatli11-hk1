(() => {
  const KEYS = {
    theme: 'physilab11_theme_v1',
    mastered: 'physichoot11_mastered_topics_v1',
    wrong: 'physichoot11_wrong_bank_v1',
    bookmarks: 'physichoot11_bookmarks_v1',
    examHistory: 'physichoot11_exam_history_v1',
    genCache: 'physichoot11_gen_cache_v1'
  };

  // Ghép toàn bộ 130 câu hỏi (64 câu Siêu khó từ questions.js + 66 câu chuẩn thi từ practice-bank.js)
  const ALL_QUESTIONS = [...(window.QUESTIONS || []), ...(window.PRACTICE_EXTRA_QUESTIONS || [])];
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map(q => [q.id, q]));

  // Nạp các câu hỏi sinh tự động đã từng lưu/sai để hiển thị đầy đủ trong Hồ sơ & Kho câu sai
  function loadGenCache() {
    try {
      const obj = JSON.parse(localStorage.getItem(KEYS.genCache) || '{}');
      return obj && typeof obj === 'object' ? obj : {};
    } catch { return {}; }
  }
  function saveGenCache(cache) {
    try { localStorage.setItem(KEYS.genCache, JSON.stringify(cache)); } catch { /* ignore */ }
  }
  function persistGenQuestion(q) {
    if (!q || !String(q.id || '').startsWith('GEN_')) return;
    const cache = loadGenCache();
    cache[q.id] = q;
    const keys = Object.keys(cache);
    if (keys.length > 120) {
      const keep = new Set([...loadSet(KEYS.wrong), ...loadSet(KEYS.bookmarks)]);
      keys.forEach(k => { if (!keep.has(k) && Object.keys(cache).length > 100) delete cache[k]; });
    }
    saveGenCache(cache);
  }
  function pruneGenCache() {
    const keep = new Set([...loadSet(KEYS.wrong), ...loadSet(KEYS.bookmarks)]);
    const cache = loadGenCache();
    let changed = false;
    Object.keys(cache).forEach(k => {
      if (!keep.has(k)) { delete cache[k]; changed = true; }
    });
    if (changed) saveGenCache(cache);
  }
  Object.values(loadGenCache()).forEach(gq => {
    if (gq && gq.id && !QUESTION_MAP.has(gq.id)) QUESTION_MAP.set(gq.id, gq);
  });

  const $ = id => document.getElementById(id);

  function loadSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }
  function saveSet(key, setObj) {
    localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    if (window.VL11Auth) window.VL11Auth.syncState();
  }
  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  }
  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
    if (window.VL11Auth) window.VL11Auth.syncState();
  }

  function syncWrongBank(qId, isCorrect) {
    const s = loadSet(KEYS.wrong);
    if (isCorrect) {
      s.delete(qId);
      saveSet(KEYS.wrong, s);
      pruneGenCache();
    } else {
      s.add(qId);
      saveSet(KEYS.wrong, s);
      persistGenQuestion(QUESTION_MAP.get(qId));
    }
  }

  function toggleBookmark(qId) {
    const s = loadSet(KEYS.bookmarks);
    if (s.has(qId)) {
      s.delete(qId);
      saveSet(KEYS.bookmarks, s);
      pruneGenCache();
    } else {
      s.add(qId);
      saveSet(KEYS.bookmarks, s);
      persistGenQuestion(QUESTION_MAP.get(qId));
    }
    return s.has(qId);
  }

  function fmt(raw) {
    const escaped = String(raw ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === 'function' && el) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) { /* ignore */ }
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTopic(id) {
    return (window.TOPICS || []).find(t => t.id === id) || { id, name: id, icon: '📌', color: '#38bdf8' };
  }

  function diffBadgeClass(diff) {
    if (diff === 'Cực hạn') return 'badge-bad';
    if (diff === 'Siêu khó' || diff === 'Vận dụng') return 'badge-warn';
    return 'badge-good';
  }

  function parseNumeric(raw) {
    const clean = String(raw ?? '').trim().replace(/,/g, '.').replace(/\s+/g, '');
    if (!clean) return null;
    const n = Number(clean);
    return Number.isNaN(n) ? null : n;
  }

  // ==================== THEME & NAVIGATION ====================
  const appState = {
    activeLearnTopic: (window.TOPICS && window.TOPICS[0]?.id) || 'oscillation',
    activeLearnSub: 'theory',
    pracTopics: new Set((window.TOPICS || []).map(t => t.id)),
    pracLevel: 'all',
    pracType: 'all',
    pracCount: 15,
    pracMode: 'instant', // instant | batch
    pracSource: 'bank', // bank | infinite
    pracDeck: [],
    pracAnswers: {}, // qId -> idx | [bool...] | string
    pracSubmitted: false,
    pracGradedIds: new Set(),

    // Exam state
    smartExamLevel: 2,
    activeExam: null,
    examAnswers: {},
    examFlags: new Set(),
    examTimerId: null,
    examTimeLeft: 0,
    examStartTs: 0,
    examSubmitted: false,
    examReviewFilter: 'all'
  };

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEYS.theme, theme);
    $('btnThemeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    $(tabId).classList.add('active');
    if (tabId === 'tabVault') renderVaultTab();
    if (tabId === 'tabExams' && !appState.activeExam) renderExamLobby();
    if (tabId === 'tabLearn') {
      renderLearnTopicCards();
      renderLearnModule();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== TAB 1: HỌC & ÔN CHỦ ĐỀ ====================
  function renderLearnTopicCards() {
    const mastered = loadSet(KEYS.mastered);
    $('statTotalQuestions').textContent = ALL_QUESTIONS.length;
    $('statMasteredCount').textContent = `${mastered.size}/${window.TOPICS.length}`;

    const wrap = $('learnTopicCards');
    wrap.innerHTML = '';
    window.TOPICS.forEach(t => {
      const mod = (window.STUDY_MODULES || []).find(m => m.id === t.id);
      const qCount = ALL_QUESTIONS.filter(q => q.topic === t.id).length;
      const done = mastered.has(t.id);
      const btn = document.createElement('button');
      btn.className = `topic-card-btn${appState.activeLearnTopic === t.id ? ' active' : ''}`;
      btn.style.setProperty('--t-color', t.color);
      btn.innerHTML = `
        <div class="tc-top">
          <span class="tc-icon">${t.icon}</span>
          ${done ? '<span class="tc-done">✓ Xong</span>' : ''}
        </div>
        <div class="tc-name">${t.name}</div>
        <div class="tc-meta">${mod ? mod.patterns.length : 0} dạng bài • ${qCount} câu hỏi</div>
      `;
      btn.addEventListener('click', () => {
        appState.activeLearnTopic = t.id;
        renderLearnTopicCards();
        renderLearnModule();
      });
      wrap.appendChild(btn);
    });
  }

  function renderLearnModule() {
    const mod = (window.STUDY_MODULES || []).find(m => m.id === appState.activeLearnTopic);
    if (!mod) return;
    const mastered = loadSet(KEYS.mastered);
    const isDone = mastered.has(mod.id);

    $('modWeight').textContent = mod.weight;
    $('modTitle').textContent = `${getTopic(mod.id).icon} ${mod.title}`;
    $('modSubtitle').textContent = mod.subtitle;

    const btnDone = $('btnMarkMastered');
    btnDone.classList.toggle('active-done', isDone);
    btnDone.textContent = isDone ? '✓ Đã hoàn thành chủ đề' : '○ Đánh dấu đã hoàn thành';

    document.querySelectorAll('#learnSubtabs .subtab').forEach(b => {
      b.classList.toggle('active', b.dataset.sub === appState.activeLearnSub);
    });

    const body = $('learnSubtabBody');
    body.innerHTML = '';

    if (appState.activeLearnSub === 'theory') {
      mod.theory.forEach(sec => {
        const card = document.createElement('div');
        card.className = 'theory-card';
        let html = `<h3>${sec.heading}</h3>`;
        if (sec.bullets) {
          html += `<ul>${sec.bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>`;
        }
        if (sec.table) {
          html += `<div class="table-scroll"><table class="data-table"><thead><tr>${
            sec.table.headers.map(h => `<th>${fmt(h)}</th>`).join('')
          }</tr></thead><tbody>${
            sec.table.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')
          }</tbody></table></div>`;
        }
        card.innerHTML = html;
        body.appendChild(card);
      });

      const trapBox = document.createElement('div');
      trapBox.className = 'traps-box';
      trapBox.innerHTML = `
        <h3>⚠️ Các bẫy lý thuyết &amp; tính toán chết người cần nhớ</h3>
        <ul>${mod.traps.map(tr => `<li>${fmt(tr)}</li>`).join('')}</ul>
      `;
      body.appendChild(trapBox);
    } else if (appState.activeLearnSub === 'formulas') {
      const grid = document.createElement('div');
      grid.className = 'formula-grid';
      mod.formulas.forEach(f => {
        const card = document.createElement('div');
        card.className = 'formula-card';
        card.innerHTML = `
          <div class="fc-name">${fmt(f.name)}</div>
          <div class="fc-row"><span class="fc-tag">Công thức gốc</span><div>${fmt(f.origin)}</div></div>
          <div class="fc-row transform"><span class="fc-tag">Biến đổi thi cử</span><div>${fmt(f.transform)}</div></div>
          <div class="fc-note">⚠️ ${fmt(f.note)}</div>
        `;
        grid.appendChild(card);
      });
      body.appendChild(grid);
    } else if (appState.activeLearnSub === 'patterns') {
      mod.patterns.forEach((pat, idx) => {
        const card = document.createElement('div');
        card.className = 'pattern-card';
        const svgHTML = pat.example.svg && window.SVG_DIAGRAMS[pat.example.svg]
          ? `<div class="q-svg-wrap">${window.SVG_DIAGRAMS[pat.example.svg]}</div>` : '';
        card.innerHTML = `
          <div class="pat-head">
            <h3>${fmt(pat.name)}</h3>
            <span class="badge ${pat.level === 'Vận dụng cao' ? 'badge-bad' : 'badge-info'}">${pat.level}</span>
          </div>
          <ol class="pat-method">${pat.method.map(m => `<li>${fmt(m)}</li>`).join('')}</ol>
          <div class="example-box">
            <div class="ex-label">VÍ DỤ MẪU #${idx + 1}</div>
            <div class="ex-problem">${fmt(pat.example.problem)}</div>
            ${svgHTML}
            <button type="button" class="btn-outline btn-sm btn-toggle-sol">👁️ Hiện lời giải chi tiết</button>
            <div class="ex-solution hidden">
              <ol>${pat.example.steps.map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
              <div class="ex-final">Đáp số: ${fmt(pat.example.finalAnswer)}</div>
            </div>
          </div>
        `;
        const toggleBtn = card.querySelector('.btn-toggle-sol');
        const solDiv = card.querySelector('.ex-solution');
        toggleBtn.addEventListener('click', () => {
          const isHidden = solDiv.classList.toggle('hidden');
          toggleBtn.textContent = isHidden ? '👁️ Hiện lời giải chi tiết' : '🙈 Ẩn lời giải';
          if (!isHidden) renderMath(solDiv);
        });
        body.appendChild(card);
      });
    }

    renderMath($('learnModuleShell'));
  }

  // ==================== TAB 2: LUYỆN TẬP ====================
  function initPracticeSetup() {
    const grid = $('pracTopicGrid');
    grid.innerHTML = '';
    window.TOPICS.forEach(t => {
      const cnt = ALL_QUESTIONS.filter(q => q.topic === t.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${appState.pracTopics.has(t.id) ? ' active' : ''}`;
      btn.dataset.topic = t.id;
      btn.innerHTML = `${t.icon} <strong>${t.name}</strong> <span class="muted">(${cnt})</span>`;
      btn.addEventListener('click', () => {
        if (appState.pracTopics.has(t.id)) {
          if (appState.pracTopics.size === 1) return;
          appState.pracTopics.delete(t.id);
        } else {
          appState.pracTopics.add(t.id);
        }
        syncPracTopicChips();
        updatePracPreview();
      });
      grid.appendChild(btn);
    });

    bindChipGroup('pracLevelGroup', v => { appState.pracLevel = v; updatePracPreview(); });
    bindChipGroup('pracTypeGroup', v => { appState.pracType = v; updatePracPreview(); });
    bindChipGroup('pracCountGroup', v => { appState.pracCount = Number(v); updatePracPreview(); });
    bindChipGroup('pracModeGroup', v => { appState.pracMode = v; updatePracPreview(); });
    bindChipGroup('pracSourceGroup', v => { appState.pracSource = v; updatePracPreview(); });

    $('btnPracSelectAll').addEventListener('click', () => {
      appState.pracTopics = new Set(window.TOPICS.map(t => t.id));
      syncPracTopicChips();
      updatePracPreview();
    });
    $('btnPracClearAll').addEventListener('click', () => {
      appState.pracTopics = new Set([window.TOPICS[0].id]);
      syncPracTopicChips();
      updatePracPreview();
    });

    updatePracPreview();
  }

  function syncPracTopicChips() {
    document.querySelectorAll('#pracTopicGrid .chip').forEach(btn => {
      btn.classList.toggle('active', appState.pracTopics.has(btn.dataset.topic));
    });
  }

  function bindChipGroup(id, onChange) {
    const group = $(id);
    group.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        onChange(btn.dataset.val);
      });
    });
  }

  function getPracticePool() {
    return ALL_QUESTIONS.filter(q => {
      if (!appState.pracTopics.has(q.topic)) return false;
      if (appState.pracType !== 'all' && q.type !== appState.pracType) return false;
      if (appState.pracLevel === 'basic' && !['Nền tảng', 'Thông hiểu'].includes(q.difficulty)) return false;
      if (appState.pracLevel === 'apply' && q.difficulty !== 'Vận dụng') return false;
      if (appState.pracLevel === 'hard' && !['Siêu khó', 'Cực hạn'].includes(q.difficulty)) return false;
      return true;
    });
  }

  function updatePracPreview() {
    const pool = getPracticePool();
    const btn = $('btnStartPractice');
    if (appState.pracSource === 'infinite' && window.VL11Generator) {
      $('pracMatchPreview').textContent = `♾️ Vô hạn thông minh: Sinh mới & trộn ${appState.pracCount} câu mỗi lần luyện`;
      btn.disabled = false;
      return;
    }
    const chosen = Math.min(appState.pracCount, pool.length);
    if (pool.length === 0) {
      $('pracMatchPreview').textContent = 'Không có câu hỏi khớp bộ lọc này. Hãy nới rộng bộ lọc hoặc chuyển sang chế độ Vô hạn!';
      btn.disabled = true;
    } else {
      $('pracMatchPreview').textContent = `Sẵn sàng: ${chosen} / ${pool.length} câu khớp bộ lọc`;
      btn.disabled = false;
    }
  }

  function startPracticeSession(customList = null, labelOverride = null) {
    let deck = [];
    if (customList) {
      deck = shuffle(customList.slice());
    } else if (appState.pracSource === 'infinite' && window.VL11Generator) {
      const target = appState.pracCount;
      const genCount = Math.max(1, Math.round(target * 0.65));
      const genQs = window.VL11Generator.generateForPractice({
        topics: Array.from(appState.pracTopics),
        type: appState.pracType,
        level: appState.pracLevel,
        count: genCount
      });
      genQs.forEach(q => QUESTION_MAP.set(q.id, q));
      const bankPool = shuffle(getPracticePool());
      const bankPick = bankPool.slice(0, Math.max(0, target - genQs.length));
      deck = shuffle([...genQs, ...bankPick]);
      if (deck.length < target) {
        const extra = window.VL11Generator.generateForPractice({
          topics: Array.from(appState.pracTopics),
          type: appState.pracType,
          level: appState.pracLevel,
          count: target - deck.length
        });
        extra.forEach(q => QUESTION_MAP.set(q.id, q));
        deck = shuffle([...deck, ...extra]);
      }
      window.VL11Generator.markSeen(deck.map(q => q.id));
    } else {
      const pool = getPracticePool();
      if (!pool.length) return;
      deck = shuffle(pool).slice(0, Math.min(appState.pracCount, pool.length));
    }
    if (!deck.length) return;
    appState.pracDeck = deck;
    appState.pracAnswers = {};
    appState.pracSubmitted = false;
    appState.pracGradedIds = new Set();

    $('practiceSetupView').classList.add('hidden');
    $('practiceRunView').classList.remove('hidden');
    $('pracResultSummary').classList.add('hidden');
    $('pracModeBadge').textContent = labelOverride || (appState.pracSource === 'infinite' && !customList ? '♾️ Sinh số mới vô hạn' : (appState.pracMode === 'instant' ? 'Giải ngay từng câu' : 'Nộp bài chấm một lần'));
    $('btnPracSubmitAll').classList.remove('hidden');

    renderPracticeQuestions();
    updatePracProgress();
  }

  function updatePracProgress() {
    let answered = 0;
    appState.pracDeck.forEach(q => {
      if (isQuestionAnswered(q, appState.pracAnswers[q.id])) answered++;
    });
    $('pracProgressBadge').textContent = `${answered}/${appState.pracDeck.length} đã trả lời`;
  }

  function isQuestionAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === 'mcq') return typeof ans === 'number';
    if (q.type === 'tf4') return Array.isArray(ans) && ans.some(v => v !== null && v !== undefined);
    if (q.type === 'input') return String(ans).trim() !== '';
    return false;
  }

  function evaluateQuestion(q, ans) {
    if (q.type === 'mcq') {
      const ok = ans === q.correct;
      return { status: ok ? 'correct' : 'wrong', correctCount: ok ? 1 : 0, total: 1 };
    }
    if (q.type === 'input') {
      const parsed = parseNumeric(ans);
      const ok = parsed !== null && Math.abs(parsed - q.answer) <= 0.011;
      return { status: ok ? 'correct' : 'wrong', correctCount: ok ? 1 : 0, total: 1 };
    }
    // tf4
    const arr = Array.isArray(ans) ? ans : [null, null, null, null];
    let right = 0;
    q.statements.forEach((st, i) => { if (arr[i] === st.correct) right++; });
    return { status: right === 4 ? 'correct' : (right > 0 ? 'partial' : 'wrong'), correctCount: right, total: 4 };
  }

  function buildQuestionCard(q, displayIndex, ctx) {
    // ctx: { answersMap, onAnswerChange, showSolution, isExam, flagsSet, onFlagToggle, onInstantGrade }
    const card = document.createElement('div');
    card.className = 'q-card';
    card.id = `${ctx.prefix || 'q'}_${q.id}`;
    const topic = getTopic(q.topic);
    const bmSet = loadSet(KEYS.bookmarks);
    const isBm = bmSet.has(q.id);
    const isFlagged = ctx.flagsSet && ctx.flagsSet.has(q.id);

    const svgHTML = q.svg && window.SVG_DIAGRAMS[q.svg]
      ? `<div class="q-svg-wrap">${window.SVG_DIAGRAMS[q.svg]}</div>` : '';

    const typeName = q.type === 'mcq' ? 'Trắc nghiệm' : q.type === 'tf4' ? 'Đúng/Sai 4 ý' : 'Trả lời ngắn';
    const userAns = ctx.answersMap[q.id];
    const evalRes = ctx.showSolution ? evaluateQuestion(q, userAns) : null;
    if (evalRes) {
      card.classList.add(evalRes.status === 'correct' ? 'correct-state' : (evalRes.status === 'partial' ? 'partial-state' : 'wrong-state'));
    }

    card.innerHTML = `
      <div class="q-card-head">
        <div class="q-badges">
          <span class="q-num">Câu ${displayIndex}</span>
          <span class="badge">${topic.icon} ${topic.name}</span>
          <span class="badge ${diffBadgeClass(q.difficulty)}">${q.difficulty}</span>
          <span class="badge badge-info">${typeName}</span>
          ${q.isGenerated ? '<span class="badge badge-gen">✨ Sinh số mới</span>' : ''}
        </div>
        <div class="q-card-tools">
          ${q.hint && !ctx.isExam ? `<button type="button" class="tool-btn btn-hint-q">💡 Gợi ý</button>` : ''}
          ${ctx.isExam ? `<button type="button" class="tool-btn btn-flag-q${isFlagged ? ' flagged' : ''}">🚩 ${isFlagged ? 'Đã cắm cờ' : 'Đánh dấu'}</button>` : ''}
          <button type="button" class="tool-btn btn-bm-q${isBm ? ' active' : ''}">${isBm ? '★ Đã lưu' : '☆ Lưu câu'}</button>
        </div>
      </div>
      <div class="q-prompt">${fmt(q.question)}</div>
      ${svgHTML}
      <div class="q-hint-inline hidden"></div>
      <div class="q-answer-slot"></div>
      <div class="q-sol-slot"></div>
    `;

    // Hint 3 tầng (Scaffolded Hints)
    const hintBtn = card.querySelector('.btn-hint-q');
    if (hintBtn) {
      const hintBox = card.querySelector('.q-hint-inline');
      let openedTier = 0;
      const tiers = window.VL11Smart ? window.VL11Smart.getScaffoldedHints(q) : [{ tier: 1, title: 'Gợi ý', text: q.hint || '' }];
      const renderTiers = () => {
        const shown = tiers.slice(0, openedTier);
        const nextTier = tiers[openedTier];
        hintBox.innerHTML = shown.map(t => `
          <div class="hint-tier-box">
            <div class="hint-tier-title">💡 ${t.title}</div>
            <div>${fmt(t.text)}</div>
          </div>
        `).join('') + (nextTier ? `<button type="button" class="hint-next-btn" data-next-tier="${nextTier.tier}">Mở tiếp ${nextTier.title} ➜</button>` : '');
        const nb = hintBox.querySelector('[data-next-tier]');
        if (nb) {
          nb.addEventListener('click', () => {
            openedTier++;
            renderTiers();
          });
        }
        hintBox.classList.remove('hidden');
        renderMath(hintBox);
      };
      hintBtn.addEventListener('click', () => {
        if (openedTier === 0) {
          openedTier = 1;
          renderTiers();
        } else {
          hintBox.classList.toggle('hidden');
        }
      });
    }

    // Bookmark
    const bmBtn = card.querySelector('.btn-bm-q');
    bmBtn.addEventListener('click', () => {
      const saved = toggleBookmark(q.id);
      bmBtn.classList.toggle('active', saved);
      bmBtn.textContent = saved ? '★ Đã lưu' : '☆ Lưu câu';
    });

    // Flag (Exam mode)
    const flagBtn = card.querySelector('.btn-flag-q');
    if (flagBtn && ctx.onFlagToggle) {
      flagBtn.addEventListener('click', () => {
        const flagged = ctx.onFlagToggle(q.id);
        flagBtn.classList.toggle('flagged', flagged);
        flagBtn.textContent = flagged ? '🚩 Đã cắm cờ' : '🚩 Đánh dấu';
      });
    }

    // Answer slot
    const slot = card.querySelector('.q-answer-slot');
    if (q.type === 'mcq') {
      const grid = document.createElement('div');
      grid.className = 'study-mcq-grid';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'study-opt';
        if (userAns === i) btn.classList.add('selected');
        if (ctx.showSolution) {
          btn.disabled = true;
          if (i === q.correct) btn.classList.add('is-correct');
          else if (userAns === i && i !== q.correct) btn.classList.add('is-wrong');
        }
        btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${fmt(optText)}</span>`;
        btn.addEventListener('click', () => {
          if (ctx.showSolution) return;
          ctx.answersMap[q.id] = i;
          grid.querySelectorAll('.study-opt').forEach((b, j) => b.classList.toggle('selected', j === i));
          ctx.onAnswerChange(q);
          if (ctx.onInstantGrade) ctx.onInstantGrade(q, card);
        });
        grid.appendChild(btn);
      });
      slot.appendChild(grid);
    } else if (q.type === 'tf4') {
      if (!Array.isArray(ctx.answersMap[q.id])) ctx.answersMap[q.id] = [null, null, null, null];
      const arr = ctx.answersMap[q.id];
      const list = document.createElement('div');
      list.className = 'study-tf-list';
      q.statements.forEach((st, idx) => {
        const row = document.createElement('div');
        row.className = 'study-tf-row';
        if (ctx.showSolution) {
          row.classList.add(arr[idx] === st.correct ? 'row-ok' : 'row-bad');
        }
        row.innerHTML = `
          <div class="tf-text">${fmt(st.text)}</div>
          <div class="tf-actions">
            <button type="button" class="tf-pill${arr[idx] === true ? ' sel-true' : ''}" data-val="true" ${ctx.showSolution ? 'disabled' : ''}>ĐÚNG</button>
            <button type="button" class="tf-pill${arr[idx] === false ? ' sel-false' : ''}" data-val="false" ${ctx.showSolution ? 'disabled' : ''}>SAI</button>
          </div>
        `;
        row.querySelectorAll('.tf-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            if (ctx.showSolution) return;
            const val = pill.dataset.val === 'true';
            arr[idx] = val;
            row.querySelectorAll('.tf-pill').forEach(p => p.classList.remove('sel-true', 'sel-false'));
            pill.classList.add(val ? 'sel-true' : 'sel-false');
            ctx.onAnswerChange(q);
          });
        });
        list.appendChild(row);
      });
      slot.appendChild(list);

      if (!ctx.isExam && ctx.onInstantGrade && !ctx.showSolution) {
        const checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'btn-primary btn-sm';
        checkBtn.style.marginTop = '10px';
        checkBtn.textContent = 'Kiểm tra câu Đúng/Sai này';
        checkBtn.addEventListener('click', () => ctx.onInstantGrade(q, card));
        slot.appendChild(checkBtn);
      }
    } else if (q.type === 'input') {
      const row = document.createElement('div');
      row.className = 'study-input-row';
      row.innerHTML = `
        <input type="text" class="study-num-input" inputmode="decimal" placeholder="Nhập đáp số..." value="${userAns !== undefined ? String(userAns).replace(/"/g, '&quot;') : ''}" ${ctx.showSolution ? 'disabled' : ''} />
        <span class="input-unit">${q.unit || ''}</span>
        ${!ctx.isExam && ctx.onInstantGrade && !ctx.showSolution ? '<button type="button" class="btn-primary btn-sm btn-check-input">Kiểm tra</button>' : ''}
      `;
      const inp = row.querySelector('.study-num-input');
      inp.addEventListener('input', () => {
        ctx.answersMap[q.id] = inp.value;
        ctx.onAnswerChange(q);
      });
      const checkBtn = row.querySelector('.btn-check-input');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => ctx.onInstantGrade(q, card));
      }
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && checkBtn) {
          e.preventDefault();
          ctx.onInstantGrade(q, card);
        }
      });
      slot.appendChild(row);
    }

    // Solution slot
    if (ctx.showSolution) {
      const solSlot = card.querySelector('.q-sol-slot');
      let ansSummary = '';
      if (q.type === 'mcq') ansSummary = `Đáp án đúng: <strong>${['A', 'B', 'C', 'D'][q.correct]} — ${fmt(q.options[q.correct])}</strong>`;
      else if (q.type === 'input') ansSummary = `Đáp số chuẩn: <strong>${String(q.answer).replace('.', ',')} ${q.unit || ''}</strong>`;
      else ansSummary = `Đáp án chuẩn: ${q.statements.map((s, i) => `<strong>${String.fromCharCode(97 + i)}) ${s.correct ? 'ĐÚNG' : 'SAI'}</strong>`).join(' • ')} (${evalRes.correctCount}/4 ý đúng)`;

      const icon = evalRes.status === 'correct' ? '✅' : (evalRes.status === 'partial' ? '⚡' : '❌');
      solSlot.innerHTML = `
        <div class="q-solution">
          <div class="sol-head">${icon} ${ansSummary}</div>
          <ol>${(q.steps || []).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
          ${q.trap ? `<div class="sol-trap">⚠️ Bẫy cần tránh: ${fmt(q.trap)}</div>` : ''}
        </div>
      `;
    }

    return card;
  }

  function renderPracticeQuestions() {
    const container = $('pracQuestionsContainer');
    container.innerHTML = '';
    appState.pracDeck.forEach((q, idx) => {
      const showSol = appState.pracSubmitted || appState.pracGradedIds.has(q.id);
      const card = buildQuestionCard(q, idx + 1, {
        prefix: 'prac',
        answersMap: appState.pracAnswers,
        showSolution: showSol,
        isExam: false,
        onAnswerChange: () => updatePracProgress(),
        onInstantGrade: appState.pracMode === 'instant' ? (question) => {
          const res = evaluateQuestion(question, appState.pracAnswers[question.id]);
          syncWrongBank(question.id, res.status === 'correct');
          if (window.VL11Smart) window.VL11Smart.recordAttempt(question, res.status === 'correct');
          renderSm2QuickBanner();
          appState.pracGradedIds.add(question.id);
          renderPracticeQuestions();
          const target = $(`prac_${question.id}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } : null
      });
      container.appendChild(card);
    });
    renderMath(container);
  }

  function submitPracticeAll() {
    appState.pracSubmitted = true;
    let correctFull = 0;
    const wrongQs = [];
    const byTopic = {};
    appState.pracDeck.forEach(q => {
      const res = evaluateQuestion(q, appState.pracAnswers[q.id]);
      const ok = res.status === 'correct';
      if (ok) correctFull++;
      else wrongQs.push(q);
      syncWrongBank(q.id, ok);
      if (window.VL11Smart) window.VL11Smart.recordAttempt(q, ok);
      if (!byTopic[q.topic]) byTopic[q.topic] = { ok: 0, total: 0 };
      byTopic[q.topic].total++;
      if (ok) byTopic[q.topic].ok++;
    });

    const pct = Math.round((correctFull / appState.pracDeck.length) * 100);
    const sum = $('pracResultSummary');
    sum.classList.remove('hidden');
    sum.innerHTML = `
      <div class="score-hero">
        <div>
          <div class="eyebrow">KẾT QUẢ BÀI LUYỆN TẬP</div>
          <h3>Đúng hoàn toàn ${correctFull}/${appState.pracDeck.length} câu (${pct}%)</h3>
        </div>
        <div class="score-big">${pct}%</div>
      </div>
      <div class="score-parts">
        ${Object.entries(byTopic).map(([tid, st]) => `
          <div class="sp-box">
            <strong>${st.ok}/${st.total}</strong>
            <span>${getTopic(tid).icon} ${getTopic(tid).name}</span>
          </div>
        `).join('')}
      </div>
      ${wrongQs.length ? `<div style="margin-top:14px;"><button class="btn-primary btn-sm" id="btnPracRetryWrong">🔥 Luyện lại ${wrongQs.length} câu sai</button></div>` : '<p style="margin-top:12px;color:var(--good);font-weight:800;">🎉 Hoàn hảo! Không dính bẫy câu nào!</p>'}
    `;
    const retryBtn = $('btnPracRetryWrong');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => startPracticeSession(wrongQs, `Ôn lại ${wrongQs.length} câu sai`));
    }
    $('btnPracSubmitAll').classList.add('hidden');
    renderPracticeQuestions();
    renderMath(sum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== TAB 3: ĐỀ THI THỬ 4 CẤP & SINH ĐỀ VÔ HẠN ====================
  function renderExamLobby() {
    const history = loadJSON(KEYS.examHistory, []);
    const seenEl = $('smartSeenStats');
    if (seenEl && window.VL11Generator) {
      seenEl.textContent = `Đã trải nghiệm: ${window.VL11Generator.getSeenCount()} câu`;
    }
    const grid = $('examCardsGrid');
    grid.innerHTML = '';
    (window.MOCK_EXAMS || []).forEach(ex => {
      const attempts = history.filter(h => h.examId === ex.id);
      const best = attempts.length ? Math.max(...attempts.map(a => a.totalScore)) : null;
      const card = document.createElement('div');
      card.className = 'exam-card';
      card.style.setProperty('--e-color', ex.color);
      card.innerHTML = `
        <div><span class="badge">${ex.badge}</span></div>
        <h3>${ex.title}</h3>
        <p class="muted small">${ex.subtitle}</p>
        <ul class="exam-meta-list">
          <li>⏱️ Thời gian: <strong>${ex.timeMinutes} phút</strong></li>
          <li>🎯 ${ex.targetScore}</li>
          <li>📋 12 MCQ (3đ) + 4 Đ/S (4đ) + 6 TLN (3đ)</li>
        </ul>
        <div class="exam-best">${best !== null ? `🏆 Điểm cao nhất: <strong>${best.toFixed(2).replace('.', ',')}/10</strong> (${attempts.length} lần làm)` : 'Chưa làm đề chuẩn này lần nào'}</div>
        <div class="exam-card-actions">
          <button class="btn-primary full-w" data-start-exam="${ex.id}">🚀 Làm đề chuẩn</button>
          <button class="btn-outline full-w" data-gen-level="${ex.level}">🎲 Sinh đề mới khác số</button>
        </div>
      `;
      card.querySelector('[data-start-exam]').addEventListener('click', () => startExam(ex.id));
      card.querySelector('[data-gen-level]').addEventListener('click', () => startDynamicExam(ex.level));
      grid.appendChild(card);
    });
  }

  function startExamObject(ex, extraQuestions = []) {
    if (!ex) return;
    extraQuestions.forEach(q => {
      if (q && q.id) QUESTION_MAP.set(q.id, q);
    });
    if (window.VL11Generator) {
      window.VL11Generator.markSeen([...(ex.part1 || []), ...(ex.part2 || []), ...(ex.part3 || [])]);
    }
    stopExamTimer();
    appState.activeExam = ex;
    appState.examAnswers = {};
    appState.examFlags = new Set();
    appState.examSubmitted = false;
    appState.examReviewFilter = 'all';
    appState.examTimeLeft = ex.timeMinutes * 60;
    appState.examStartTs = Date.now();

    $('examLobbyView').classList.add('hidden');
    $('examRoomView').classList.remove('hidden');
    $('examResultCard').classList.add('hidden');
    $('activeExamBadge').textContent = ex.badge;
    $('activeExamTitle').textContent = ex.title;
    $('btnExamSubmit').classList.remove('hidden');
    $('btnSheetSubmit').classList.remove('hidden');
    $('btnSheetBackLobby').classList.add('hidden');

    const sheetBox = $('sheetTimerBox');
    if (sheetBox) sheetBox.classList.remove('submitted', 'danger');
    const sheetLbl = $('sheetTimerLabel');
    if (sheetLbl) sheetLbl.textContent = '⏱️ THỜI GIAN CÒN LẠI';
    const dock = $('mobileExamDock');
    if (dock) dock.classList.remove('hidden');

    renderExamPaper();
    renderExamSheet();
    startExamTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startExam(examId) {
    const ex = (window.MOCK_EXAMS || []).find(e => e.id === examId);
    if (!ex) return;
    startExamObject(ex);
  }

  function startDynamicExam(level) {
    if (!window.VL11Generator) return;
    const chk = $('chkSmartWeakFocus');
    const smartFocus = chk ? chk.checked : true;
    const { examObj, generatedQuestions } = window.VL11Generator.buildSmartExam(level, ALL_QUESTIONS, { smartFocus });
    startExamObject(examObj, generatedQuestions);
  }

  function startExamTimer() {
    updateTimerDisplay();
    appState.examTimerId = setInterval(() => {
      appState.examTimeLeft--;
      if (appState.examTimeLeft <= 0) {
        appState.examTimeLeft = 0;
        updateTimerDisplay();
        stopExamTimer();
        submitExam(true);
        return;
      }
      updateTimerDisplay();
    }, 1000);
  }

  function stopExamTimer() {
    if (appState.examTimerId) {
      clearInterval(appState.examTimerId);
      appState.examTimerId = null;
    }
  }

  function updateTimerDisplay() {
    const m = Math.floor(appState.examTimeLeft / 60);
    const s = appState.examTimeLeft % 60;
    const text = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    const isDanger = appState.examTimeLeft <= 300;
    $('examTimerDisplay').textContent = text;
    $('examTimerBox').classList.toggle('danger', isDanger);
    const sheetDisp = $('sheetTimerDisplay');
    if (sheetDisp) sheetDisp.textContent = text;
    const sheetBox = $('sheetTimerBox');
    if (sheetBox && !appState.examSubmitted) sheetBox.classList.toggle('danger', isDanger);
    const dockDisp = $('dockTimerDisplay');
    if (dockDisp) dockDisp.textContent = text;
    const dockBox = $('dockTimerBox');
    if (dockBox) dockBox.classList.toggle('danger', isDanger);
  }

  function renderExamPaper() {
    const ex = appState.activeExam;
    const paper = $('examPaper');
    paper.innerHTML = '';

    const parts = [
      { key: 'part1', title: 'PHẦN I. Trắc nghiệm nhiều lựa chọn (3,00 điểm)', desc: '12 câu • Mỗi câu đúng được 0,25 điểm.', ids: ex.part1, startNum: 1 },
      { key: 'part2', title: 'PHẦN II. Trắc nghiệm Đúng / Sai (4,00 điểm)', desc: '4 câu × 4 ý • Chấm chuẩn: 1 ý đúng = 0,10đ | 2 ý = 0,25đ | 3 ý = 0,50đ | 4 ý = 1,00đ.', ids: ex.part2, startNum: 13 },
      { key: 'part3', title: 'PHẦN III. Trả lời ngắn — Điền số (3,00 điểm)', desc: '6 câu • Mỗi câu đúng được 0,50 điểm (chấp nhận cả dấu phẩy và dấu chấm).', ids: ex.part3, startNum: 17 }
    ];

    parts.forEach(part => {
      const hdr = document.createElement('div');
      hdr.className = 'exam-part-header';
      hdr.innerHTML = `<h3>${part.title}</h3><p>${part.desc}</p>`;
      paper.appendChild(hdr);

      part.ids.forEach((id, i) => {
        const q = QUESTION_MAP.get(id);
        if (!q) return;
        if (appState.examSubmitted && appState.examReviewFilter === 'wrong') {
          const ev = evaluateQuestion(q, appState.examAnswers[q.id]);
          if (ev.status === 'correct') return;
        }
        const card = buildQuestionCard(q, part.startNum + i, {
          prefix: 'exam',
          answersMap: appState.examAnswers,
          showSolution: appState.examSubmitted,
          isExam: true,
          flagsSet: appState.examFlags,
          onAnswerChange: () => renderExamSheet(),
          onFlagToggle: (qId) => {
            if (appState.examFlags.has(qId)) appState.examFlags.delete(qId);
            else appState.examFlags.add(qId);
            renderExamSheet();
            return appState.examFlags.has(qId);
          }
        });
        paper.appendChild(card);
      });
    });

    renderMath(paper);
  }

  function renderExamSheet() {
    const ex = appState.activeExam;
    if (!ex) return;
    const renderGroup = (elId, ids, startNum) => {
      const wrap = $(elId);
      wrap.innerHTML = '';
      ids.forEach((id, idx) => {
        const q = QUESTION_MAP.get(id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sheet-btn';
        btn.textContent = startNum + idx;
        if (appState.examSubmitted && q) {
          const ev = evaluateQuestion(q, appState.examAnswers[id]);
          btn.classList.add(ev.status === 'correct' ? 'rev-ok' : (ev.status === 'partial' ? 'rev-part' : 'rev-bad'));
        } else if (appState.examFlags.has(id)) {
          btn.classList.add('flagged');
        } else if (q && isQuestionAnswered(q, appState.examAnswers[id])) {
          btn.classList.add('answered');
        }
        btn.addEventListener('click', () => {
          const target = $(`exam_${id}`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        wrap.appendChild(btn);
      });
    };

    renderGroup('sheetPart1', ex.part1, 1);
    renderGroup('sheetPart2', ex.part2, 13);
    renderGroup('sheetPart3', ex.part3, 17);
  }

  function tf4Points(rightCnt) {
    if (rightCnt === 4) return 1.0;
    if (rightCnt === 3) return 0.5;
    if (rightCnt === 2) return 0.25;
    if (rightCnt === 1) return 0.1;
    return 0;
  }

  function submitExam(auto = false) {
    if (appState.examSubmitted) return;
    stopExamTimer();
    appState.examSubmitted = true;

    const ex = appState.activeExam;
    let p1 = 0, p1Cnt = 0;
    ex.part1.forEach(id => {
      const q = QUESTION_MAP.get(id);
      const ok = evaluateQuestion(q, appState.examAnswers[id]).status === 'correct';
      if (ok) { p1 += 0.25; p1Cnt++; }
      syncWrongBank(id, ok);
      if (window.VL11Smart && q) window.VL11Smart.recordAttempt(q, ok);
    });

    let p2 = 0, p2Full = 0;
    ex.part2.forEach(id => {
      const q = QUESTION_MAP.get(id);
      const ev = evaluateQuestion(q, appState.examAnswers[id]);
      p2 += tf4Points(ev.correctCount);
      if (ev.status === 'correct') p2Full++;
      syncWrongBank(id, ev.status === 'correct');
      if (window.VL11Smart && q) window.VL11Smart.recordAttempt(q, ev.status === 'correct');
    });

    let p3 = 0, p3Cnt = 0;
    ex.part3.forEach(id => {
      const q = QUESTION_MAP.get(id);
      const ok = evaluateQuestion(q, appState.examAnswers[id]).status === 'correct';
      if (ok) { p3 += 0.5; p3Cnt++; }
      syncWrongBank(id, ok);
      if (window.VL11Smart && q) window.VL11Smart.recordAttempt(q, ok);
    });

    const totalScore = Math.round((p1 + p2 + p3) * 100) / 100;
    const elapsedSec = Math.max(1, Math.round((Date.now() - appState.examStartTs) / 1000));
    const mm = Math.floor(elapsedSec / 60), ss = elapsedSec % 60;

    // Lưu lịch sử
    const hist = loadJSON(KEYS.examHistory, []);
    hist.unshift({
      examId: ex.id,
      title: ex.title,
      badge: ex.badge,
      totalScore,
      p1, p2, p3,
      timeStr: `${mm}p${String(ss).padStart(2, '0')}s`,
      date: new Date().toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    });
    saveJSON(KEYS.examHistory, hist.slice(0, 30));
    if (window.VL11Auth) {
      window.VL11Auth.saveScore('exam', ex.title, totalScore, Math.round(totalScore * 10));
    }

    let rank = 'Cần ôn chắc nền tảng!';
    if (totalScore >= 9.5) rank = 'XUẤT SẮC — ĐẲNG CẤP THỦ KHOA!';
    else if (totalScore >= 8.5) rank = 'GIỎI — VỮNG VÀNG BƯỚC VÀO PHÒNG THI!';
    else if (totalScore >= 7.0) rank = 'KHÁ — ÔN THÊM PHẦN BẪY & VẬN DỤNG CAO!';

    const card = $('examResultCard');
    card.classList.remove('hidden');
    card.innerHTML = `
      <div class="score-hero">
        <div>
          <div class="eyebrow">${auto ? '⏰ HẾT GIỜ — TỰ ĐỘNG NỘP BÀI' : '🏁 ĐÃ HOÀN THÀNH ĐỀ THI THỬ'}</div>
          <h2>${rank}</h2>
          <p class="muted small">Thời gian làm bài: ${mm} phút ${ss} giây • Cuộn xuống xem chi tiết lời giải từng câu!</p>
        </div>
        <div class="score-big">${totalScore.toFixed(2).replace('.', ',')}/10</div>
      </div>
      <div class="score-parts">
        <div class="sp-box"><strong>${p1.toFixed(2).replace('.', ',')}/3,00</strong><span>Phần I (${p1Cnt}/12 câu)</span></div>
        <div class="sp-box"><strong>${p2.toFixed(2).replace('.', ',')}/4,00</strong><span>Phần II (${p2Full}/4 câu trọn)</span></div>
        <div class="sp-box"><strong>${p3.toFixed(2).replace('.', ',')}/3,00</strong><span>Phần III (${p3Cnt}/6 câu)</span></div>
      </div>
      <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-outline btn-sm" id="btnRevAll">Xem tất cả 22 câu</button>
        <button class="btn-danger-outline btn-sm" id="btnRevWrong">Chỉ xem câu sai / chưa trọn</button>
        <button class="btn-outline btn-sm" id="btnRetakeExam">🔄 Làm lại đề này</button>
        <button class="btn-primary btn-sm" id="btnGenNextExam">🎲 Sinh đề mới khác số (cùng cấp)</button>
        <button class="btn-outline btn-sm" id="btnDownloadExamPng">📸 Tải Phiếu Báo Điểm (PNG)</button>
      </div>
    `;

    $('btnRevAll').addEventListener('click', () => { appState.examReviewFilter = 'all'; renderExamPaper(); });
    $('btnRevWrong').addEventListener('click', () => { appState.examReviewFilter = 'wrong'; renderExamPaper(); });
    $('btnRetakeExam').addEventListener('click', () => startExamObject(ex));
    $('btnGenNextExam').addEventListener('click', () => startDynamicExam(ex.level || 2));
    $('btnDownloadExamPng').addEventListener('click', () => {
      if (!window.VL11Smart) return;
      const user = window.VL11_USER || {};
      window.VL11Smart.downloadScoreCard({
        modeTitle: ex.title,
        playerName: user.display_name || user.username || 'Học sinh Vật Lí 11',
        bigScore: `${totalScore.toFixed(2).replace('.', ',')}/10`,
        rankTitle: rank,
        stats: [
          { label: `Phần I (${p1Cnt}/12)`, value: `${p1.toFixed(2).replace('.', ',')}/3đ` },
          { label: `Phần II (${p2Full}/4 trọn)`, value: `${p2.toFixed(2).replace('.', ',')}/4đ` },
          { label: `Phần III (${p3Cnt}/6)`, value: `${p3.toFixed(2).replace('.', ',')}/3đ` }
        ],
        footerNote: `Thời gian làm bài: ${mm} phút ${ss} giây • PHYSILAB 11`
      });
    });

    $('btnExamSubmit').classList.add('hidden');
    $('btnSheetSubmit').classList.add('hidden');
    $('btnSheetBackLobby').classList.remove('hidden');
    const sheetBox = $('sheetTimerBox');
    if (sheetBox) {
      sheetBox.classList.remove('danger');
      sheetBox.classList.add('submitted');
    }
    const sheetLbl = $('sheetTimerLabel');
    if (sheetLbl) sheetLbl.textContent = '✅ ĐÃ NỘP BÀI';
    const dock = $('mobileExamDock');
    if (dock) dock.classList.add('hidden');

    renderExamPaper();
    renderExamSheet();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function exitExamRoom() {
    stopExamTimer();
    appState.activeExam = null;
    const dock = $('mobileExamDock');
    if (dock) dock.classList.add('hidden');
    $('examRoomView').classList.add('hidden');
    $('examLobbyView').classList.remove('hidden');
    renderExamLobby();
  }

  function renderSm2QuickBanner() {
    const banner = $('sm2QuickBanner');
    if (!banner || !window.VL11Smart) return;
    const dueIds = window.VL11Smart.getDueIds(QUESTION_MAP);
    if (dueIds.length > 0) {
      $('sm2QuickDueNum').textContent = dueIds.length;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  function startSm2ReviewSession() {
    if (!window.VL11Smart) return;
    const dueQs = window.VL11Smart.getDueIds(QUESTION_MAP).map(id => QUESTION_MAP.get(id)).filter(Boolean);
    if (!dueQs.length) return;
    switchTab('tabPractice');
    startPracticeSession(dueQs, `🧠 Ôn tập SM-2 (${dueQs.length} câu đến hạn)`);
  }

  // ==================== TAB 4: HỒ SƠ & KHO CÂU SAI / ĐÃ LƯU ====================
  function renderVaultTab() {
    // Heatmap & SM-2
    if (window.VL11Smart) {
      const hmGrid = $('vaultHeatmapGrid');
      if (hmGrid) {
        const rows = window.VL11Smart.getTopicHeatmap(window.TOPICS);
        hmGrid.innerHTML = rows.map(r => `
          <div class="hm-tile hm-${r.level}">
            <div class="hm-tile-top">
              <span>${r.icon} ${r.name}</span>
              <span class="hm-tile-pct">${r.pct !== null ? `${r.pct}%` : '—'}</span>
            </div>
            <div class="hm-tile-meta">${r.label} • ${r.attempts > 0 ? `${r.correct}/${r.attempts} lần đúng` : 'Hãy làm thử vài câu'}</div>
          </div>
        `).join('');
      }
      const st = window.VL11Smart.getSm2Stats(QUESTION_MAP);
      $('vaultSm2DueCount').textContent = st.due;
      $('vaultSm2Summary').innerHTML = st.total > 0
        ? `Đang theo dõi <strong>${st.total}</strong> câu • Cần ôn hôm nay: <strong>${st.due}</strong> • Đang nhớ ổn: <strong>${st.soon}</strong> • Nhớ sâu (≥7 ngày): <strong>${st.mastered}</strong>.`
        : 'Chưa có thẻ SM-2 nào. Hãy làm bài luyện tập, thi thử hoặc Kahoot để hệ thống bắt đầu lập lịch ôn!';
      $('btnStartSm2Review').disabled = st.due === 0;
    }

    const mastered = loadSet(KEYS.mastered);
    const progWrap = $('vaultTopicProgress');
    progWrap.innerHTML = '';
    window.TOPICS.forEach(t => {
      const ok = mastered.has(t.id);
      const row = document.createElement('div');
      row.className = 'vp-row';
      row.innerHTML = `
        <span>${t.icon} <strong>${t.name}</strong></span>
        <span class="badge ${ok ? 'badge-good' : ''}">${ok ? '✓ Đã xong' : 'Đang học'}</span>
      `;
      progWrap.appendChild(row);
    });

    // History
    const hist = loadJSON(KEYS.examHistory, []);
    const histWrap = $('vaultExamHistory');
    if (!hist.length) {
      histWrap.innerHTML = '<p class="muted small">Chưa có bài thi thử nào. Hãy vào tab "Đề Thi Thử 4 Cấp" để thử sức!</p>';
    } else {
      histWrap.innerHTML = '';
      hist.forEach(h => {
        const row = document.createElement('div');
        row.className = 'hist-row';
        row.innerHTML = `
          <div>
            <div style="font-weight:800;font-size:14px;">${h.badge} — ${h.title}</div>
            <div class="muted small">${h.date} • ${h.timeStr} • PI: ${h.p1.toFixed(2)} | PII: ${h.p2.toFixed(2)} | PIII: ${h.p3.toFixed(2)}</div>
          </div>
          <div class="hist-score">${h.totalScore.toFixed(2).replace('.', ',')}</div>
        `;
        histWrap.appendChild(row);
      });
    }

    // Class Leaderboard from D1
    const classLbWrap = $('vaultClassLeaderboard');
    const lbData = window.VL11_LEADERBOARD || [];
    if (!lbData.length) {
      classLbWrap.innerHTML = '<p class="muted small">Chưa có điểm nào trên Bảng vàng chung.</p>';
    } else {
      classLbWrap.innerHTML = '';
      lbData.slice(0, 15).forEach((entry, i) => {
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
        const row = document.createElement('div');
        row.className = 'hist-row';
        row.innerHTML = `
          <div>
            <div style="font-weight:800;font-size:14px;">${medal} ${fmt(entry.display_name || entry.username)}</div>
            <div class="muted small">${entry.mode === 'exam' ? '📝 Thi thử' : '⚡ Kahoot'} • ${fmt(entry.label)} • ${entry.accuracy}%</div>
          </div>
          <div class="hist-score">${entry.mode === 'exam' ? `${Number(entry.score).toFixed(2).replace('.', ',')}/10` : Number(entry.score).toLocaleString('vi-VN')}</div>
        `;
        classLbWrap.appendChild(row);
      });
    }

    // Wrong bank
    const wrongIds = Array.from(loadSet(KEYS.wrong)).filter(id => QUESTION_MAP.has(id));
    $('vaultWrongCount').textContent = wrongIds.length;
    $('btnRetryWrongBank').disabled = wrongIds.length === 0;
    renderVaultQuestionList('vaultWrongList', wrongIds, id => {
      const s = loadSet(KEYS.wrong); s.delete(id); saveSet(KEYS.wrong, s); renderVaultTab();
    }, 'Gỡ khỏi kho sai');

    // Bookmarks
    const bmIds = Array.from(loadSet(KEYS.bookmarks)).filter(id => QUESTION_MAP.has(id));
    $('vaultBookmarkCount').textContent = bmIds.length;
    $('btnPracticeBookmarks').disabled = bmIds.length === 0;
    renderVaultQuestionList('vaultBookmarkList', bmIds, id => {
      const s = loadSet(KEYS.bookmarks); s.delete(id); saveSet(KEYS.bookmarks, s); renderVaultTab();
    }, 'Bỏ lưu');
  }

  function renderVaultQuestionList(containerId, ids, onRemove, removeLabel) {
    const wrap = $(containerId);
    if (!ids.length) {
      wrap.innerHTML = '<p class="muted small">Danh sách đang trống.</p>';
      return;
    }
    wrap.innerHTML = '';
    ids.forEach(id => {
      const q = QUESTION_MAP.get(id);
      if (!q) return;
      const item = document.createElement('div');
      item.className = 'vault-q-item';
      item.innerHTML = `
        <div class="vq-top">
          <div class="q-badges">
            <span class="badge">${getTopic(q.topic).icon} ${getTopic(q.topic).name}</span>
            <span class="badge ${diffBadgeClass(q.difficulty)}">${q.difficulty}</span>
            <span class="badge badge-info">${q.id}</span>
          </div>
          <div class="btn-row">
            <button type="button" class="link-btn btn-v-sol">Xem lời giải</button>
            <button type="button" class="link-btn danger btn-v-del">${removeLabel}</button>
          </div>
        </div>
        <div class="vq-text">${fmt(q.question)}</div>
        <div class="vq-sol hidden">
          <ol style="padding-left:18px;margin-bottom:6px;">${(q.steps || []).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
          ${q.trap ? `<div class="sol-trap">⚠️ ${fmt(q.trap)}</div>` : ''}
        </div>
      `;
      item.querySelector('.btn-v-sol').addEventListener('click', () => {
        const s = item.querySelector('.vq-sol');
        const h = s.classList.toggle('hidden');
        if (!h) renderMath(s);
      });
      item.querySelector('.btn-v-del').addEventListener('click', () => onRemove(id));
      wrap.appendChild(item);
    });
    renderMath(wrap);
  }

  function renderClassBoard() {
    const annWrap = $('classAnnouncementsList');
    const matWrap = $('classMaterialsList');
    const anns = window.VL11_ANNOUNCEMENTS || [];
    const mats = window.VL11_MATERIALS || [];

    if (!anns.length) {
      annWrap.innerHTML = '<p class="muted small">Hiện chưa có thông báo mới nào.</p>';
    } else {
      annWrap.innerHTML = anns.slice(0, 4).map(a => `
        <div class="ann-item">
          <span class="ann-tag">${fmt(a.tag)}</span>
          <div class="ann-title">${fmt(a.title)}</div>
          <div class="ann-body">${fmt(a.content)}</div>
        </div>
      `).join('');
    }

    if (!mats.length) {
      matWrap.innerHTML = '<p class="muted small">Chưa có tài liệu bổ sung. Admin có thể thêm link PDF/Drive/Video trong trang Quản trị.</p>';
    } else {
      matWrap.innerHTML = mats.slice(0, 5).map(m => `
        <div class="mat-card-row">
          <div>
            <div style="font-weight:800;font-size:13.5px;">${fmt(m.kind)} • ${fmt(m.title)}</div>
            <div class="muted small">${fmt(m.description || getTopic(m.topic).name)}</div>
          </div>
          <a href="${String(m.url).replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer" class="mat-link-btn">Mở ↗</a>
        </div>
      `).join('');
    }
  }

  // ==================== INIT EVENTS ====================
  function init() {
    applyTheme(localStorage.getItem(KEYS.theme) || 'light');
    $('btnThemeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    $('btnFocusMode').addEventListener('click', () => {
      if (window.VL11Smart) window.VL11Smart.toggleFocusMode();
    });
    $('btnQuickSm2Review').addEventListener('click', startSm2ReviewSession);
    $('btnStartSm2Review').addEventListener('click', startSm2ReviewSession);

    $('btnBrandHome').addEventListener('click', () => switchTab('tabLearn'));
    document.querySelectorAll('#mainNav .nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Tab 1 subtabs & actions
    document.querySelectorAll('#learnSubtabs .subtab').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.activeLearnSub = btn.dataset.sub;
        renderLearnModule();
      });
    });

    $('btnMarkMastered').addEventListener('click', () => {
      const m = loadSet(KEYS.mastered);
      if (m.has(appState.activeLearnTopic)) m.delete(appState.activeLearnTopic);
      else m.add(appState.activeLearnTopic);
      saveSet(KEYS.mastered, m);
      renderLearnTopicCards();
      renderLearnModule();
    });

    $('btnPracticeThisTopic').addEventListener('click', () => {
      appState.pracTopics = new Set([appState.activeLearnTopic]);
      appState.pracLevel = 'all';
      appState.pracType = 'all';
      syncPracTopicChips();
      updatePracPreview();
      switchTab('tabPractice');
      startPracticeSession();
    });

    // Tab 2 actions
    initPracticeSetup();
    $('btnStartPractice').addEventListener('click', () => startPracticeSession());
    $('btnPracQuit').addEventListener('click', () => {
      $('practiceRunView').classList.add('hidden');
      $('practiceSetupView').classList.remove('hidden');
    });
    $('btnPracSubmitAll').addEventListener('click', submitPracticeAll);

    // Tab 3 actions
    bindChipGroup('smartExamLevelGroup', v => { appState.smartExamLevel = Number(v); });
    $('btnGenerateSmartExam').addEventListener('click', () => startDynamicExam(appState.smartExamLevel));
    renderExamLobby();
    $('btnExamExit').addEventListener('click', exitExamRoom);
    $('btnSheetBackLobby').addEventListener('click', exitExamRoom);
    $('btnExamSubmit').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn nộp bài và chấm điểm ngay?')) submitExam(false);
    });
    $('btnSheetSubmit').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn nộp bài và chấm điểm ngay?')) submitExam(false);
    });
    $('btnDockSubmit').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn nộp bài và chấm điểm ngay?')) submitExam(false);
    });

    // Tab 4 actions
    $('btnClearExamHistory').addEventListener('click', () => {
      localStorage.removeItem(KEYS.examHistory);
      renderVaultTab();
    });
    $('btnClearWrongBank').addEventListener('click', () => {
      localStorage.removeItem(KEYS.wrong);
      renderVaultTab();
    });
    $('btnRetryWrongBank').addEventListener('click', () => {
      const qs = Array.from(loadSet(KEYS.wrong)).map(id => QUESTION_MAP.get(id)).filter(Boolean);
      if (!qs.length) return;
      switchTab('tabPractice');
      startPracticeSession(qs, `Ôn lại kho câu sai (${qs.length} câu)`);
    });
    $('btnPracticeBookmarks').addEventListener('click', () => {
      const qs = Array.from(loadSet(KEYS.bookmarks)).map(id => QUESTION_MAP.get(id)).filter(Boolean);
      if (!qs.length) return;
      switchTab('tabPractice');
      startPracticeSession(qs, `Luyện câu đã lưu (${qs.length} câu)`);
    });

    // Initial render
    renderClassBoard();
    renderSm2QuickBanner();
    renderLearnTopicCards();
    renderLearnModule();
    if (window.VL11Smart) window.VL11Smart.mountScratchpadWidget();
    window.addEventListener('load', () => renderMath(document.body));

    // Khi dữ liệu Cloud từ D1 tải xong: hòa câu hỏi mới + cập nhật thông báo, tài liệu, tiến độ
    window.addEventListener('vl11:ready', () => {
      (window.VL11_USER ? (window.VL11Auth?.customQuestions || []) : []).forEach(cq => {
        if (!QUESTION_MAP.has(cq.id)) {
          ALL_QUESTIONS.push(cq);
          QUESTION_MAP.set(cq.id, cq);
        }
      });
      renderClassBoard();
      renderSm2QuickBanner();
      renderLearnTopicCards();
      updatePracPreview();
      if ($('tabVault').classList.contains('active')) renderVaultTab();
    });
  }

  window.addEventListener('DOMContentLoaded', init);
})();
