// Cloudflare Worker: Full-stack backend & Auth Guard cho PHYSICHOOT 11 & PHYSILAB 11
// Tự động tạo schema D1 (7 bảng) + seed tài khoản admin mặc định (admin / admin123456)
export { QuizRoom } from './quiz-room.js';

const SESSION_COOKIE = 'vl11_session';
const SESSION_MAX_AGE_SEC = 14 * 24 * 3600; // 14 ngày
const PBKDF2_ITERS = 100000;

const PUBLIC_EXACT = new Set([
  '/login.html',
  '/auth-client.js',
  '/sound.js',
  '/favicon.ico',
  '/styles.css',
  '/study.css',
  '/manifest.json',
  '/sw.js',
  '/pwa-client.js',
  '/icon-192.png',
  '/icon-512.png'
]);

const PROTECTED_PAGES = new Set(['/', '/index.html', '/study.html', '/live.html', '/admin.html']);
const PROTECTED_ASSETS = new Set([
  '/questions.js',
  '/practice-bank.js',
  '/study-curriculum.js',
  '/exams-data.js',
  '/exam-generator.js',
  '/smart-tools.js',
  '/app.js',
  '/study.js',
  '/live.js',
  '/admin.js'
]);

let schemaReady = false;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

function bytesToHex(bytes) {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPassword(password, saltBytes = null) {
  const salt = saltBytes || crypto.getRandomValues(new Uint8Array(16));
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERS, hash: 'SHA-256' },
    key,
    256
  );
  return `${bytesToHex(salt)}:${bytesToHex(new Uint8Array(bits))}`;
}

async function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [saltHex, hashHex] = storedHash.split(':');
  if (!saltHex || !hashHex) return false;
  const computed = await hashPassword(password, hexToBytes(saltHex));
  const computedHex = computed.split(':')[1];
  return timingSafeEqualHex(computedHex, hashHex);
}

function randomToken(byteLen = 32) {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(byteLen)));
}

function parseCookies(headerVal) {
  const map = {};
  if (!headerVal) return map;
  headerVal.split(';').forEach(pair => {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      map[k] = decodeURIComponent(v);
    }
  });
  return map;
}

function buildSessionCookie(token, isHttps, maxAge = SESSION_MAX_AGE_SEC) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAge}`
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

function sanitizeUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    display_name: row.display_name,
    role: row.role,
    active: row.active,
    created_at: row.created_at
  };
}

function isValidHttpUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      display_name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      active INTEGER NOT NULL DEFAULT 1,
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tag TEXT NOT NULL DEFAULT 'Thông báo',
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS materials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      topic TEXT NOT NULL DEFAULT 'general',
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      url TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'PDF',
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS custom_questions (
      id TEXT PRIMARY KEY,
      topic TEXT NOT NULL,
      category TEXT NOT NULL,
      type TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      payload TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS user_scores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      mode TEXT NOT NULL,
      label TEXT NOT NULL,
      score REAL NOT NULL,
      accuracy INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS user_state (
      user_id INTEGER PRIMARY KEY,
      data_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    )`)
  ]);

  // Seed admin mặc định khi bảng users đang rỗng
  const countRow = await db.prepare('SELECT COUNT(*) AS cnt FROM users').first();
  if (!countRow || Number(countRow.cnt) === 0) {
    const adminHash = await hashPassword('admin123456');
    await db.prepare(
      'INSERT INTO users (username, display_name, password_hash, role, active, created_at) VALUES (?, ?, ?, ?, 1, ?)'
    ).bind('admin', 'Quản trị viên', adminHash, 'admin', Date.now()).run();
  }

  // Seed 1 thông báo mẫu khi bảng announcements đang rỗng
  const annCount = await db.prepare('SELECT COUNT(*) AS cnt FROM announcements').first();
  if (!annCount || Number(annCount.cnt) === 0) {
    await db.prepare(
      'INSERT INTO announcements (tag, title, content, created_at) VALUES (?, ?, ?, ?)'
    ).bind(
      'Cả lớp',
      'Chào mừng đến với Hệ thống Ôn Tập Vật Lí 11 HK1',
      'Hãy học chắc 6 chủ đề ở mục Học & Ôn, luyện đề hỗn hợp, chinh phục 4 cấp đề thi thử và vào Đấu Trường Kahoot để leo Bảng Vàng! Admin có thể chỉnh sửa thông báo, thêm tài liệu và cấp tài khoản ngay trong trang Quản trị.',
      Date.now()
    ).run();
  }

  schemaReady = true;
}

