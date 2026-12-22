// Durable Object SQLite (tương thích Cloudflare Workers Free Plan qua new_sqlite_classes)
// Quản lý 1 phòng đấu Kahoot Live thời gian thực với mã PIN 6 số & WebSocket Hibernation

import { DurableObject } from 'cloudflare:workers';

function parseNum(raw) {
  const clean = String(raw ?? '').trim().replace(/,/g, '.').replace(/\s+/g, '');
  if (!clean) return null;
  const n = Number(clean);
  return Number.isNaN(n) ? null : n;
}

function sanitizeQuestion(q) {
  if (!q) return null;
  const base = {
    id: q.id,
    topic: q.topic,
    type: q.type,
    difficulty: q.difficulty,
    question: q.question,
    svg: q.svg || null,
    unit: q.unit || ''
  };
  if (q.type === 'mcq') {
    base.options = Array.isArray(q.options) ? q.options : [];
  } else if (q.type === 'tf4') {
    base.statements = (Array.isArray(q.statements) ? q.statements : []).map(s => ({ text: s.text }));
  }
  return base;
}

function buildRevealPayload(q) {
  if (!q) return null;
  const out = {
    type: q.type,
    steps: Array.isArray(q.steps) ? q.steps : [],
    trap: q.trap || '',
    unit: q.unit || ''
  };
  if (q.type === 'mcq') {
    out.correct = q.correct;
    out.correctText = (q.options || [])[q.correct] || '';
  } else if (q.type === 'tf4') {
    out.statements = (q.statements || []).map(s => ({ text: s.text, correct: Boolean(s.correct) }));
  } else {
    out.answer = q.answer;
  }
  return out;
}

function evaluateLiveAnswer(q, payload) {
  if (!q) return { status: 'wrong', ratio: 0, rightCnt: 0 };
  if (q.type === 'mcq') {
    const ok = Number(payload?.choice) === Number(q.correct);
    return { status: ok ? 'correct' : 'wrong', ratio: ok ? 1 : 0, rightCnt: ok ? 1 : 0 };
  }
  if (q.type === 'input') {
    const val = parseNum(payload?.value);
    const ok = val !== null && Math.abs(val - Number(q.answer)) <= 0.011;
    return { status: ok ? 'correct' : 'wrong', ratio: ok ? 1 : 0, rightCnt: ok ? 1 : 0 };
  }
  const arr = Array.isArray(payload?.choices) ? payload.choices : [];
  let right = 0;
  (q.statements || []).forEach((st, i) => {
    if (Boolean(arr[i]) === Boolean(st.correct) && typeof arr[i] === 'boolean') right++;
  });
  if (right === 4) return { status: 'correct', ratio: 1, rightCnt: 4 };
  if (right === 3) return { status: 'partial', ratio: 0.5, rightCnt: 3 };
  return { status: 'wrong', ratio: 0, rightCnt: right };
}

