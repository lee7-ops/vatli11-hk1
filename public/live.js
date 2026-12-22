// Client Logic cho Đấu Trường Kahoot Live (WebSocket + Cloudflare Durable Objects)
(() => {
  const $ = id => document.getElementById(id);
  const SHAPES = ['▲', '◆', '●', '■'];

  const state = {
    pin: '',
    ws: null,
    isHost: false,
    hostPlays: true,
    count: 10,
    source: 'infinite',
    timePerQ: 40,
    questionEndTs: 0,
    serverOffset: 0,
    timerId: null,
    currentQ: null,
    mySubmitted: false,
    myScore: 0,
    myStreak: 0,
    myRank: 0,
    tf4Choices: [null, null, null, null],
    finalPlayers: [],
    totalQuestions: 0,
    scoreSaved: false
  };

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
      } catch { /* ignore */ }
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

  function showView(id) {
    ['liveEntryView', 'liveLobbyView', 'liveArenaView', 'livePodiumView'].forEach(v => {
      $(v).classList.toggle('hidden', v !== id);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showEntryError(msg) {
    const el = $('liveEntryError');
    if (!msg) {
      el.classList.add('hidden');
      return;
    }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function bindChipGroup(id, onChange) {
    const wrap = $(id);
    wrap.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        onChange(btn.dataset.val);
      });
    });
  }

  function stopCountdown() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startCountdown() {
    stopCountdown();
    const tick = () => {
      const leftMs = Math.max(0, state.questionEndTs - (Date.now() + state.serverOffset));
      const sec = Math.ceil(leftMs / 1000);
      const el = $('arenaTimer');
      el.textContent = String(sec);
      el.classList.toggle('danger', sec <= 7);
    };
    tick();
    state.timerId = setInterval(tick, 250);
  }

  function renderPlayersLobby(players) {
    $('lobbyPlayerCount').textContent = players.length;
    const grid = $('lobbyPlayersGrid');
    if (!players.length) {
      grid.innerHTML = '<p class="muted small">Đang chờ thí sinh đầu tiên nhập mã PIN...</p>';
      return;
    }
    grid.innerHTML = players.map(p => `
      <div class="live-player-chip${p.connected ? '' : ' offline'}">
        <span>${p.isHost ? '👑' : '⚡'} ${fmt(p.name)}</span>
        <span class="muted small">${p.connected ? 'Sẵn sàng' : 'Mất mạng'}</span>
      </div>
    `).join('');
  }

  function renderLeaderboardList(containerId, players) {
    const meId = window.VL11_USER ? String(window.VL11_USER.id) : '';
    const el = $(containerId);
    if (!players.length) {
      el.innerHTML = '<p class="muted small">Chưa có điểm nào.</p>';
      return;
    }
    el.innerHTML = players.map(p => {
      const medal = p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : p.rank === 3 ? '🥉' : `#${p.rank}`;
      const isMe = String(p.userId) === meId;
      if (isMe) {
        state.myScore = p.score;
        state.myRank = p.rank;
      }
      return `
        <div class="live-lb-row${isMe ? ' me' : ''}">
          <div>
            <strong>${medal} ${fmt(p.name)}</strong>
            <div class="muted small">Đúng ${p.correctCount} câu ${p.streak >= 2 ? `• Chuỗi ${p.streak} 🔥` : ''} ${p.lastEarned > 0 ? `• <span style="color:var(--good);font-weight:800;">+${p.lastEarned}</span>` : ''}</div>
          </div>
          <div class="live-lb-score">${Number(p.score).toLocaleString('vi-VN')}</div>
        </div>
      `;
    }).join('');
    $('arenaMyScore').textContent = `Điểm: ${Number(state.myScore).toLocaleString('vi-VN')}`;
  }

  function renderLiveQuestion(q) {
    state.currentQ = q;
    state.tf4Choices = [null, null, null, null];
    $('arenaQuestionPrompt').innerHTML = fmt(q.question);
    const svgWrap = $('arenaSvgWrap');
    if (q.svg && window.SVG_DIAGRAMS && window.SVG_DIAGRAMS[q.svg]) {
      svgWrap.innerHTML = window.SVG_DIAGRAMS[q.svg];
      svgWrap.classList.remove('hidden');
    } else {
      svgWrap.classList.add('hidden');
    }

    const area = $('arenaAnswerArea');
    area.innerHTML = '';

    const canPlay = !state.isHost || state.hostPlays;
    if (!canPlay) {
      area.innerHTML = '<div class="live-wait-box">👑 Bạn đang ở chế độ MC Chủ phòng. Chờ thí sinh chốt đáp án hoặc bấm "Mở đáp án ngay".</div>';
      renderMath($('liveArenaView'));
      return;
    }

    if (q.type === 'mcq') {
      const grid = document.createElement('div');
      grid.className = 'live-mcq-grid';
      (q.options || []).forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `live-k-btn lk-${idx}`;
        btn.disabled = state.mySubmitted;
        btn.innerHTML = `<span class="live-k-shape">${SHAPES[idx]}</span><span>${fmt(optText)}</span>`;
        btn.addEventListener('click', () => {
          if (state.mySubmitted) return;
          grid.querySelectorAll('button').forEach(b => { b.disabled = true; });
          sendWs({ type: 'submit_answer', choice: idx });
        });
        grid.appendChild(btn);
      });
      area.appendChild(grid);
    } else if (q.type === 'tf4') {
      const list = document.createElement('div');
      list.className = 'study-tf-list';
      (q.statements || []).forEach((st, idx) => {
        const row = document.createElement('div');
        row.className = 'study-tf-row';
        row.innerHTML = `
          <div class="tf-text">${fmt(st.text)}</div>
          <div class="tf-actions">
            <button type="button" class="tf-pill" data-v="true">ĐÚNG</button>
            <button type="button" class="tf-pill" data-v="false">SAI</button>
          </div>
        `;
        row.querySelectorAll('.tf-pill').forEach(p => {
          p.addEventListener('click', () => {
            if (state.mySubmitted) return;
            const val = p.dataset.v === 'true';
            state.tf4Choices[idx] = val;
            row.querySelectorAll('.tf-pill').forEach(b => b.classList.remove('sel-true', 'sel-false'));
            p.classList.add(val ? 'sel-true' : 'sel-false');
            subBtn.disabled = state.tf4Choices.some(v => v === null);
          });
        });
        list.appendChild(row);
      });
      area.appendChild(list);
      const subBtn = document.createElement('button');
      subBtn.type = 'button';
      subBtn.className = 'btn-primary full-w';
      subBtn.style.marginTop = '12px';
      subBtn.disabled = true;
      subBtn.textContent = 'Chốt cả 4 mệnh đề ➜';
      subBtn.addEventListener('click', () => {
        if (state.mySubmitted) return;
        subBtn.disabled = true;
        sendWs({ type: 'submit_answer', choices: state.tf4Choices });
      });
      area.appendChild(subBtn);
    } else {
      const row = document.createElement('div');
      row.className = 'study-input-row';
      row.style.marginTop = '12px';
      row.innerHTML = `
        <input type="text" id="liveNumInput" class="study-num-input" inputmode="decimal" placeholder="Nhập đáp số..." />
        <span class="input-unit">${fmt(q.unit || '')}</span>
        <button type="button" class="btn-primary" id="btnLiveNumSubmit">Gửi đáp số ➜</button>
      `;
      area.appendChild(row);
      const submitNum = () => {
        if (state.mySubmitted) return;
        const val = row.querySelector('#liveNumInput').value.trim();
        if (!val) return;
        row.querySelector('#btnLiveNumSubmit').disabled = true;
        sendWs({ type: 'submit_answer', value: val });
      };
      row.querySelector('#btnLiveNumSubmit').addEventListener('click', submitNum);
      row.querySelector('#liveNumInput').addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); submitNum(); }
      });
    }

    renderMath($('liveArenaView'));
  }

  function renderReveal(msg) {
    stopCountdown();
    $('arenaAnswerArea').innerHTML = '';
    $('arenaWaitBanner').classList.add('hidden');
    $('btnHostReveal').classList.add('hidden');
    $('arenaRevealCard').classList.remove('hidden');

    const rev = msg.reveal || {};
    let ansLine = '';
    if (rev.type === 'mcq') ansLine = `✅ Đáp án đúng: <strong>${['A', 'B', 'C', 'D'][rev.correct]} — ${fmt(rev.correctText)}</strong>`;
    else if (rev.type === 'tf4') ansLine = `✅ Chuẩn: ${(rev.statements || []).map((s, i) => `<strong>${String.fromCharCode(97 + i)}) ${s.correct ? 'ĐÚNG' : 'SAI'}</strong>`).join(' • ')}`;
    else ansLine = `✅ Đáp số chuẩn: <strong>${String(rev.answer).replace('.', ',')} ${fmt(rev.unit || '')}</strong>`;

    $('arenaRevealSummary').innerHTML = `<div style="font-size:16px;font-weight:800;">${ansLine}</div>`;
    $('arenaRevealSteps').innerHTML = `
      <ol>${(rev.steps || []).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
      ${rev.trap ? `<div class="sol-trap">⚠️ ${fmt(rev.trap)}</div>` : ''}
    `;
    renderLeaderboardList('arenaLeaderboard', msg.players || []);

    const nextBtn = $('btnHostNext');
    if (state.isHost) {
      nextBtn.classList.remove('hidden');
      nextBtn.textContent = msg.isLast ? '🏆 Xem Bục Vinh Quang' : 'Câu tiếp theo ➜';
    } else {
      nextBtn.classList.add('hidden');
    }
    renderMath($('arenaRevealCard'));
  }

  function renderPodium(players) {
    stopCountdown();
    state.finalPlayers = players || [];
    showView('livePodiumView');
    const top = players.slice(0, 3);
    const medals = ['🥇 Hạng 1', '🥈 Hạng 2', '🥉 Hạng 3'];
    $('podiumTop3').innerHTML = top.map((p, i) => `
      <div class="podium-card${i === 0 ? ' first' : ''}">
        <div class="podium-medal">${medals[i]}</div>
        <div class="podium-name">${fmt(p.name)}</div>
        <div class="podium-pts">${Number(p.score).toLocaleString('vi-VN')} đ</div>
        <div class="muted small">Đúng ${p.correctCount}/${state.totalQuestions} câu</div>
      </div>
    `).join('');
    renderLeaderboardList('podiumFullList', players);

    const me = players.find(p => window.VL11_USER && String(p.userId) === String(window.VL11_USER.id));
    if (me && !state.scoreSaved && window.VL11Auth) {
      state.scoreSaved = true;
      const acc = state.totalQuestions ? Math.round((me.correctCount / state.totalQuestions) * 100) : 0;
      window.VL11Auth.saveScore('kahoot', `Đấu Live PIN ${state.pin}`, me.score, acc);
    }
    if (window.soundEngine) window.soundEngine.playFinish(true);
  }

  function sendWs(obj) {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify(obj));
    }
  }

  function connectRoom(pin) {
    showEntryError('');
    if (!/^\d{6}$/.test(pin)) {
      showEntryError('Mã PIN phải gồm đúng 6 chữ số.');
      return;
    }
    if (state.ws) {
      try { state.ws.close(); } catch { /* ignore */ }
    }
    state.pin = pin;
    state.scoreSaved = false;
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${proto}//${location.host}/api/live/ws?pin=${pin}`);
    state.ws = ws;

    ws.addEventListener('message', (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      if (!msg || !msg.type) return;

      if (msg.type === 'snapshot') {
        state.isHost = Boolean(msg.isHost);
        state.hostPlays = Boolean(msg.hostPlays);
        state.totalQuestions = msg.totalQuestions || 0;
        state.mySubmitted = Boolean(msg.mySubmitted);
        state.serverOffset = (msg.serverNow || Date.now()) - Date.now();
        $('lobbyPinDisplay').textContent = msg.pin;
        $('lobbyRoleBadge').textContent = state.isHost ? '👑 Bạn là Chủ phòng' : '🎮 Thí sinh';
        $('btnHostStart').classList.toggle('hidden', !state.isHost);
        renderPlayersLobby(msg.players || []);

        if (msg.phase === 'lobby') {
          showView('liveLobbyView');
        } else if (msg.phase === 'question') {
          state.questionEndTs = msg.questionEndTs;
          $('arenaProgress').textContent = `Câu ${msg.currentIndex + 1} / ${msg.totalQuestions}`;
          $('arenaAnsweredCount').textContent = `${msg.answeredCount}/${msg.totalPlayers} đã chốt`;
          $('arenaRevealCard').classList.add('hidden');
          $('btnHostReveal').classList.toggle('hidden', !state.isHost);
          $('arenaWaitBanner').classList.toggle('hidden', !state.mySubmitted);
          if (state.mySubmitted) $('arenaWaitBanner').textContent = '✅ Đã chốt đáp án! Chờ cả lớp hoặc hết giờ...';
          showView('liveArenaView');
          renderLiveQuestion(msg.question);
          startCountdown();
        } else if (msg.phase === 'reveal') {
          $('arenaProgress').textContent = `Câu ${msg.currentIndex + 1} / ${msg.totalQuestions}`;
          showView('liveArenaView');
          renderReveal({ ...msg, isLast: msg.currentIndex + 1 >= msg.totalQuestions });
        } else if (msg.phase === 'finished') {
          renderPodium(msg.players || []);
        }
      } else if (msg.type === 'players') {
        renderPlayersLobby(msg.players || []);
        $('arenaAnsweredCount').textContent = `${msg.answeredCount}/${msg.totalPlayers} đã chốt`;
      } else if (msg.type === 'question') {
        state.mySubmitted = false;
        state.totalQuestions = msg.totalQuestions;
        state.questionEndTs = msg.questionEndTs;
        state.serverOffset = (msg.serverNow || Date.now()) - Date.now();
        $('arenaProgress').textContent = `Câu ${msg.currentIndex + 1} / ${msg.totalQuestions}`;
        $('arenaAnsweredCount').textContent = `0/${msg.totalPlayers} đã chốt`;
        $('arenaRevealCard').classList.add('hidden');
        $('arenaWaitBanner').classList.add('hidden');
        $('btnHostReveal').classList.toggle('hidden', !state.isHost);
        showView('liveArenaView');
        renderLiveQuestion(msg.question);
        startCountdown();
        if (window.soundEngine) window.soundEngine.playCountdownTick(false);
      } else if (msg.type === 'answer_ack') {
        state.mySubmitted = true;
        state.myScore = msg.score;
        state.myStreak = msg.streak;
        $('arenaMyScore').textContent = `Điểm: ${Number(msg.score).toLocaleString('vi-VN')}`;
        const wb = $('arenaWaitBanner');
        wb.classList.remove('hidden');
        wb.textContent = msg.status === 'correct'
          ? `✅ Đã ghi nhận! Chính xác (+${msg.earned}đ) — chờ cả lớp chốt...`
          : (msg.status === 'partial'
            ? `⚡ Đúng 3/4 ý (+${msg.earned}đ) — chờ cả lớp chốt...`
            : '📝 Đã ghi nhận câu trả lời! Chờ mở đáp án...');
      } else if (msg.type === 'progress') {
        $('arenaAnsweredCount').textContent = `${msg.answeredCount}/${msg.totalPlayers} đã chốt`;
      } else if (msg.type === 'reveal') {
        renderReveal(msg);
      } else if (msg.type === 'finished') {
        renderPodium(msg.players || []);
      }
    });

    ws.addEventListener('error', () => {
      showEntryError('Không kết nối được phòng đấu. Kiểm tra lại mã PIN 6 số!');
    });
  }

  async function createRoom() {
    showEntryError('');
    const btn = $('btnLiveCreate');
    btn.disabled = true;
    btn.textContent = 'Đang tạo phòng...';
    try {
      const bank = window.QUESTIONS || [];
      let deck = [];
      if (state.source === 'infinite' && window.VL11Generator) {
        const genCount = Math.max(2, Math.round(state.count * 0.65));
        const genQs = window.VL11Generator.generateForKahoot({
          topics: (window.TOPICS || []).map(t => t.id),
          category: 'all',
          difficulty: 'all',
          count: genCount
        });
        const bankPick = shuffle(bank).slice(0, Math.max(0, state.count - genQs.length));
        deck = shuffle([...genQs, ...bankPick]).slice(0, state.count);
      } else {
        deck = shuffle(bank).slice(0, state.count);
      }
      const res = await fetch('/api/live/create', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: deck,
          timePerQ: state.timePerQ,
          hostPlays: $('chkHostPlays').checked
        })
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) {
        showEntryError(data.error || 'Tạo phòng thất bại.');
        return;
      }
      connectRoom(data.pin);
    } catch {
      showEntryError('Lỗi mạng khi tạo phòng đấu.');
    } finally {
      btn.disabled = false;
      btn.textContent = '🚀 Tạo Phòng & Lấy Mã PIN';
    }
  }

  function init() {
    bindChipGroup('liveCountGroup', v => { state.count = Number(v); });
    bindChipGroup('liveSourceGroup', v => { state.source = v; });
    bindChipGroup('liveTimeGroup', v => { state.timePerQ = Number(v); });

    $('btnLiveJoin').addEventListener('click', () => connectRoom($('livePinInput').value.trim()));
    $('livePinInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); connectRoom($('livePinInput').value.trim()); }
    });
    $('btnLiveCreate').addEventListener('click', createRoom);
    $('btnHostStart').addEventListener('click', () => sendWs({ type: 'host_start' }));
    $('btnHostReveal').addEventListener('click', () => sendWs({ type: 'host_reveal' }));
    $('btnHostNext').addEventListener('click', () => sendWs({ type: 'host_next' }));

    $('btnCopyPin').addEventListener('click', () => {
      navigator.clipboard?.writeText(state.pin).catch(() => {});
      $('btnCopyPin').textContent = '✅ Đã copy PIN';
      setTimeout(() => { $('btnCopyPin').textContent = '📋 Copy mã PIN'; }, 1800);
    });
    $('btnCopyInviteLink').addEventListener('click', () => {
      const link = `${location.origin}/live.html?pin=${state.pin}`;
      navigator.clipboard?.writeText(link).catch(() => {});
      $('btnCopyInviteLink').textContent = '✅ Đã copy link!';
      setTimeout(() => { $('btnCopyInviteLink').textContent = '🔗 Copy link mời lớp'; }, 1800);
    });
    $('btnLeaveRoom').addEventListener('click', () => {
      stopCountdown();
      if (state.ws) try { state.ws.close(); } catch { /* ignore */ }
      state.ws = null;
      showView('liveEntryView');
    });
    $('btnLiveBackEntry').addEventListener('click', () => {
      stopCountdown();
      if (state.ws) try { state.ws.close(); } catch { /* ignore */ }
      state.ws = null;
      showView('liveEntryView');
    });
    $('btnDownloadLivePng').addEventListener('click', () => {
      if (!window.VL11Smart) return;
      const user = window.VL11_USER || {};
      const me = state.finalPlayers.find(p => String(p.userId) === String(user.id)) || state.finalPlayers[0] || { score: state.myScore, correctCount: 0, rank: state.myRank || 1 };
      window.VL11Smart.downloadScoreCard({
        modeTitle: `ĐẤU TRƯỜNG KAHOOT LIVE • PIN ${state.pin}`,
        playerName: user.display_name || user.username || 'Thí sinh',
        bigScore: `${Number(me.score || 0).toLocaleString('vi-VN')} đ`,
        rankTitle: `HẠNG #${me.rank || 1} TRÊN ${Math.max(1, state.finalPlayers.length)} THÍ SINH`,
        stats: [
          { label: 'Số câu đúng', value: `${me.correctCount || 0}/${state.totalQuestions}` },
          { label: 'Hạng chung cuộc', value: `#${me.rank || 1}` },
          { label: 'Mã phòng', value: state.pin }
        ],
        footerNote: 'PHYSICHOOT LIVE • Cloudflare Durable Objects'
      });
    });

    // Tự điền PIN từ link mời ?pin=XXXXXX
    const pinParam = new URLSearchParams(location.search).get('pin');
    if (pinParam && /^\d{6}$/.test(pinParam)) {
      $('livePinInput').value = pinParam;
    }

    if (window.VL11Smart) window.VL11Smart.mountScratchpadWidget();
  }

  window.addEventListener('DOMContentLoaded', init);
})();