async function getSessionUser(request, db) {
  const cookies = parseCookies(request.headers.get('Cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;

  const row = await db.prepare(`
    SELECT u.id, u.username, u.display_name, u.role, u.active, u.created_at, s.expires_at
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ?
  `).bind(token).first();

  if (!row) return null;
  if (Number(row.active) !== 1 || Number(row.expires_at) < Date.now()) {
    await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    return null;
  }
  return { user: sanitizeUser(row), token };
}

async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function logEvent(level, event, detail = {}) {
  console.log(JSON.stringify({ level, event, ts: Date.now(), ...detail }));
}

async function handleApi(request, env, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const isHttps = url.protocol === 'https:';
  const db = env.DB;

  if (path === '/api/health' && method === 'GET') {
    return json({ ok: true, dbBound: Boolean(db) });
  }

  if (!db) {
    return json({
      ok: false,
      error: 'Chưa gắn D1 Database (tên biến binding: DB). Vui lòng xem hướng dẫn trên trang đăng nhập.',
      dbBound: false
    }, 503);
  }

  await ensureSchema(db);

  // ---- AUTH ----
  if (path === '/api/auth/me' && method === 'GET') {
    const sess = await getSessionUser(request, db);
    return json({ ok: true, dbBound: true, user: sess ? sess.user : null });
  }

  if (path === '/api/auth/login' && method === 'POST') {
    const body = await readJsonBody(request);
    const username = String(body?.username || '').trim().toLowerCase();
    const password = String(body?.password || '');
    if (!username || !password) {
      return json({ ok: false, error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.' }, 400);
    }

    const row = await db.prepare(
      'SELECT id, username, display_name, password_hash, role, active, created_at FROM users WHERE lower(username) = ?'
    ).bind(username).first();

    if (!row || Number(row.active) !== 1) {
      logEvent('warn', 'auth_login_failed', { username, reason: 'not_found_or_inactive' });
      return json({ ok: false, error: 'Tên đăng nhập không tồn tại hoặc tài khoản đã bị khóa.' }, 401);
    }

    const valid = await verifyPassword(password, row.password_hash);
    if (!valid) {
      logEvent('warn', 'auth_login_failed', { username, reason: 'wrong_password' });
      return json({ ok: false, error: 'Mật khẩu chưa chính xác. Vui lòng thử lại!' }, 401);
    }

    const token = randomToken(32);
    const expiresAt = Date.now() + SESSION_MAX_AGE_SEC * 1000;
    await db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)')
      .bind(token, row.id, expiresAt).run();

    logEvent('info', 'auth_login_success', { userId: row.id, username: row.username, role: row.role });
    return json(
      { ok: true, user: sanitizeUser(row) },
      200,
      { 'Set-Cookie': buildSessionCookie(token, isHttps) }
    );
  }

  if (path === '/api/auth/logout' && method === 'POST') {
    const cookies = parseCookies(request.headers.get('Cookie'));
    const token = cookies[SESSION_COOKIE];
    if (token) {
      await db.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    }
    return json({ ok: true }, 200, { 'Set-Cookie': buildSessionCookie('', isHttps, 0) });
  }

  // Các API còn lại bắt buộc đăng nhập
  const sess = await getSessionUser(request, db);
  if (!sess) {
    return json({ ok: false, error: 'Bạn chưa đăng nhập hoặc phiên đã hết hạn.' }, 401);
  }
  const user = sess.user;

  if (path === '/api/auth/change-password' && method === 'POST') {
    const body = await readJsonBody(request);
    const oldPassword = String(body?.oldPassword || '');
    const newPassword = String(body?.newPassword || '');
    if (newPassword.length < 6) {
      return json({ ok: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' }, 400);
    }
    const row = await db.prepare('SELECT password_hash FROM users WHERE id = ?').bind(user.id).first();
    const ok = await verifyPassword(oldPassword, row?.password_hash);
    if (!ok) {
      return json({ ok: false, error: 'Mật khẩu hiện tại không đúng.' }, 400);
    }
    const newHash = await hashPassword(newPassword);
    await db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(newHash, user.id).run();
    logEvent('info', 'auth_password_changed', { userId: user.id });
    return json({ ok: true, message: 'Đổi mật khẩu thành công!' });
  }

  // ---- BOOTSTRAP & USER DATA ----
  if (path === '/api/bootstrap' && method === 'GET') {
    const [annRes, matRes, qRes, lbRes, stateRow] = await Promise.all([
      db.prepare('SELECT id, tag, title, content, created_at FROM announcements ORDER BY created_at DESC LIMIT 30').all(),
      db.prepare('SELECT id, topic, title, description, url, kind, created_at FROM materials ORDER BY created_at DESC LIMIT 60').all(),
      db.prepare('SELECT id, topic, category, type, difficulty, payload, created_at FROM custom_questions ORDER BY created_at DESC').all(),
      db.prepare(`
        SELECT s.id, s.mode, s.label, s.score, s.accuracy, s.created_at, u.display_name, u.username
        FROM user_scores s
        JOIN users u ON u.id = s.user_id
        ORDER BY s.score DESC, s.created_at DESC
        LIMIT 30
      `).all(),
      db.prepare('SELECT data_json FROM user_state WHERE user_id = ?').bind(user.id).first()
    ]);

    const customQuestions = (qRes.results || []).map(r => {
      try {
        const parsed = JSON.parse(r.payload);
        return { ...parsed, id: r.id, topic: r.topic, category: r.category, type: r.type, difficulty: r.difficulty, isCustom: true };
      } catch {
        return null;
      }
    }).filter(Boolean);

    let userState = null;
    if (stateRow?.data_json) {
      try { userState = JSON.parse(stateRow.data_json); } catch { userState = null; }
    }

    return json({
      ok: true,
      user,
      announcements: annRes.results || [],
      materials: matRes.results || [],
      customQuestions,
      leaderboard: lbRes.results || [],
      userState
    });
  }

  if (path === '/api/scores' && method === 'POST') {
    const body = await readJsonBody(request);
    const mode = body?.mode === 'exam' ? 'exam' : 'kahoot';
    const label = String(body?.label || '').slice(0, 120) || (mode === 'exam' ? 'Đề thi thử' : 'Đấu trường Kahoot');
    const score = Number(body?.score);
    const accuracy = Math.max(0, Math.min(100, Math.round(Number(body?.accuracy) || 0)));
    if (Number.isNaN(score) || score < 0) {
      return json({ ok: false, error: 'Điểm không hợp lệ.' }, 400);
    }
    await db.prepare(
      'INSERT INTO user_scores (user_id, mode, label, score, accuracy, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(user.id, mode, label, score, accuracy, Date.now()).run();
    return json({ ok: true });
  }

  if (path === '/api/state' && method === 'POST') {
    const body = await readJsonBody(request);
    const sm2Obj = (body?.sm2 && typeof body.sm2 === 'object' && !Array.isArray(body.sm2))
      ? Object.fromEntries(Object.entries(body.sm2).slice(0, 250))
      : {};
    const topicStatsObj = (body?.topicStats && typeof body.topicStats === 'object' && !Array.isArray(body.topicStats))
      ? Object.fromEntries(Object.entries(body.topicStats).slice(0, 12))
      : {};
    const payload = {
      mastered: Array.isArray(body?.mastered) ? body.mastered.slice(0, 20) : [],
      wrong: Array.isArray(body?.wrong) ? body.wrong.slice(0, 300) : [],
      bookmarks: Array.isArray(body?.bookmarks) ? body.bookmarks.slice(0, 300) : [],
      examHistory: Array.isArray(body?.examHistory) ? body.examHistory.slice(0, 40) : [],
      leaderboardLocal: Array.isArray(body?.leaderboardLocal) ? body.leaderboardLocal.slice(0, 20) : [],
      sm2: sm2Obj,
      topicStats: topicStatsObj
    };
    const serialized = JSON.stringify(payload);
    if (serialized.length > 120000) {
      return json({ ok: false, error: 'Dữ liệu đồng bộ vượt quá giới hạn.' }, 413);
    }
    await db.prepare(`
      INSERT INTO user_state (user_id, data_json, updated_at)
      VALUES (?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at
    `).bind(user.id, serialized, Date.now()).run();
    return json({ ok: true });
  }

  // ---- LIVE MULTIPLAYER ROOMS (Durable Objects SQLite) ----
  if (path === '/api/live/create' && method === 'POST') {
    if (!env.QUIZ_ROOM) {
      return json({ ok: false, error: 'Chưa cấu hình Durable Object QUIZ_ROOM.' }, 503);
    }
    const body = await readJsonBody(request);
    const questions = Array.isArray(body?.questions) ? body.questions.slice(0, 25) : [];
    if (questions.length < 3) {
      return json({ ok: false, error: 'Phòng đấu cần tối thiểu 3 câu hỏi.' }, 400);
    }
    const timePerQ = Math.max(15, Math.min(120, Number(body?.timePerQ) || 40));
    const hostPlays = body?.hostPlays !== false;

    for (let attempt = 0; attempt < 5; attempt++) {
      const randBytes = crypto.getRandomValues(new Uint32Array(1));
      const pin = String(100000 + (randBytes[0] % 900000));
      const stub = env.QUIZ_ROOM.get(env.QUIZ_ROOM.idFromName(`room-${pin}`));
      const initRes = await stub.fetch('https://room/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin,
          hostId: String(user.id),
          hostName: user.display_name || user.username,
          hostPlays,
          timePerQ,
          questions
        })
      });
      if (initRes.ok) {
        logEvent('info', 'live_room_created', { pin, hostId: user.id, qCount: questions.length });
        return json({ ok: true, pin });
      }
      if (initRes.status !== 409) {
        return json({ ok: false, error: 'Không thể khởi tạo phòng đấu.' }, 500);
      }
    }
    return json({ ok: false, error: 'Không tạo được mã PIN trống, vui lòng thử lại.' }, 503);
  }

  if (path === '/api/live/ws' && method === 'GET') {
    if (!env.QUIZ_ROOM) {
      return new Response('QUIZ_ROOM not bound', { status: 503 });
    }
    const pin = String(url.searchParams.get('pin') || '').trim();
    if (!/^\d{6}$/.test(pin)) {
      return new Response('Mã PIN không hợp lệ (cần đúng 6 chữ số).', { status: 400 });
    }
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected WebSocket', { status: 426 });
    }
    const fwdHeaders = new Headers();
    fwdHeaders.set('Upgrade', 'websocket');
    fwdHeaders.set('Connection', 'Upgrade');
    fwdHeaders.set('X-VL11-User-Id', String(user.id));
    fwdHeaders.set('X-VL11-User-Name', encodeURIComponent(user.display_name || user.username || 'Thí sinh'));
    fwdHeaders.set('X-VL11-User-Role', String(user.role || 'student'));
    const stub = env.QUIZ_ROOM.get(env.QUIZ_ROOM.idFromName(`room-${pin}`));
    return stub.fetch(new Request('https://room/ws', { method: 'GET', headers: fwdHeaders }));
  }

  // ---- ADMIN APIS ----
  if (path.startsWith('/api/admin/')) {
    if (user.role !== 'admin') {
      return json({ ok: false, error: 'Chỉ tài khoản Admin mới có quyền thực hiện thao tác này.' }, 403);
    }

    // Users CRUD
    if (path === '/api/admin/users' && method === 'GET') {
      const res = await db.prepare(
        'SELECT id, username, display_name, role, active, created_at FROM users ORDER BY created_at ASC'
      ).all();
      return json({ ok: true, users: res.results || [] });
    }

    if (path === '/api/admin/users' && method === 'POST') {
      const body = await readJsonBody(request);
      const username = String(body?.username || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
      const displayName = String(body?.display_name || '').trim().slice(0, 60);
      const password = String(body?.password || '');
      const role = body?.role === 'admin' ? 'admin' : 'student';

      if (username.length < 3 || username.length > 32) {
        return json({ ok: false, error: 'Tên đăng nhập gồm 3–32 ký tự (chữ thường, số, dấu . _ -).' }, 400);
      }
      if (!displayName) {
        return json({ ok: false, error: 'Vui lòng nhập tên hiển thị của học sinh/bạn bè.' }, 400);
      }
      if (password.length < 6) {
        return json({ ok: false, error: 'Mật khẩu tối thiểu 6 ký tự.' }, 400);
      }

      const exists = await db.prepare('SELECT id FROM users WHERE lower(username) = ?').bind(username).first();
      if (exists) {
        return json({ ok: false, error: `Tên đăng nhập "${username}" đã tồn tại!` }, 409);
      }

      const pwHash = await hashPassword(password);
      const ins = await db.prepare(
        'INSERT INTO users (username, display_name, password_hash, role, active, created_at) VALUES (?, ?, ?, ?, 1, ?)'
      ).bind(username, displayName, pwHash, role, Date.now()).run();
      logEvent('info', 'admin_create_user', { adminId: user.id, username, role });
      return json({ ok: true, id: ins.meta?.last_row_id });
    }

    const userMatch = path.match(/^\/api\/admin\/users\/(\d+)$/);
    if (userMatch) {
      const targetId = Number(userMatch[1]);
      if (method === 'PATCH') {
        const body = await readJsonBody(request);
        const target = await db.prepare('SELECT id, role FROM users WHERE id = ?').bind(targetId).first();
        if (!target) return json({ ok: false, error: 'Không tìm thấy tài khoản.' }, 404);

        if (typeof body?.active === 'boolean') {
          if (targetId === user.id && !body.active) {
            return json({ ok: false, error: 'Không thể tự khóa tài khoản Admin đang đăng nhập.' }, 400);
          }
          await db.prepare('UPDATE users SET active = ? WHERE id = ?').bind(body.active ? 1 : 0, targetId).run();
          if (!body.active) {
            await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(targetId).run();
          }
        }
        if (typeof body?.display_name === 'string' && body.display_name.trim()) {
          await db.prepare('UPDATE users SET display_name = ? WHERE id = ?')
            .bind(body.display_name.trim().slice(0, 60), targetId).run();
        }
        if (body?.role === 'admin' || body?.role === 'student') {
          if (targetId === user.id && body.role !== 'admin') {
            return json({ ok: false, error: 'Không thể tự hạ quyền Admin của chính mình.' }, 400);
          }
          await db.prepare('UPDATE users SET role = ? WHERE id = ?').bind(body.role, targetId).run();
        }
        if (typeof body?.password === 'string' && body.password.length >= 6) {
          const newHash = await hashPassword(body.password);
          await db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(newHash, targetId).run();
          await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(targetId).run();
        }
        return json({ ok: true });
      }
      if (method === 'DELETE') {
        if (targetId === user.id) {
          return json({ ok: false, error: 'Không thể tự xóa tài khoản Admin đang đăng nhập.' }, 400);
        }
        await db.batch([
          db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(targetId),
          db.prepare('DELETE FROM user_scores WHERE user_id = ?').bind(targetId),
          db.prepare('DELETE FROM user_state WHERE user_id = ?').bind(targetId),
          db.prepare('DELETE FROM users WHERE id = ?').bind(targetId)
        ]);
        return json({ ok: true });
      }
    }

    // Announcements CRUD
    if (path === '/api/admin/announcements' && method === 'POST') {
      const body = await readJsonBody(request);
      const tag = String(body?.tag || 'Thông báo').trim().slice(0, 30) || 'Thông báo';
      const title = String(body?.title || '').trim().slice(0, 140);
      const content = String(body?.content || '').trim().slice(0, 2000);
      if (!title || !content) {
        return json({ ok: false, error: 'Vui lòng nhập tiêu đề và nội dung thông báo.' }, 400);
      }
      await db.prepare('INSERT INTO announcements (tag, title, content, created_at) VALUES (?, ?, ?, ?)')
        .bind(tag, title, content, Date.now()).run();
      return json({ ok: true });
    }
    const annMatch = path.match(/^\/api\/admin\/announcements\/(\d+)$/);
    if (annMatch && method === 'DELETE') {
      await db.prepare('DELETE FROM announcements WHERE id = ?').bind(Number(annMatch[1])).run();
      return json({ ok: true });
    }

    // Materials CRUD
    if (path === '/api/admin/materials' && method === 'POST') {
      const body = await readJsonBody(request);
      const topic = String(body?.topic || 'general').trim().slice(0, 30);
      const title = String(body?.title || '').trim().slice(0, 160);
      const description = String(body?.description || '').trim().slice(0, 500);
      const urlVal = String(body?.url || '').trim();
      const kind = String(body?.kind || 'PDF').trim().slice(0, 20);
      if (!title || !isValidHttpUrl(urlVal)) {
        return json({ ok: false, error: 'Vui lòng nhập tiêu đề và đường link hợp lệ (bắt đầu bằng https:// hoặc http://).' }, 400);
      }
      await db.prepare(
        'INSERT INTO materials (topic, title, description, url, kind, created_at) VALUES (?, ?, ?, ?, ?, ?)'
      ).bind(topic, title, description, urlVal, kind, Date.now()).run();
      return json({ ok: true });
    }
    const matMatch = path.match(/^\/api\/admin\/materials\/(\d+)$/);
    if (matMatch && method === 'DELETE') {
      await db.prepare('DELETE FROM materials WHERE id = ?').bind(Number(matMatch[1])).run();
      return json({ ok: true });
    }

    // Custom Questions CRUD
    if (path === '/api/admin/questions' && method === 'POST') {
      const body = await readJsonBody(request);
      const validTopics = ['oscillation', 'waves', 'em', 'interf_mech', 'young', 'standing'];
      const topic = validTopics.includes(body?.topic) ? body.topic : 'oscillation';
      const category = body?.category === 'theory' ? 'theory' : 'formula';
      const type = ['mcq', 'tf4', 'input'].includes(body?.type) ? body.type : 'mcq';
      const difficulty = ['Nền tảng', 'Thông hiểu', 'Vận dụng', 'Siêu khó', 'Cực hạn'].includes(body?.difficulty)
        ? body.difficulty : 'Vận dụng';
      const question = String(body?.question || '').trim();
      const steps = Array.isArray(body?.steps) ? body.steps.map(s => String(s).trim()).filter(Boolean) : [];
      const trap = String(body?.trap || '').trim();
      const hint = String(body?.hint || '').trim();
      const time = Math.max(20, Math.min(180, Number(body?.time) || 60));

      if (!question) {
        return json({ ok: false, error: 'Vui lòng nhập nội dung câu hỏi.' }, 400);
      }

      const payload = { question, steps, trap, hint, time };
      if (type === 'mcq') {
        if (!Array.isArray(body?.options) || body.options.length !== 4 || body.options.some(o => !String(o).trim())) {
          return json({ ok: false, error: 'Câu trắc nghiệm cần đủ 4 đáp án A, B, C, D.' }, 400);
        }
        payload.options = body.options.map(o => String(o).trim());
        payload.correct = Math.max(0, Math.min(3, Number(body?.correct) || 0));
      } else if (type === 'tf4') {
        if (!Array.isArray(body?.statements) || body.statements.length !== 4) {
          return json({ ok: false, error: 'Câu Đúng/Sai cần đủ 4 mệnh đề a, b, c, d.' }, 400);
        }
        payload.statements = body.statements.map(st => ({
          text: String(st?.text || '').trim(),
          correct: Boolean(st?.correct)
        }));
      } else {
        const ans = Number(String(body?.answer ?? '').replace(',', '.'));
        if (Number.isNaN(ans)) {
          return json({ ok: false, error: 'Đáp số trả lời ngắn phải là một con số hợp lệ.' }, 400);
        }
        payload.answer = ans;
        payload.unit = String(body?.unit || '').trim().slice(0, 20);
      }

      const id = `C${Date.now().toString(36).toUpperCase()}`;
      await db.prepare(
        'INSERT INTO custom_questions (id, topic, category, type, difficulty, payload, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      ).bind(id, topic, category, type, difficulty, JSON.stringify(payload), Date.now()).run();
      return json({ ok: true, id });
    }
    const qMatch = path.match(/^\/api\/admin\/questions\/([A-Za-z0-9_-]+)$/);
    if (qMatch && method === 'DELETE') {
      await db.prepare('DELETE FROM custom_questions WHERE id = ?').bind(qMatch[1]).run();
      return json({ ok: true });
    }

    // Clear scores
    if (path === '/api/admin/scores' && method === 'DELETE') {
      await db.prepare('DELETE FROM user_scores').run();
      return json({ ok: true });
    }
  }

  return json({ ok: false, error: 'API không tồn tại.' }, 404);
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;

      // 1. API routes
      if (path.startsWith('/api/')) {
        return await handleApi(request, env, url);
      }

      // 2. Public static assets
      if (PUBLIC_EXACT.has(path)) {
        return env.ASSETS.fetch(request);
      }

      // 3. Mandatory auth guard for protected pages & assets
      if (PROTECTED_PAGES.has(path) || PROTECTED_ASSETS.has(path)) {
        if (!env.DB) {
          if (PROTECTED_PAGES.has(path)) {
            return Response.redirect(new URL('/login.html?setup=db', url), 302);
          }
          return new Response('D1 Database not bound (DB)', { status: 503 });
        }

        await ensureSchema(env.DB);
        const sess = await getSessionUser(request, env.DB);

        if (!sess) {
          if (PROTECTED_PAGES.has(path)) {
            const nextParam = path !== '/' ? `?next=${encodeURIComponent(path)}` : '';
            return Response.redirect(new URL(`/login.html${nextParam}`, url), 302);
          }
          return new Response('Unauthorized', { status: 401 });
        }

        if ((path === '/admin.html' || path === '/admin.js') && sess.user.role !== 'admin') {
          if (path === '/admin.html') {
            return Response.redirect(new URL('/study.html', url), 302);
          }
          return new Response('Forbidden', { status: 403 });
        }

        const assetRes = await env.ASSETS.fetch(request);
        const headers = new Headers(assetRes.headers);
        headers.set('Cache-Control', 'private, no-store');
        return new Response(assetRes.body, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers
        });
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      logEvent('error', 'worker_unhandled_error', { message: String(err?.message || err) });
      return json({ ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại.' }, 500);
    }
  }
};
