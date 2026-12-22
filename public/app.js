(() => {
  const LEADERBOARD_KEY = 'physichoot11_leaderboard_v1';
  const WRONG_BANK_KEY = 'physichoot11_wrong_bank_v1';
  const BOOKMARKS_KEY = 'physichoot11_bookmarks_v1';
  const GEN_CACHE_KEY = 'physichoot11_gen_cache_v1';
  const SHAPES = ['▲', '◆', '●', '■'];
  const KEY_HINTS = ['1 / A', '2 / B', '3 / C', '4 / D'];

  function cacheGenQuestion(q) {
    if (!q || !String(q.id || '').startsWith('GEN_')) return;
    try {
      const cache = JSON.parse(localStorage.getItem(GEN_CACHE_KEY) || '{}');
      cache[q.id] = q;
      const keys = Object.keys(cache);
      if (keys.length > 120) {
        const keep = new Set([...loadIdSet(WRONG_BANK_KEY), ...loadIdSet(BOOKMARKS_KEY)]);
        keys.forEach(k => { if (!keep.has(k) && Object.keys(cache).length > 100) delete cache[k]; });
      }
      localStorage.setItem(GEN_CACHE_KEY, JSON.stringify(cache));
    } catch { /* ignore */ }
  }

  function loadIdSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveIdSet(key, setObj) {
    localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    if (window.VL11Auth) window.VL11Auth.syncState();
  }

  function syncWrongBank(qId, isCorrect) {
    const s = loadIdSet(WRONG_BANK_KEY);
    const q = state.deck.find(item => item.id === qId);
    if (isCorrect) s.delete(qId);
    else {
      s.add(qId);
      if (q) cacheGenQuestion(q);
    }
    saveIdSet(WRONG_BANK_KEY, s);
    if (window.VL11Smart && q) window.VL11Smart.recordAttempt(q, isCorrect);
  }

  function updateBookmarkBtn(qId) {
    const btn = $('btnBookmarkQ');
    if (!btn) return;
    const saved = loadIdSet(BOOKMARKS_KEY).has(qId);
    btn.classList.toggle('saved', saved);
    btn.textContent = saved ? '★ Đã lưu vào kho ôn' : '⭐ Lưu câu khó';
  }

  // Trạng thái cấu hình & trận đấu
  const state = {
    playerName: '',
    category: 'all', // all | formula | theory
    difficulty: 'all', // all | Siêu khó | Cực hạn
    selectedTopics: new Set(window.TOPICS.map(t => t.id)),
    count: 15,
    speed: 'standard', // standard | nightmare | relax
    infiniteMode: 'standard', // standard | infinite

    // Runtime game
    deck: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctFullCount: 0,
    history: [], // { q, isCorrect, partial, earned, topic }
    timerId: null,
    timeLeft: 0,
    totalTime: 60,
    answered: false,
    usedHintThisQ: false,
    hintTierThisQ: 0,
    usedFiftyThisQ: false,
    lifelines: { hint: 3, fifty: 2, time: 2 },
    currentShuffledOptions: [],
    currentCorrectIdx: -1,
    tf4Choices: [null, null, null, null],
    soundOn: true
  };

  // DOM helpers
  const $ = id => document.getElementById(id);

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatBoldAndMath(raw) {
    const escaped = String(raw)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        // Fallback giữ nguyên text nếu KaTeX lỗi
      }
    }
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTopicObj(topicId) {
    return window.TOPICS.find(t => t.id === topicId) || { name: topicId, icon: '📌', color: '#ffd166' };
  }

  // ==================== LOBBY INIT ====================
  function initLobby() {
    const savedName = localStorage.getItem('physichoot11_player_name');
    if (savedName) $('playerNameInput').value = savedName;

    // Render topic cards
    const topicGrid = $('topicSelector');
    topicGrid.innerHTML = '';
    window.TOPICS.forEach(t => {
      const cnt = window.QUESTIONS.filter(q => q.topic === t.id).length;
      const btn = document.createElement('button');
      btn.className = 'topic-toggle selected';
      btn.style.setProperty('--topic-color', t.color);
      btn.dataset.topic = t.id;
      btn.innerHTML = `
        <span class="t-icon">${t.icon}</span>
        <div>
          <div>${t.name}</div>
          <span class="t-count">${cnt} câu siêu khó</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        window.soundEngine.playClick();
        if (state.selectedTopics.has(t.id)) {
          if (state.selectedTopics.size === 1) return; // luôn giữ ít nhất 1 chuyên đề
          state.selectedTopics.delete(t.id);
          btn.classList.remove('selected');
        } else {
          state.selectedTopics.add(t.id);
          btn.classList.add('selected');
        }
        updateMatchPreview();
      });
      topicGrid.appendChild(btn);
    });

    // Category filter dynamic counts
    $('catAllCount').textContent = window.QUESTIONS.length;
    $('catFormulaCount').textContent = window.QUESTIONS.filter(q => q.category === 'formula').length;
    $('catTheoryCount').textContent = window.QUESTIONS.filter(q => q.category === 'theory').length;

    // Category filter pills
    bindPillGroup('categoryFilter', val => {
      state.category = val;
      updateMatchPreview();
    });

    // Difficulty filter pills
    bindPillGroup('difficultyFilter', val => {
      state.difficulty = val;
      updateMatchPreview();
    });

    // Count selector pills
    bindPillGroup('countSelector', val => {
      state.count = Number(val);
      updateMatchPreview();
    });

    // Speed selector pills
    bindPillGroup('speedSelector', val => {
      state.speed = val;
      updateMatchPreview();
    });

    // Infinite mode pills
    bindPillGroup('infiniteModeSelector', val => {
      state.infiniteMode = val;
      updateMatchPreview();
    });

    updateMatchPreview();
    renderHandbook();
  }

  function bindPillGroup(containerId, onSelect) {
    const wrap = $(containerId);
    wrap.querySelectorAll('.pill').forEach(btn => {
      btn.addEventListener('click', () => {
        window.soundEngine.playClick();
        wrap.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        onSelect(btn.dataset.val);
      });
    });
  }

  function getFilteredPool() {
    return window.QUESTIONS.filter(q => {
      if (!state.selectedTopics.has(q.topic)) return false;
      if (state.category !== 'all' && q.category !== state.category) return false;
      if (state.difficulty !== 'all' && q.difficulty !== state.difficulty) return false;
      return true;
    });
  }

  function updateMatchPreview() {
    const pool = getFilteredPool();
    const speedLabel =
      state.speed === 'nightmare' ? 'Ác mộng (0.6× thời gian)' :
      state.speed === 'relax' ? 'Không giới hạn thời gian' : 'Chuẩn Kahoot';
    const preview = $('matchPreviewText');
    const startBtn = $('btnStartGame');
    if (state.infiniteMode === 'infinite' && window.VL11Generator) {
      const target = state.count === 999 ? 25 : state.count;
      preview.textContent = `♾️ Vô hạn: Sẵn sàng ${target} câu (trộn bài sinh số mới mỗi trận) • ${speedLabel}`;
      startBtn.disabled = false;
      return;
    }
    const actualCount = Math.min(state.count, pool.length);
    if (pool.length === 0) {
      preview.textContent = 'Không có câu hỏi nào khớp bộ lọc hiện tại!';
      startBtn.disabled = true;
    } else {
      preview.textContent = `Sẵn sàng: ${actualCount} / ${pool.length} câu khớp bộ lọc • ${speedLabel}`;
      startBtn.disabled = false;
    }
  }

  // ==================== START MATCH ====================
  function startNewMatch(customDeck = null) {
    const nameInput = $('playerNameInput').value.trim();
    state.playerName = nameInput || 'Chiến Binh Vật Lí 11';
    localStorage.setItem('physichoot11_player_name', state.playerName);

    if (!customDeck && state.infiniteMode === 'infinite' && window.VL11Generator) {
      const target = state.count === 999 ? 25 : state.count;
      const genCount = Math.max(1, Math.round(target * 0.6));
      const genQs = window.VL11Generator.generateForKahoot({
        topics: Array.from(state.selectedTopics),
        category: state.category,
        difficulty: state.difficulty,
        count: genCount
      });
      const bankPick = shuffleArray(getFilteredPool()).slice(0, Math.max(0, target - genQs.length));
      let combined = shuffleArray([...genQs, ...bankPick]);
      if (combined.length < target) {
        const extra = window.VL11Generator.generateForKahoot({
          topics: Array.from(state.selectedTopics),
          category: state.category,
          difficulty: state.difficulty,
          count: target - combined.length
        });
        combined = shuffleArray([...combined, ...extra]);
      }
      state.deck = combined;
      window.VL11Generator.markSeen(combined.map(q => q.id));
    } else {
      const pool = customDeck ? customDeck.slice() : getFilteredPool();
      if (!pool.length) return;
      const shuffled = shuffleArray(pool);
      state.deck = customDeck ? shuffled : shuffled.slice(0, Math.min(state.count, shuffled.length));
    }
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.correctFullCount = 0;
    state.history = [];
    state.lifelines = { hint: 3, fifty: 2, time: 2 };

    window.soundEngine.playStart();
    launchReadyScreen();
  }

  function launchReadyScreen() {
    const q = state.deck[state.currentIndex];
    const topic = getTopicObj(q.topic);
    $('readyTopicBadge').textContent = `${topic.icon} ${topic.name} • ${q.difficulty}`;
    $('readyTitle').textContent = `Câu ${state.currentIndex + 1} / ${state.deck.length}`;
    const tips = [
      'Mẹo: Với câu 4 lựa chọn, bấm phím 1–4 hoặc A–D để chốt cực nhanh!',
      'Cẩn thận đơn vị cm / mm / µm / m trước khi thay số!',
      'Đọc kỹ câu hỏi tìm "tần số nhỏ nhất" với 1 đầu tự do vs 2 đầu cố định!',
      'Khi thấy tỉ số thay đổi D ± ΔD hay a ± Δa, hãy lập tỉ số để khử hằng số!'
    ];
    $('readyTip').textContent = tips[state.currentIndex % tips.length];
    showScreen('screenReady');

    let count = state.currentIndex === 0 ? 3 : 2;
    $('readyCountdown').textContent = count;
    window.soundEngine.playCountdownTick(false);

    const cd = setInterval(() => {
      count--;
      if (count <= 0) {
        clearInterval(cd);
        renderCurrentQuestion();
      } else {
        $('readyCountdown').textContent = count;
        window.soundEngine.playCountdownTick(count === 1);
      }
    }, 650);
  }

  // ==================== RENDER QUESTION ====================
  function renderCurrentQuestion() {
    const q = state.deck[state.currentIndex];
    const topic = getTopicObj(q.topic);
    state.answered = false;
    state.usedHintThisQ = false;
    state.hintTierThisQ = 0;
    state.usedFiftyThisQ = false;

    // HUD
    $('hudProgress').textContent = `Câu ${state.currentIndex + 1} / ${state.deck.length}`;
    $('hudTopic').textContent = `${topic.icon} ${topic.name}`;
    $('hudDiff').textContent = q.difficulty;
    $('streakNum').textContent = state.streak;
    $('hudScore').textContent = state.score.toLocaleString('vi-VN');

    // Type badge
    const typeLabel =
      q.type === 'mcq' ? 'TRẮC NGHIỆM 4 MÀU KAHOOT' :
      q.type === 'tf4' ? 'ĐÚNG / SAI 4 MỆNH ĐỀ SIÊU BẪY' :
      'TRẢ LỜI NGẮN — ĐIỀN SỐ NHANH';
    $('qTypeTag').textContent = `${typeLabel} • ${q.category === 'formula' ? 'BIẾN ĐỔI CÔNG THỨC' : 'LÝ THUYẾT BẢN CHẤT'}`;

    // Question content
    $('questionText').innerHTML = formatBoldAndMath(q.question);
    const svgWrap = $('questionSvgWrap');
    if (q.svg && window.SVG_DIAGRAMS[q.svg]) {
      svgWrap.innerHTML = window.SVG_DIAGRAMS[q.svg];
      svgWrap.classList.remove('hidden');
    } else {
      svgWrap.innerHTML = '';
      svgWrap.classList.add('hidden');
    }

    // Hint reset
    $('hintBanner').classList.add('hidden');
    $('hintBanner').innerHTML = '';

    // Lifelines state
    updateLifelineButtons(q);

    // Answer area
    const area = $('answerArea');
    area.innerHTML = '';
    if (q.type === 'mcq') {
      renderMCQ(q, area);
    } else if (q.type === 'tf4') {
      renderTF4(q, area);
    } else if (q.type === 'input') {
      renderInputAnswer(q, area);
    }

    showScreen('screenGame');
    renderMath($('screenGame'));

    // Start Timer
    startTimer(q);
  }

  function updateLifelineButtons(q) {
    $('hintLeft').textContent = state.lifelines.hint;
    $('fiftyLeft').textContent = state.lifelines.fifty;
    $('timeLeftBoost').textContent = state.lifelines.time;

    $('btnHint').disabled = state.lifelines.hint <= 0 || state.usedHintThisQ;
    $('btnFifty').disabled = state.lifelines.fifty <= 0 || q.type !== 'mcq' || state.usedFiftyThisQ;
    $('btnAddTime').disabled = state.lifelines.time <= 0 || state.speed === 'relax';
  }

  function renderMCQ(q, container) {
    // Xáo trộn vị trí 4 đáp án
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    const shuffled = shuffleArray(indexed);
    state.currentShuffledOptions = shuffled;
    state.currentCorrectIdx = shuffled.findIndex(o => o.isCorrect);

    const grid = document.createElement('div');
    grid.className = 'mcq-grid';
    shuffled.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = `k-option opt-${i}`;
      btn.dataset.idx = i;
      btn.innerHTML = `
        <span class="k-shape">${SHAPES[i]}</span>
        <span class="k-opt-text">${formatBoldAndMath(opt.text)}</span>
        <span class="k-key">${KEY_HINTS[i]}</span>
      `;
      btn.addEventListener('click', () => handleMCQAnswer(i));
      grid.appendChild(btn);
    });
    container.appendChild(grid);
  }

  function renderTF4(q, container) {
    state.tf4Choices = [null, null, null, null];
    const wrap = document.createElement('div');
    wrap.className = 'tf4-wrap';

    q.statements.forEach((st, idx) => {
      const row = document.createElement('div');
      row.className = 'tf4-row';
      row.innerHTML = `
        <div class="tf4-text">${formatBoldAndMath(st.text)}</div>
        <div class="tf4-btns">
          <button type="button" class="tf-btn" data-st="${idx}" data-val="true">ĐÚNG</button>
          <button type="button" class="tf-btn" data-st="${idx}" data-val="false">SAI</button>
        </div>
      `;
      row.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.answered) return;
          window.soundEngine.playClick();
          const val = btn.dataset.val === 'true';
          state.tf4Choices[idx] = val;
          row.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active-true', 'active-false'));
          btn.classList.add(val ? 'active-true' : 'active-false');
          updateTF4SubmitBtn();
        });
      });
      wrap.appendChild(row);
    });

    const submitRow = document.createElement('div');
    submitRow.className = 'tf4-submit-row';
    submitRow.innerHTML = `<button class="btn-primary-lg" id="btnSubmitTF4" disabled>Chốt cả 4 mệnh đề ➜</button>`;
    wrap.appendChild(submitRow);
    container.appendChild(wrap);

    $('btnSubmitTF4').addEventListener('click', handleTF4Submit);
  }

  function updateTF4SubmitBtn() {
    const btn = $('btnSubmitTF4');
    if (btn) btn.disabled = state.tf4Choices.some(v => v === null);
  }

  function renderInputAnswer(q, container) {
    const box = document.createElement('div');
    box.className = 'input-answer-box';
    box.innerHTML = `
      <div class="input-row">
        <input type="text" id="shortAnswerInput" class="num-input" inputmode="decimal" placeholder="Nhập đáp số..." autocomplete="off" />
        <span class="num-unit">${q.unit || ''}</span>
      </div>
      <div class="input-note">Hỗ trợ cả dấu phẩy (VD: 0,64) lẫn dấu chấm (0.64). Nhấn Enter để chốt!</div>
      <button class="btn-primary-lg" id="btnSubmitInput">Chốt đáp số ➜</button>
    `;
    container.appendChild(box);

    const inp = $('shortAnswerInput');
    setTimeout(() => inp.focus(), 80);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleInputSubmit();
      }
    });
    $('btnSubmitInput').addEventListener('click', handleInputSubmit);
  }

  // ==================== TIMER ====================
  function startTimer(q) {
    stopTimer();
    const ring = $('timerRing');
    const bar = $('timeProgressBar');
    ring.classList.remove('urgent');

    if (state.speed === 'relax') {
      state.totalTime = 999;
      state.timeLeft = 999;
      $('timerValue').textContent = '∞';
      bar.style.width = '100%';
      return;
    }

    const mult = state.speed === 'nightmare' ? 0.6 : 1;
    state.totalTime = Math.max(20, Math.round(q.time * mult));
    state.timeLeft = state.totalTime;
    $('timerValue').textContent = state.timeLeft;
    bar.style.width = '100%';

    window.soundEngine.startTickLoop(() => state.timeLeft);

    state.timerId = setInterval(() => {
      state.timeLeft -= 0.25;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        $('timerValue').textContent = '0';
        bar.style.width = '0%';
        stopTimer();
        handleTimeout();
        return;
      }
      const sec = Math.ceil(state.timeLeft);
      $('timerValue').textContent = sec;
      bar.style.width = `${(state.timeLeft / state.totalTime) * 100}%`;
      if (sec <= 8) ring.classList.add('urgent');
      else ring.classList.remove('urgent');
    }, 250);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    window.soundEngine.stopTickLoop();
  }

  // ==================== ANSWER HANDLERS ====================
  function computeEarnedPoints(q, ratio = 1) {
    const base = q.difficulty === 'Cực hạn' ? 1200 : 1000;
    const speedBonus = state.speed === 'relax'
      ? 200
      : Math.round(500 * Math.max(0, state.timeLeft / state.totalTime));
    const streakBonus = ratio === 1 ? Math.min(Math.max(state.streak - 1, 0), 5) * 150 : 0;
    let total = Math.round((base + speedBonus) * ratio) + streakBonus;
    if (state.hintTierThisQ > 0) {
      const mult = state.hintTierThisQ >= 3 ? 0.7 : (state.hintTierThisQ === 2 ? 0.8 : 0.9);
      total = Math.round(total * mult);
    }
    return total;
  }

  function handleMCQAnswer(chosenIdx) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const q = state.deck[state.currentIndex];
    const isCorrect = chosenIdx === state.currentCorrectIdx;
    let earned = 0;
    if (isCorrect) {
      state.streak++;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.correctFullCount++;
      earned = computeEarnedPoints(q, 1);
      state.score += earned;
      window.soundEngine.playCorrect(state.streak);
    } else {
      state.streak = 0;
      window.soundEngine.playWrong();
    }

    state.history.push({ q, isCorrect, partial: false, earned, topic: q.topic });
    syncWrongBank(q.id, isCorrect);

    const chosenText = state.currentShuffledOptions[chosenIdx]?.text || '';
    const correctText = state.currentShuffledOptions[state.currentCorrectIdx]?.text || '';
    const summaryHTML = isCorrect
      ? `✅ Bạn đã chọn đúng: <strong>${formatBoldAndMath(correctText)}</strong>`
      : `❌ Bạn chọn: <strong>${formatBoldAndMath(chosenText)}</strong><br/>✅ Đáp án chuẩn: <strong>${formatBoldAndMath(correctText)}</strong>`;

    showFeedback(q, isCorrect ? 'correct' : 'wrong', earned, summaryHTML);
  }

  function handleTF4Submit() {
    if (state.answered) return;
    if (state.tf4Choices.some(v => v === null)) return;
    state.answered = true;
    stopTimer();

    const q = state.deck[state.currentIndex];
    let rightCnt = 0;
    const details = q.statements.map((st, idx) => {
      const ok = state.tf4Choices[idx] === st.correct;
      if (ok) rightCnt++;
      const label = st.correct ? 'ĐÚNG' : 'SAI';
      const userLabel = state.tf4Choices[idx] ? 'ĐÚNG' : 'SAI';
      return `${ok ? '✅' : '❌'} Ý ${String.fromCharCode(97 + idx)}: Đáp án <strong>${label}</strong> (Bạn chọn: ${userLabel})`;
    });

    let status = 'wrong';
    let earned = 0;
    if (rightCnt === 4) {
      status = 'correct';
      state.streak++;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.correctFullCount++;
      earned = computeEarnedPoints(q, 1);
      state.score += earned;
      window.soundEngine.playCorrect(state.streak);
    } else if (rightCnt === 3) {
      status = 'partial';
      state.streak = 0;
      earned = computeEarnedPoints(q, 0.5);
      state.score += earned;
      window.soundEngine.playWrong();
    } else {
      state.streak = 0;
      window.soundEngine.playWrong();
    }

    state.history.push({ q, isCorrect: rightCnt === 4, partial: rightCnt === 3, earned, topic: q.topic });
    syncWrongBank(q.id, rightCnt === 4);
    showFeedback(q, status, earned, `<strong>Kết quả Đúng/Sai: ${rightCnt}/4 ý chính xác</strong><br/>${details.join('<br/>')}`);
  }

  function handleInputSubmit() {
    if (state.answered) return;
    const raw = $('shortAnswerInput').value.trim();
    if (!raw) return;
    const parsed = Number(raw.replace(/,/g, '.').replace(/\s+/g, ''));
    if (Number.isNaN(parsed)) {
      $('shortAnswerInput').style.borderColor = '#ff3366';
      return;
    }

    state.answered = true;
    stopTimer();

    const q = state.deck[state.currentIndex];
    const isCorrect = Math.abs(parsed - q.answer) <= 0.011;
    let earned = 0;
    if (isCorrect) {
      state.streak++;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.correctFullCount++;
      earned = computeEarnedPoints(q, 1);
      state.score += earned;
      window.soundEngine.playCorrect(state.streak);
    } else {
      state.streak = 0;
      window.soundEngine.playWrong();
    }

    state.history.push({ q, isCorrect, partial: false, earned, topic: q.topic });
    syncWrongBank(q.id, isCorrect);
    const displayAns = String(q.answer).replace('.', ',');
    const summaryHTML = isCorrect
      ? `✅ Chuẩn không cần chỉnh! Đáp số: <strong>${displayAns} ${q.unit || ''}</strong>`
      : `❌ Bạn nhập: <strong>${raw} ${q.unit || ''}</strong><br/>✅ Đáp số chuẩn: <strong>${displayAns} ${q.unit || ''}</strong>`;
    showFeedback(q, isCorrect ? 'correct' : 'wrong', earned, summaryHTML);
  }

  function handleTimeout() {
    if (state.answered) return;
    state.answered = true;
    state.streak = 0;
    window.soundEngine.playTimeout();

    const q = state.deck[state.currentIndex];
    state.history.push({ q, isCorrect: false, partial: false, earned: 0, topic: q.topic });
    syncWrongBank(q.id, false);

    let ansText = '';
    if (q.type === 'mcq') {
      ansText = formatBoldAndMath(q.options[q.correct]);
    } else if (q.type === 'input') {
      ansText = `${String(q.answer).replace('.', ',')} ${q.unit || ''}`;
    } else {
      ansText = q.statements.map((s, i) => `${String.fromCharCode(97 + i)}) ${s.correct ? 'ĐÚNG' : 'SAI'}`).join(' • ');
    }

    showFeedback(q, 'wrong', 0, `⏰ Hết giờ rồi!<br/>✅ Đáp án chuẩn: <strong>${ansText}</strong>`, true);
  }

  // ==================== SHOW FEEDBACK ====================
  function showFeedback(q, status, earned, summaryHTML, isTimeout = false) {
    const banner = $('feedbackBanner');
    banner.className = `feedback-banner ${status}`;

    if (status === 'correct') {
      $('fbIcon').textContent = state.streak >= 3 ? '🔥' : '🎉';
      $('fbTitle').textContent = state.streak >= 3 ? `CHUỖI ${state.streak} CÂU CHÁY PHỐ!` : 'CHÍNH XÁC TUYỆT ĐỐI!';
      $('fbSub').textContent = state.hintTierThisQ > 0
        ? `Bạn đã biến đổi chuẩn xác! (Mở gợi ý Tầng ${state.hintTierThisQ}: -${state.hintTierThisQ * 10}% điểm)`
        : 'Tư duy biến đổi quá sắc bén — giữ vững phong độ!';
    } else if (status === 'partial') {
      $('fbIcon').textContent = '⚡';
      $('fbTitle').textContent = 'ĐÚNG 3/4 Ý — SÁT NÚT RỒI!';
      $('fbSub').textContent = 'Nhận 50% điểm nhưng bị ngắt chuỗi streak. Xem ngay ý bẫy bên dưới!';
    } else {
      $('fbIcon').textContent = isTimeout ? '⏰' : '💥';
      $('fbTitle').textContent = isTimeout ? 'HẾT THỜI GIAN!' : 'DÍNH BẪY RỒI!';
      $('fbSub').textContent = 'Câu siêu khó nên sai là bình thường — đọc kỹ sơ đồ biến đổi bên dưới để lần sau ăn chắc!';
    }

    $('fbPoints').textContent = earned > 0 ? `+${earned.toLocaleString('vi-VN')}` : '+0';
    $('solAnswerSummary').innerHTML = summaryHTML;

    const stepsList = $('solStepsList');
    stepsList.innerHTML = '';
    q.steps.forEach(step => {
      const li = document.createElement('li');
      li.innerHTML = formatBoldAndMath(step);
      stepsList.appendChild(li);
    });

    $('solTrapText').innerHTML = formatBoldAndMath(q.trap);
    updateBookmarkBtn(q.id);
    $('btnNextQuestion').textContent =
      state.currentIndex + 1 < state.deck.length ? 'Câu tiếp theo ➜' : 'Xem Bục Vinh Quang 🏆';

    showScreen('screenFeedback');
    renderMath($('screenFeedback'));
  }

  function nextQuestionOrFinish() {
    window.soundEngine.playClick();
    if (state.currentIndex + 1 < state.deck.length) {
      state.currentIndex++;
      launchReadyScreen();
    } else {
      showResultScreen();
    }
  }

  // ==================== LIFELINES ====================
  function bindLifelines() {
    $('btnHint').addEventListener('click', () => {
      if (state.answered || state.lifelines.hint <= 0 || state.usedHintThisQ) return;
      const q = state.deck[state.currentIndex];
      state.lifelines.hint--;
      state.usedHintThisQ = true;
      state.hintTierThisQ = 1;
      window.soundEngine.playClick();
      const hb = $('hintBanner');
      const tiers = window.VL11Smart ? window.VL11Smart.getScaffoldedHints(q) : [{ tier: 1, title: 'Hướng biến đổi', text: q.hint || '' }];
      const renderHintTiers = () => {
        const shown = tiers.slice(0, state.hintTierThisQ);
        const nextTier = tiers[state.hintTierThisQ];
        hb.innerHTML = shown.map(t => `
          <div class="hint-tier-box">
            <div class="hint-tier-title">💡 ${t.title}</div>
            <div>${formatBoldAndMath(t.text)}</div>
          </div>
        `).join('') + (nextTier ? `<button type="button" class="hint-next-btn" id="btnKahootNextHint">Mở tiếp ${nextTier.title} (-10% điểm) ➜</button>` : '');
        const nb = $('btnKahootNextHint');
        if (nb) {
          nb.addEventListener('click', () => {
            state.hintTierThisQ++;
            renderHintTiers();
          });
        }
        hb.classList.remove('hidden');
        renderMath(hb);
      };
      renderHintTiers();
      updateLifelineButtons(q);
    });

    $('btnFifty').addEventListener('click', () => {
      const q = state.deck[state.currentIndex];
      if (state.answered || state.lifelines.fifty <= 0 || q.type !== 'mcq' || state.usedFiftyThisQ) return;
      state.lifelines.fifty--;
      state.usedFiftyThisQ = true;
      window.soundEngine.playClick();
      const wrongIndices = [0, 1, 2, 3].filter(i => i !== state.currentCorrectIdx);
      const toEliminate = shuffleArray(wrongIndices).slice(0, 2);
      toEliminate.forEach(idx => {
        const btn = document.querySelector(`.k-option[data-idx="${idx}"]`);
        if (btn) {
          btn.classList.add('eliminated');
          btn.disabled = true;
        }
      });
      updateLifelineButtons(q);
    });

    $('btnAddTime').addEventListener('click', () => {
      const q = state.deck[state.currentIndex];
      if (state.answered || state.lifelines.time <= 0 || state.speed === 'relax') return;
      state.lifelines.time--;
      state.timeLeft += 20;
      state.totalTime += 20;
      $('timerValue').textContent = Math.ceil(state.timeLeft);
      window.soundEngine.playStart();
      updateLifelineButtons(q);
    });
  }

  // ==================== RESULT & PODIUM ====================
  function showResultScreen() {
    stopTimer();
    window.soundEngine.playFanfare();

    const total = state.history.length;
    const acc = total ? Math.round((state.correctFullCount / total) * 100) : 0;

    let medal = '🥉', title = 'CẦN LUYỆN THÊM CÔNG THỨC BIẾN ĐỔI';
    if (acc >= 90) { medal = '👑'; title = 'THỦ KHOA VẬT LÍ 11 — BẤT BẠI!'; }
    else if (acc >= 75) { medal = '🏆'; title = 'CHIẾN THẦN VẬT LÍ 11'; }
    else if (acc >= 55) { medal = '🥈'; title = 'CAO THỦ ĐANG LÊN TAY'; }

    $('resultMedal').textContent = medal;
    $('resultRankTitle').textContent = title;
    $('resultPlayerName').textContent = `Thí sinh: ${state.playerName}`;
    $('resTotalScore').textContent = state.score.toLocaleString('vi-VN');
    $('resAccuracy').textContent = `${acc}%`;
    $('resCorrectCount').textContent = `${state.correctFullCount}/${total}`;
    $('resMaxStreak').textContent = `${state.maxStreak} 🔥`;

    // Topic breakdown
    const tb = $('topicBreakdown');
    tb.innerHTML = '';
    window.TOPICS.forEach(t => {
      const items = state.history.filter(h => h.topic === t.id);
      if (!items.length) return;
      const ok = items.filter(h => h.isCorrect).length;
      const pct = Math.round((ok / items.length) * 100);
      const row = document.createElement('div');
      row.className = 'tb-row';
      row.innerHTML = `
        <div class="tb-top">
          <span>${t.icon} ${t.name}</span>
          <span>${ok}/${items.length} câu (${pct}%)</span>
        </div>
        <div class="tb-bar-bg">
          <div class="tb-bar-fill" style="width:${pct}%; background:${t.color};"></div>
        </div>
      `;
      tb.appendChild(row);
    });

    // Wrong list
    const wrongItems = state.history.filter(h => !h.isCorrect);
    const wrongSec = $('wrongListSection');
    if (wrongItems.length === 0) {
      wrongSec.classList.add('hidden');
    } else {
      wrongSec.classList.remove('hidden');
      $('wrongCountBadge').textContent = wrongItems.length;
      const list = $('wrongQuestionsList');
      list.innerHTML = '';
      wrongItems.forEach((h, i) => {
        const div = document.createElement('div');
        div.className = 'wrong-item';
        div.innerHTML = `
          <div class="wi-q">${i + 1}. [${getTopicObj(h.q.topic).name}] ${formatBoldAndMath(h.q.question)}</div>
          <div class="wi-trap">⚠️ ${formatBoldAndMath(h.q.trap)}</div>
        `;
        list.appendChild(div);
      });
      $('btnRetryWrong').onclick = () => {
        startNewMatch(wrongItems.map(h => h.q));
      };
    }

    saveLeaderboardEntry({
      name: state.playerName,
      score: state.score,
      acc,
      correct: state.correctFullCount,
      total,
      date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })
    });

    if (window.VL11Auth) {
      window.VL11Auth.saveScore('kahoot', `Kahoot (${total} câu)`, state.score, acc);
      window.VL11Auth.syncState();
    }

    const pngBtn = $('btnDownloadKahootPng');
    if (pngBtn) {
      pngBtn.onclick = () => {
        if (!window.VL11Smart) return;
        window.VL11Smart.downloadScoreCard({
          modeTitle: `ĐẤU TRƯỜNG KAHOOT (${total} CÂU)`,
          playerName: state.playerName,
          bigScore: `${state.score.toLocaleString('vi-VN')} đ`,
          rankTitle: title,
          stats: [
            { label: 'Độ chính xác', value: `${acc}%` },
            { label: 'Số câu đúng', value: `${state.correctFullCount}/${total}` },
            { label: 'Chuỗi cao nhất', value: `${state.maxStreak} câu` }
          ],
          footerNote: 'PHYSICHOOT 11 • Đấu Trường Siêu Khó HK1'
        });
      };
    }

    showScreen('screenResult');
    renderMath($('screenResult'));
  }

  // ==================== HANDBOOK & LEADERBOARD ====================
  function renderHandbook() {
    const body = $('handbookBody');
    body.innerHTML = '';
    window.FORMULA_HANDBOOK.forEach(group => {
      const sec = document.createElement('div');
      sec.className = 'hb-group';
      sec.innerHTML = `<h3>${group.topic}</h3>`;
      const list = document.createElement('div');
      list.className = 'hb-list';
      group.items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'hb-item';
        card.innerHTML = `
          <div class="hb-label">${formatBoldAndMath(it.label)}</div>
          <div class="hb-formula">${formatBoldAndMath(it.formula)}</div>
          <div class="hb-note">💡 ${formatBoldAndMath(it.note)}</div>
        `;
        list.appendChild(card);
      });
      sec.appendChild(list);
      body.appendChild(sec);
    });
  }

  function loadLeaderboard() {
    try {
      return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveLeaderboardEntry(entry) {
    const list = loadLeaderboard();
    list.push(entry);
    list.sort((a, b) => b.score - a.score);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list.slice(0, 15)));
  }

  function renderLeaderboard() {
    const cloudList = (window.VL11_LEADERBOARD || []).filter(e => e.mode === 'kahoot');
    const list = cloudList.length
      ? cloudList.map(e => ({
          name: e.display_name || e.username,
          correct: e.label || 'Kahoot',
          total: '',
          acc: e.accuracy || 0,
          score: e.score,
          date: new Date(e.created_at).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
          isCloud: true
        }))
      : loadLeaderboard();
    const body = $('leaderboardBody');
    if (!list.length) {
      body.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:24px 0;">Chưa có kỷ lục nào. Vào trận ngay để ghi danh đầu bảng!</p>';
      return;
    }
    body.innerHTML = '';
    list.forEach((e, idx) => {
      const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
      const row = document.createElement('div');
      row.className = 'lb-row';
      row.innerHTML = `
        <div class="lb-rank">${medal}</div>
        <div class="lb-info">
          <div class="lb-name">${formatBoldAndMath(e.name)}</div>
          <div class="lb-meta">${e.isCloud ? `${formatBoldAndMath(e.correct)} • Chính xác ${e.acc}%` : `Đúng ${e.correct}/${e.total} (${e.acc}%)`} • ${e.date}</div>
        </div>
        <div class="lb-score">${Number(e.score).toLocaleString('vi-VN')}</div>
      `;
      body.appendChild(row);
    });
  }

  function openModal(id) {
    window.soundEngine.playClick();
    if (id === 'modalLeaderboard') renderLeaderboard();
    $(id).classList.remove('hidden');
    renderMath($(id));
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  // ==================== GLOBAL EVENTS & KEYBOARD ====================
  function bindGlobalEvents() {
    $('btnStartGame').addEventListener('click', () => startNewMatch());
    $('btnNextQuestion').addEventListener('click', nextQuestionOrFinish);
    $('btnBookmarkQ').addEventListener('click', () => {
      const q = state.deck[state.currentIndex];
      if (!q) return;
      window.soundEngine.playClick();
      const bm = loadIdSet(BOOKMARKS_KEY);
      if (bm.has(q.id)) bm.delete(q.id);
      else {
        bm.add(q.id);
        cacheGenQuestion(q);
      }
      saveIdSet(BOOKMARKS_KEY, bm);
      updateBookmarkBtn(q.id);
    });
    $('btnPlayAgain').addEventListener('click', () => startNewMatch());
    $('btnBackToLobby').addEventListener('click', () => {
      window.soundEngine.playClick();
      stopTimer();
      showScreen('screenLobby');
    });
    $('btnHomeLogo').addEventListener('click', () => {
      stopTimer();
      showScreen('screenLobby');
    });
    $('btnQuitGame').addEventListener('click', () => {
      stopTimer();
      showScreen('screenLobby');
    });

    $('btnOpenHandbook').addEventListener('click', () => openModal('modalHandbook'));
    $('btnOpenLeaderboard').addEventListener('click', () => openModal('modalLeaderboard'));
    $('btnClearBoard').addEventListener('click', () => {
      localStorage.removeItem(LEADERBOARD_KEY);
      renderLeaderboard();
    });

    document.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });

    $('btnToggleSound').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      window.soundEngine.setEnabled(state.soundOn);
      $('btnToggleSound').textContent = state.soundOn ? '🔊' : '🔇';
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      // Trong màn Game MCQ: phím 1-4 hoặc A-D
      if ($('screenGame').classList.contains('active') && !state.answered) {
        const q = state.deck[state.currentIndex];
        if (q && q.type === 'mcq') {
          const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
          const idx = map[e.key.toLowerCase()];
          if (idx !== undefined) {
            const btn = document.querySelector(`.k-option[data-idx="${idx}"]`);
            if (btn && !btn.disabled) {
              e.preventDefault();
              handleMCQAnswer(idx);
            }
          }
        }
      } else if ($('screenFeedback').classList.contains('active')) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          nextQuestionOrFinish();
        }
      }
    });
  }

  // Khởi chạy
  window.addEventListener('DOMContentLoaded', () => {
    initLobby();
    bindLifelines();
    bindGlobalEvents();
    if (window.VL11Smart) window.VL11Smart.mountScratchpadWidget();
    // Chờ KaTeX tải xong rồi render lại các phần đang mở nếu cần
    window.addEventListener('load', () => renderMath(document.body));

    // Đồng bộ tên thí sinh & câu hỏi mới do Admin thêm từ D1
    window.addEventListener('vl11:ready', () => {
      if (window.VL11_USER && window.VL11_USER.display_name && !$('playerNameInput').value.trim()) {
        $('playerNameInput').value = window.VL11_USER.display_name;
      }
      $('catAllCount').textContent = window.QUESTIONS.length;
      $('catFormulaCount').textContent = window.QUESTIONS.filter(q => q.category === 'formula').length;
      $('catTheoryCount').textContent = window.QUESTIONS.filter(q => q.category === 'theory').length;
      document.querySelectorAll('#topicSelector .topic-toggle').forEach(btn => {
        const tid = btn.dataset.topic;
        const cntEl = btn.querySelector('.t-count');
        if (cntEl) cntEl.textContent = `${window.QUESTIONS.filter(q => q.topic === tid).length} câu siêu khó`;
      });
      updateMatchPreview();
    });
  });
})();