export class QuizRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_kv (
          k TEXT PRIMARY KEY,
          v TEXT NOT NULL
        )
      `);
    });
  }

  loadState() {
    const rows = this.ctx.storage.sql.exec("SELECT v FROM room_kv WHERE k = 'state'").toArray();
    if (!rows.length) return null;
    try {
      return JSON.parse(rows[0].v);
    } catch {
      return null;
    }
  }

  saveState(state) {
    this.ctx.storage.sql.exec(
      "INSERT INTO room_kv (k, v) VALUES ('state', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      JSON.stringify(state)
    );
  }

  sortedLeaderboard(state) {
    return Object.values(state.players || {})
      .sort((a, b) => (b.score - a.score) || (b.correctCount - a.correctCount))
      .map((p, idx) => ({
        rank: idx + 1,
        userId: p.userId,
        name: p.name,
        score: p.score,
        streak: p.streak,
        correctCount: p.correctCount,
        connected: Boolean(p.connected),
        lastEarned: p.lastEarned || 0,
        isHost: p.userId === state.hostId
      }));
  }

  connectedPlayersCount(state) {
    return Object.values(state.players || {}).filter(p => p.connected).length;
  }

  broadcast(msgObj) {
    const str = JSON.stringify(msgObj);
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(str);
      } catch {
        // Bỏ qua socket đã đóng
      }
    }
  }

  sendTo(ws, msgObj) {
    try {
      ws.send(JSON.stringify(msgObj));
    } catch {
      // Bỏ qua
    }
  }

  buildSnapshot(state, viewerId) {
    const q = (state.currentIndex >= 0 && state.currentIndex < state.questions.length)
      ? state.questions[state.currentIndex]
      : null;
    const myAns = state.answers?.[viewerId] || null;
    return {
      type: 'snapshot',
      pin: state.pin,
      phase: state.phase,
      hostId: state.hostId,
      hostName: state.hostName,
      isHost: viewerId === state.hostId,
      hostPlays: Boolean(state.hostPlays),
      timePerQ: state.timePerQ,
      currentIndex: state.currentIndex,
      totalQuestions: state.questions.length,
      questionStartTs: state.questionStartTs || 0,
      questionEndTs: state.questionEndTs || 0,
      serverNow: Date.now(),
      question: (state.phase === 'question' || state.phase === 'reveal') ? sanitizeQuestion(q) : null,
      reveal: state.phase === 'reveal' ? buildRevealPayload(q) : null,
      answeredCount: Object.keys(state.answers || {}).length,
      totalPlayers: Object.keys(state.players || {}).length,
      mySubmitted: Boolean(myAns),
      myResult: myAns,
      players: this.sortedLeaderboard(state)
    };
  }

  async revealCurrentQuestion(state) {
    if (!state || state.phase !== 'question') return;
    await this.ctx.storage.deleteAlarm();
    const q = state.questions[state.currentIndex];

    // Người không trả lời bị reset streak và earned = 0
    Object.values(state.players || {}).forEach(p => {
      if (!state.answers[p.userId]) {
        p.streak = 0;
        p.lastEarned = 0;
      }
    });

    state.phase = 'reveal';
    this.saveState(state);

    this.broadcast({
      type: 'reveal',
      currentIndex: state.currentIndex,
      totalQuestions: state.questions.length,
      reveal: buildRevealPayload(q),
      players: this.sortedLeaderboard(state),
      isLast: state.currentIndex + 1 >= state.questions.length
    });
  }

  async fetch(request) {
    const url = new URL(request.url);

    // 1. Khởi tạo phòng mới từ worker.js
    if (url.pathname === '/init' && request.method === 'POST') {
      const existing = this.loadState();
      if (existing && Date.now() - existing.createdAt < 4 * 3600 * 1000) {
        return new Response(JSON.stringify({ ok: false, error: 'PIN_EXISTS' }), {
          status: 409,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      const body = await request.json().catch(() => null);
      if (!body || !body.pin || !Array.isArray(body.questions) || body.questions.length < 1) {
        return new Response(JSON.stringify({ ok: false, error: 'INVALID_INIT' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      const state = {
        pin: String(body.pin),
        hostId: String(body.hostId),
        hostName: String(body.hostName || 'Chủ phòng').slice(0, 60),
        hostPlays: body.hostPlays !== false,
        timePerQ: Math.max(15, Math.min(120, Number(body.timePerQ) || 40)),
        questions: body.questions.slice(0, 25),
        phase: 'lobby',
        currentIndex: -1,
        questionStartTs: 0,
        questionEndTs: 0,
        players: {},
        answers: {},
        createdAt: Date.now()
      };
      this.saveState(state);
      return new Response(JSON.stringify({ ok: true, pin: state.pin }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 2. Kết nối WebSocket Hibernation
    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected WebSocket', { status: 426 });
      }
      const state = this.loadState();
      if (!state || !state.pin) {
        return new Response('Phòng đấu không tồn tại hoặc đã hết hạn.', { status: 404 });
      }

      const userId = String(request.headers.get('X-VL11-User-Id') || '');
      let name = 'Thí sinh';
      try {
        name = decodeURIComponent(request.headers.get('X-VL11-User-Name') || '') || 'Thí sinh';
      } catch {
        name = 'Thí sinh';
      }
      if (!userId) {
        return new Response('Unauthorized', { status: 401 });
      }

      const isHost = userId === state.hostId;
      const canPlay = !isHost || state.hostPlays;
      if (canPlay) {
        if (!state.players[userId]) {
          state.players[userId] = {
            userId,
            name: name.slice(0, 40),
            score: 0,
            streak: 0,
            correctCount: 0,
            lastEarned: 0,
            connected: true
          };
        } else {
          state.players[userId].name = name.slice(0, 40);
          state.players[userId].connected = true;
        }
        this.saveState(state);
      }

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      server.serializeAttachment({ userId, name: name.slice(0, 40), isHost, canPlay });

      this.sendTo(server, this.buildSnapshot(state, userId));
      this.broadcast({
        type: 'players',
        players: this.sortedLeaderboard(state),
        answeredCount: Object.keys(state.answers || {}).length,
        totalPlayers: Object.keys(state.players || {}).length
      });

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response('Not found', { status: 404 });
  }

  async webSocketMessage(ws, rawMessage) {
    let msg;
    try {
      msg = JSON.parse(typeof rawMessage === 'string' ? rawMessage : new TextDecoder().decode(rawMessage));
    } catch {
      return;
    }
    if (!msg || typeof msg.type !== 'string') return;
    if (msg.type === 'ping') {
      this.sendTo(ws, { type: 'pong' });
      return;
    }

    const att = ws.deserializeAttachment() || {};
    const userId = att.userId;
    const state = this.loadState();
    if (!state || !userId) return;

    const isHost = userId === state.hostId;

    // Chủ phòng bắt đầu / sang câu tiếp theo
    if ((msg.type === 'host_start' || msg.type === 'host_next') && isHost) {
      if (state.phase === 'question') return;
      const nextIdx = state.currentIndex + 1;
      if (nextIdx >= state.questions.length) {
        await this.ctx.storage.deleteAlarm();
        state.phase = 'finished';
        this.saveState(state);
        this.broadcast({
          type: 'finished',
          players: this.sortedLeaderboard(state),
          totalQuestions: state.questions.length
        });
        return;
      }

      const now = Date.now();
      state.currentIndex = nextIdx;
      state.phase = 'question';
      state.answers = {};
      state.questionStartTs = now;
      state.questionEndTs = now + state.timePerQ * 1000;
      Object.values(state.players || {}).forEach(p => { p.lastEarned = 0; });
      this.saveState(state);
      await this.ctx.storage.setAlarm(state.questionEndTs);

      this.broadcast({
        type: 'question',
        currentIndex: state.currentIndex,
        totalQuestions: state.questions.length,
        questionStartTs: state.questionStartTs,
        questionEndTs: state.questionEndTs,
        serverNow: now,
        timePerQ: state.timePerQ,
        question: sanitizeQuestion(state.questions[nextIdx]),
        answeredCount: 0,
        totalPlayers: Object.keys(state.players || {}).length
      });
      return;
    }

    // Chủ phòng mở đáp án sớm
    if (msg.type === 'host_reveal' && isHost && state.phase === 'question') {
      await this.revealCurrentQuestion(state);
      return;
    }

    // Thí sinh nộp câu trả lời
    if (msg.type === 'submit_answer' && state.phase === 'question') {
      const player = state.players[userId];
      if (!player || state.answers[userId]) return;

      const q = state.questions[state.currentIndex];
      const evalRes = evaluateLiveAnswer(q, msg);
      const now = Date.now();
      const totalMs = Math.max(1000, state.timePerQ * 1000);
      const remainRatio = Math.max(0, Math.min(1, (state.questionEndTs - now) / totalMs));

      let earned = 0;
      if (evalRes.status === 'correct') {
        player.streak = (player.streak || 0) + 1;
        player.correctCount = (player.correctCount || 0) + 1;
        const base = q.difficulty === 'Cực hạn' ? 1200 : 1000;
        const speedBonus = Math.round(500 * remainRatio);
        const streakBonus = Math.min(Math.max(player.streak - 1, 0), 5) * 150;
        earned = base + speedBonus + streakBonus;
        player.score += earned;
      } else if (evalRes.status === 'partial') {
        player.streak = 0;
        earned = Math.round((1000 + Math.round(500 * remainRatio)) * 0.5);
        player.score += earned;
      } else {
        player.streak = 0;
      }
      player.lastEarned = earned;

      state.answers[userId] = {
        status: evalRes.status,
        rightCnt: evalRes.rightCnt,
        earned,
        ts: now
      };
      this.saveState(state);

      this.sendTo(ws, {
        type: 'answer_ack',
        status: evalRes.status,
        earned,
        score: player.score,
        streak: player.streak
      });

      const answeredCount = Object.keys(state.answers).length;
      const connectedCount = Math.max(1, this.connectedPlayersCount(state));
      this.broadcast({
        type: 'progress',
        answeredCount,
        totalPlayers: Object.keys(state.players || {}).length,
        connectedPlayers: connectedCount
      });

      // Nếu tất cả thí sinh đang kết nối đều đã nộp thì tự mở đáp án ngay!
      const allConnectedAnswered = Object.values(state.players || {})
        .filter(p => p.connected)
        .every(p => Boolean(state.answers[p.userId]));
      if (allConnectedAnswered && connectedCount > 0) {
        await this.revealCurrentQuestion(state);
      }
    }
  }

  async alarm() {
    const state = this.loadState();
    if (state && state.phase === 'question') {
      await this.revealCurrentQuestion(state);
    }
  }

  async handleDisconnect(ws) {
    const att = ws.deserializeAttachment() || {};
    if (!att.userId) return;
    const state = this.loadState();
    if (!state || !state.players[att.userId]) return;

    // Kiểm tra xem user còn socket nào khác mở không
    const stillOpen = this.ctx.getWebSockets().some(other => {
      if (other === ws) return false;
      const oAtt = other.deserializeAttachment() || {};
      return oAtt.userId === att.userId;
    });
    if (!stillOpen) {
      state.players[att.userId].connected = false;
      this.saveState(state);
      this.broadcast({
        type: 'players',
        players: this.sortedLeaderboard(state),
        answeredCount: Object.keys(state.answers || {}).length,
        totalPlayers: Object.keys(state.players || {}).length
      });
    }
  }

  async webSocketClose(ws) {
    await this.handleDisconnect(ws);
  }

  async webSocketError(ws) {
    await this.handleDisconnect(ws);
  }
}
