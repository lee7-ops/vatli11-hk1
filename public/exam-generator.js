// Thuật toán sinh câu hỏi tham số hóa vô hạn & ghép đề thi thử thích ứng thông minh
// Bao phủ 6 chủ đề Vật Lí 11 HK1 với 19 mẫu bài toán tính toán suy ngược nghiệm đẹp + 6 mẫu Đúng/Sai 4 ý tình huống
(() => {
  const SEEN_KEY = 'physichoot11_seen_ids_v1';
  const WRONG_KEY = 'physichoot11_wrong_bank_v1';
  const TOPIC_IDS = ['oscillation', 'waves', 'em', 'interf_mech', 'young', 'standing'];
  let seq = 0;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function fmtNum(n, maxDec = 2) {
    const factor = Math.pow(10, maxDec);
    const r = Math.round(n * factor) / factor;
    if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
    return String(r).replace('.', ',');
  }

  function fmtTexNum(n, maxDec = 2) {
    return fmtNum(n, maxDec).replace(',', '{,}');
  }

  function genId(tag) {
    seq++;
    return `GEN_${tag}_${Date.now().toString(36)}_${seq}_${Math.floor(Math.random() * 900 + 100)}`;
  }

  function loadArr(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }

  function markSeen(ids) {
    const set = new Set(loadArr(SEEN_KEY));
    (ids || []).forEach(id => { if (id) set.add(id); });
    const list = Array.from(set).slice(-600);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  }

  function getSeenSet() {
    return new Set(loadArr(SEEN_KEY));
  }

  function getSeenCount() {
    return getSeenSet().size;
  }

  function buildUniqueMcqOptions(correctVal, candidateDistractors, formatFn, allowNonPositive = false) {
    const correctText = formatFn(correctVal);
    const chosen = [correctVal];
    const usedText = new Set([correctText]);

    const tryAdd = (val) => {
      if (chosen.length >= 4) return;
      if (!Number.isFinite(val)) return;
      if (!allowNonPositive && val <= 0) return;
      const txt = formatFn(val);
      if (!usedText.has(txt)) {
        chosen.push(val);
        usedText.add(txt);
      }
    };

    (candidateDistractors || []).forEach(d => tryAdd(d));

    const fallbackMultipliers = [0.5, 1.5, 2, 0.75, 1.25, 0.8, 1.2, 1.4, 0.6];
    for (const m of fallbackMultipliers) {
      tryAdd(round2(correctVal * m));
      if (chosen.length >= 4) break;
    }
    let step = 1;
    while (chosen.length < 4 && step < 20) {
      tryAdd(round2(correctVal + step));
      tryAdd(round2(correctVal - step));
      step++;
    }

    const correctItemText = correctText;
    const shuffled = shuffle(chosen.map(v => formatFn(v)));
    return {
      options: shuffled,
      correct: shuffled.indexOf(correctItemText)
    };
  }

  function buildUniqueTextOptions(correctText, distractors) {
    const used = new Set([correctText]);
    const list = [correctText];
    for (const d of distractors) {
      if (list.length >= 4) break;
      if (d && !used.has(d)) {
        used.add(d);
        list.push(d);
      }
    }
    const shuffled = shuffle(list);
    return { options: shuffled, correct: shuffled.indexOf(correctText) };
  }

  function makeNumericQ(base, ans, unit, distractorVals, formatFn, modeOverride = null) {
    const useType = modeOverride || (Math.random() < 0.62 ? 'mcq' : 'input');
    const q = {
      id: genId(base.tag),
      topic: base.topic,
      category: 'formula',
      difficulty: base.difficulty,
      time: base.time || 55,
      isGenerated: true,
      question: base.question,
      hint: base.hint,
      steps: base.steps,
      trap: base.trap
    };
    if (useType === 'input') {
      q.type = 'input';
      q.answer = round2(ans);
      q.unit = unit;
    } else {
      q.type = 'mcq';
      const opt = buildUniqueMcqOptions(round2(ans), distractorVals, formatFn);
      q.options = opt.options;
      q.correct = opt.correct;
    }
    return q;
  }

  function pickDifficulty(levelHint) {
    if (levelHint === 1) return pick(['Nền tảng', 'Thông hiểu']);
    if (levelHint === 2) return pick(['Thông hiểu', 'Vận dụng']);
    if (levelHint === 3) return pick(['Vận dụng', 'Siêu khó']);
    if (levelHint === 4) return pick(['Siêu khó', 'Cực hạn']);
    return 'Vận dụng';
  }

  // ==================== 19 MẪU TÍNH TOÁN THAM SỐ HÓA (6 CHỦ ĐỀ) ====================
  const CALC_TEMPLATES = [
    // 1. Dao động - Ngưỡng động năng khử ẩn (1/2)m*omega^2
    {
      id: 'osc_energy_threshold',
      topic: 'oscillation',
      levels: [2, 3, 4],
      build(mode) {
        const [n, d] = pick([[3, 2], [2, 1], [5, 3], [4, 3], [5, 2]]);
        const kMult = pick([1, 2, 3]);
        const x1 = d * kMult;
        const ans = n * kMult;
        const u = pick([2, 3, 4, 5]);
        const wt1 = u * d * d;
        const wt2 = u * n * n;
        const extra = pick([4, 6, 8, 10]);
        const wd2 = u * extra;
        const W = wt2 + wd2;
        const wd1 = W - wt1;
        const diff = n / d >= 2 ? 'Siêu khó' : 'Vận dụng';
        return makeNumericQ({
          tag: 'osce',
          topic: 'oscillation',
          difficulty: diff,
          time: 55,
          question: `Một con lắc lò xo dao động điều hòa với cơ năng $W = ${W}\\text{ mJ}$. Khi vật có li độ $x_1 = ${x1}\\text{ cm}$ thì động năng là $W_đ = ${wd1}\\text{ mJ}$. Để động năng của vật **không vượt quá** $${wd2}\\text{ mJ}$ thì độ lớn li độ $|x|$ tối thiểu phải bằng:`,
          hint: 'Tính $W_t = W - W_đ$ tại hai trạng thái rồi lập tỉ số $\\frac{W_{t2}}{W_{t1}} = \\frac{x_2^2}{x_1^2}$ để khử hằng số $\\frac{1}{2}k$.',
          steps: [
            `Tại $x_1 = ${x1}\\text{ cm}$: thế năng $W_{t1} = W - W_{đ1} = ${W} - ${wd1} = ${wt1}\\text{ mJ}$.`,
            `Để $W_đ \\le ${wd2}\\text{ mJ}$ thì thế năng $W_t = W - W_đ \\ge ${W} - ${wd2} = ${wt2}\\text{ mJ}$.`,
            `Lập tỉ số khử $k$: $\\frac{x^2}{x_1^2} = \\frac{W_t}{W_{t1}} \\ge \\frac{${wt2}}{${wt1}} = \\left(\\frac{${n}}{${d}}\\right)^2$.`,
            `Suy ra $|x|_{\\min} = ${x1}\\cdot\\frac{${n}}{${d}} = ${ans}\\text{ cm}$.`
          ],
          trap: 'Bẫy: quên lấy căn bậc hai khi giải $x^2/x_1^2$, hoặc lấy nhầm tỉ số động năng thay vì thế năng!'
        }, ans, 'cm', [round2(x1 * wt2 / wt1), round2(x1 * wd2 / wd1), round2(ans / 2), ans + 1], v => `$${fmtTexNum(v)}\\text{ cm}$`, mode);
      }
    },
    // 2. Dao động - Hệ độc lập thời gian bộ Pytago
    {
      id: 'osc_two_points_pyth',
      topic: 'oscillation',
      levels: [3, 4],
      build(mode) {
        const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const s = pick([1, 2]);
        const omega = pick([4, 5, 6, 8, 10]);
        const x1 = s * a;
        const v1 = omega * s * b;
        const x2 = s * b;
        const v2 = omega * s * a;
        const A = s * c;
        const variant = pick(['amp', 's15', 's25']);
        let qText, ans, steps;
        if (variant === 'amp') {
          qText = `Một chất điểm dao động điều hòa. Tại thời điểm $t_1$, vật có li độ $x_1 = ${x1}\\text{ cm}$ và tốc độ $v_1 = ${v1}\\text{ cm/s}$. Tại thời điểm $t_2$, vật có li độ $x_2 = ${x2}\\text{ cm}$ và tốc độ $v_2 = ${v2}\\text{ cm/s}$. Biên độ dao động $A$ của vật là:`;
          ans = A;
          steps = [
            `Áp dụng hệ thức độc lập: $A^2 = x_1^2 + \\frac{v_1^2}{\\omega^2} = x_2^2 + \\frac{v_2^2}{\\omega^2}$.`,
            `Trừ vế với vế: $\\omega^2 = \\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2} = \\frac{${v1}^2 - ${v2}^2}{${x2}^2 - ${x1}^2} = ${omega * omega} \\Rightarrow \\omega = ${omega}\\text{ rad/s}$.`,
            `Thay ngược lại: $A = \\sqrt{${x1}^2 + \\left(\\frac{${v1}}{${omega}}\\right)^2} = \\sqrt{${x1}^2 + ${s * b}^2} = ${A}\\text{ cm}$.`
          ];
        } else {
          const mult = variant === 's15' ? 1.5 : 2.5;
          const totalA = variant === 's15' ? 6 : 10;
          ans = totalA * A;
          qText = `Một chất điểm dao động điều hòa. Tại $t_1$: $x_1 = ${x1}\\text{ cm}$, $v_1 = ${v1}\\text{ cm/s}$; tại $t_2$: $x_2 = ${x2}\\text{ cm}$, $v_2 = ${v2}\\text{ cm/s}$. Quãng đường vật đi được trong khoảng thời gian $\\Delta t = ${fmtTexNum(mult)}T$ (với $T$ là chu kì) bằng:`;
          steps = [
            `Từ $x_1^2 + v_1^2/\\omega^2 = x_2^2 + v_2^2/\\omega^2 \\Rightarrow \\omega = ${omega}\\text{ rad/s}$.`,
            `Biên độ $A = \\sqrt{${x1}^2 + (${v1}/${omega})^2} = ${A}\\text{ cm}$.`,
            `Trong mỗi $0{,}5T$, vật **luôn** đi được quãng đường $2A$ bất kể vị trí ban đầu.`,
            `Vậy trong $${fmtTexNum(mult)}T$: $S = ${totalA}A = ${totalA}\\cdot ${A} = ${ans}\\text{ cm}$.`
          ];
        }
        return makeNumericQ({
          tag: 'oscp',
          topic: 'oscillation',
          difficulty: variant === 'amp' ? 'Siêu khó' : 'Cực hạn',
          time: 65,
          question: qText,
          hint: 'Dùng $A^2 = x^2 + v^2/\\omega^2$ tại hai thời điểm để khử $A$, tìm $\\omega$ trước!',
          steps,
          trap: 'Bẫy phổ biến: tính sai $\\omega$ do nhầm $x_2^2 - x_1^2$ thành $x_1^2 - x_2^2$, hoặc quên mỗi $T/2$ vật đi được đúng $2A$.'
        }, ans, 'cm', variant === 'amp' ? [x1 + x2, A * 2, s * b, Math.round(A * 1.4)] : [ans - 2 * A, ans + 2 * A, 4 * A, Math.round(ans / 2)], v => `$${fmtTexNum(v)}\\text{ cm}$`, mode);
      }
    },
    // 3. Dao động - Cách vị trí biên gần nhất đoạn d
    {
      id: 'osc_dist_from_extreme',
      topic: 'oscillation',
      levels: [1, 2],
      build(mode) {
        const k = pick([20, 40, 50, 60, 80, 100]);
        const A = pick([6, 8, 10, 12]);
        const d = pick([1, 2, 3].filter(v => v < A / 2));
        const x = A - d;
        const wd = round2(0.05 * k * (A * A - x * x));
        const trapVal = round2(0.05 * k * (A * A - d * d));
        const wtVal = round2(0.05 * k * x * x);
        const wTotal = round2(0.05 * k * A * A);
        return makeNumericQ({
          tag: 'oscd',
          topic: 'oscillation',
          difficulty: 'Vận dụng',
          time: 45,
          question: `Một con lắc lò xo có độ cứng $k = ${k}\\text{ N/m}$ dao động điều hòa với biên độ $A = ${A}\\text{ cm}$. Khi vật ở vị trí **cách vị trí biên gần nhất** một đoạn $${d}\\text{ cm}$ thì động năng của vật bằng:`,
          hint: 'Cẩn thận chữ "cách vị trí biên": li độ $|x| = A - d$, KHÔNG phải $|x| = d$!',
          steps: [
            `Vật cách vị trí biên gần nhất đoạn $${d}\\text{ cm} \\Rightarrow |x| = A - d = ${A} - ${d} = ${x}\\text{ cm} = ${fmtTexNum(x / 100)}\\text{ m}$.`,
            `Động năng: $W_đ = \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}\\cdot ${k}\\cdot(${fmtTexNum(A / 100)}^2 - ${fmtTexNum(x / 100)}^2) = ${fmtTexNum(wd / 1000, 4)}\\text{ J} = ${fmtTexNum(wd)}\\text{ mJ}$.`
          ],
          trap: `Bẫy đọc lướt: nếu thay nhầm $x = ${d}\\text{ cm}$ sẽ ra $${fmtTexNum(trapVal)}\\text{ mJ}$; nếu tính nhầm thế năng $W_t$ sẽ ra $${fmtTexNum(wtVal)}\\text{ mJ}$!`
        }, wd, 'mJ', [trapVal, wtVal, wTotal, round2(wd / 2)], v => `$${fmtTexNum(v)}\\text{ mJ}$`, mode);
      }
    },
    // 4. Dao động tắt dần - % cơ năng mất đi
    {
      id: 'osc_damped_energy_loss',
      topic: 'oscillation',
      levels: [1, 2, 3],
      build(mode) {
        const p = pick([5, 10, 15, 20, 25, 30, 40, 50]);
        const remainPct = round2(Math.pow(1 - p / 100, 2) * 100);
        const lostPct = round2(100 - remainPct);
        return makeNumericQ({
          tag: 'oscdmp',
          topic: 'oscillation',
          difficulty: 'Vận dụng',
          time: 40,
          question: `Một con lắc dao động tắt dần chậm. Sau một chu kì, biên độ dao động giảm $${p}\\%$ so với đầu chu kì. Phần trăm **cơ năng bị mất đi** sau chu kì đó là:`,
          hint: 'Cơ năng $W \\propto A^2$. Tính tỉ số $W\'/W = (1 - p/100)^2$ rồi lấy $100\\%$ trừ đi!',
          steps: [
            `Sau 1 chu kì, biên độ còn lại: $A' = (1 - ${fmtTexNum(p / 100)})A = ${fmtTexNum(1 - p / 100)}A$.`,
            `Cơ năng tỉ lệ với bình phương biên độ: $\\frac{W'}{W} = \\left(\\frac{A'}{A}\\right)^2 = (${fmtTexNum(1 - p / 100)})^2 = ${fmtTexNum(remainPct / 100, 4)} = ${fmtTexNum(remainPct)}\\%$.`,
            `Phần trăm cơ năng **bị mất đi**: $\\Delta W\\% = 100\\% - ${fmtTexNum(remainPct)}\\% = ${fmtTexNum(lostPct)}\\%$.`
          ],
          trap: `Bẫy kép: $${fmtTexNum(remainPct)}\\%$ là năng lượng CÒN LẠI; còn $${2 * p}\\%$ là công thức xấp xỉ chỉ đúng khi độ giảm rất nhỏ ($\\ll 1\\%$).`
        }, lostPct, '%', [remainPct, 2 * p, p, round2(p * p / 100)], v => `$${fmtTexNum(v)}\\%$`, mode);
      }
    },
    // 5. Cộng hưởng khi đổi đồng thời m và k
    {
      id: 'osc_resonance_change',
      topic: 'oscillation',
      levels: [1, 2],
      build(mode) {
        const [a, b, num, den] = pick([[4, 1, 2, 1], [9, 1, 3, 1], [1, 4, 1, 2], [9, 4, 3, 2], [4, 9, 2, 3], [16, 9, 4, 3]]);
        const mult = pick([2, 3, 4, 5]);
        const f1 = den * mult;
        const f2 = num * mult;
        const kTxt = a === 1 ? 'giữ nguyên độ cứng $k$' : `tăng độ cứng lò xo lên $${a}$ lần`;
        const mTxt = b === 1 ? 'giữ nguyên khối lượng $m$' : `tăng khối lượng vật lên $${b}$ lần`;
        return makeNumericQ({
          tag: 'oscres',
          topic: 'oscillation',
          difficulty: 'Thông hiểu',
          time: 40,
          question: `Một con lắc lò xo $(m, k)$ xảy ra hiện tượng cộng hưởng khi chịu ngoại lực tuần hoàn có tần số $f_1 = ${f1}\\text{ Hz}$. Nếu ${kTxt} và ${mTxt} thì để **tiếp tục cộng hưởng**, tần số ngoại lực phải có giá trị là:`,
          hint: 'Tần số riêng $f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$. Lập tỉ số $f_2/f_1 = \\sqrt{(k_2/k_1)\\cdot(m_1/m_2)}$.',
          steps: [
            `Điều kiện cộng hưởng: $f_{\\text{ngl}} = f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$.`,
            `Lập tỉ số: $\\frac{f_2}{f_1} = \\sqrt{\\frac{k_2}{k_1}\\cdot\\frac{m_1}{m_2}} = \\sqrt{\\frac{${a}}{${b}}} = \\frac{${num}}{${den}}$.`,
            `Vậy tần số cộng hưởng mới: $f_2 = ${f1}\\cdot\\frac{${num}}{${den}} = ${f2}\\text{ Hz}$.`
          ],
          trap: 'Chú ý $f_0$ tỉ lệ thuận với $\\sqrt{k}$ và tỉ lệ NGHỊCH với $\\sqrt{m}$ — đừng quên dấu căn!'
        }, f2, 'Hz', [round2(f1 * a / b), round2(f1 * den / num), round2(f1 * b / a), f2 + 2], v => `$${fmtTexNum(v)}\\text{ Hz}$`, mode);
      }
    },
    // 6. Sóng cơ - Kẹp khoảng tốc độ theo pha (nghiệm duy nhất 100%)
    {
      id: 'wave_phase_bound',
      topic: 'waves',
      levels: [3, 4],
      build(mode) {
        const pMode = pick(['in', 'out', 'quad']);
        const f = pick([20, 25, 40, 50]);
        let k, lamCm, dCm, vAns, vPrev, vNext, phaseLabel, eqText, stepEq;
        if (pMode === 'in') {
          k = pick([2, 3, 4]);
          lamCm = pick([4, 5, 6, 8, 10]);
          dCm = k * lamCm;
          vAns = round2((lamCm / 100) * f);
          vPrev = f * (dCm / 100) / (k + 1);
          vNext = f * (dCm / 100) / (k - 1);
          phaseLabel = '**cùng pha**';
          eqText = `$d = k\\lambda = \\frac{kv}{f} \\Rightarrow v = \\frac{fd}{k} = \\frac{${fmtTexNum(f * dCm / 100)}}{k}$`;
          stepEq = `$k = ${k}$`;
        } else if (pMode === 'out') {
          k = pick([1, 2, 3]);
          const n = 2 * k + 1;
          lamCm = pick([4, 6, 8, 10]);
          dCm = (n * lamCm) / 2;
          vAns = round2((lamCm / 100) * f);
          vPrev = (2 * f * (dCm / 100)) / (n + 2);
          vNext = (2 * f * (dCm / 100)) / (n - 2);
          phaseLabel = '**ngược pha**';
          eqText = `$d = (2k+1)\\frac{\\lambda}{2} \\Rightarrow v = \\frac{2fd}{2k+1} = \\frac{${fmtTexNum(2 * f * dCm / 100)}}{2k+1}$`;
          stepEq = `$2k+1 = ${n}$`;
        } else {
          k = pick([1, 2, 3]);
          const n = 2 * k + 1;
          lamCm = pick([4, 8, 12]);
          dCm = (n * lamCm) / 4;
          vAns = round2((lamCm / 100) * f);
          vPrev = (4 * f * (dCm / 100)) / (n + 2);
          vNext = (4 * f * (dCm / 100)) / (n - 2);
          phaseLabel = '**vuông pha**';
          eqText = `$d = (2k+1)\\frac{\\lambda}{4} \\Rightarrow v = \\frac{4fd}{2k+1} = \\frac{${fmtTexNum(4 * f * dCm / 100)}}{2k+1}$`;
          stepEq = `$2k+1 = ${n}$`;
        }
        const vMin = round2(vPrev + 0.45 * (vAns - vPrev));
        const vMax = round2(vAns + 0.45 * (vNext - vAns));
        const askLam = Math.random() < 0.5;
        const ans = askLam ? lamCm : vAns;
        const unit = askLam ? 'cm' : 'm/s';
        return makeNumericQ({
          tag: 'wvbnd',
          topic: 'waves',
          difficulty: pMode === 'quad' ? 'Cực hạn' : 'Siêu khó',
          time: 65,
          question: `Một nguồn sóng dao động với tần số $f = ${f}\\text{ Hz}$. Hai điểm $A$ và $B$ trên cùng phương truyền sóng cách nhau $d = ${fmtTexNum(dCm)}\\text{ cm}$ luôn dao động ${phaseLabel} nhau. Biết tốc độ truyền sóng nằm trong khoảng $${fmtTexNum(vMin)}\\text{ m/s} < v < ${fmtTexNum(vMax)}\\text{ m/s}$. Giá trị của **${askLam ? 'bước sóng $\\lambda$ (cm)' : 'tốc độ truyền sóng $v$ (m/s)'}** là:`,
          hint: 'Đổi $d$ sang mét, viết công thức độ lệch pha theo $k$, kẹp $v$ vào khoảng đã cho để chốt số nguyên duy nhất.',
          steps: [
            `Đổi $d = ${fmtTexNum(dCm)}\\text{ cm} = ${fmtTexNum(dCm / 100, 3)}\\text{ m}$.`,
            `Điều kiện hai điểm ${phaseLabel}: ${eqText}.`,
            `Kẹp vào khoảng $(${fmtTexNum(vMin)};\\,${fmtTexNum(vMax)})$ chỉ nhận nghiệm nguyên duy nhất ${stepEq}.`,
            `Suy ra $v = ${fmtTexNum(vAns)}\\text{ m/s}$ và $\\lambda = \\frac{v}{f} = ${lamCm}\\text{ cm}$.`
          ],
          trap: 'Đừng quên đổi $d$ từ cm sang m trước khi kẹp với $v$ (m/s) và đọc kỹ đề hỏi $\\lambda$ (cm) hay $v$ (m/s)!'
        }, ans, unit, askLam ? [round2(lamCm * 0.75), round2(lamCm * 1.25), round2(lamCm * 0.5), lamCm + 2] : [round2(vPrev), round2(vNext), round2(vAns * 0.5), round2(vAns * 1.5)], v => `$${fmtTexNum(v)}\\text{ ${unit}}$`, mode);
      }
    },
    // 7. Sóng âm - Tàu neo giữa đảo và vách núi
    {
      id: 'wave_echo_ship',
      topic: 'waves',
      levels: [2, 3],
      build(mode) {
        const x = pick([120, 150, 180, 200, 240, 300]);
        const dt = pick([1, 2, 3, 4]);
        const v = 340;
        const L = 2 * x + 170 * dt;
        const dB = L - x;
        return makeNumericQ({
          tag: 'wvecho',
          topic: 'waves',
          difficulty: 'Vận dụng',
          time: 50,
          question: `Một tàu thủy neo tại vị trí trên đoạn thẳng nối hòn đảo $A$ và vách núi thẳng đứng $B$ (biết khoảng cách $AB = ${L}\\text{ m}$). Tàu hú một tiếng còi ngắn; người trên tàu nghe được tiếng vọng từ vách núi $B$ **chậm hơn** tiếng vọng từ đảo $A$ một khoảng thời gian $\\Delta t = ${dt}\\text{ s}$. Lấy tốc độ truyền âm trong không khí là $340\\text{ m/s}$. Khoảng cách từ tàu tới đảo $A$ bằng:`,
          hint: 'Âm đi **đến rồi quay về** nên quãng đường đi-về là $2d_A$ và $2d_B = 2(L - d_A)$!',
          steps: [
            `Gọi khoảng cách từ tàu tới đảo $A$ là $x \\implies$ tới vách núi $B$ là $d_B = ${L} - x$.`,
            `Hiệu thời gian nghe hai tiếng vọng: $\\Delta t = \\frac{2d_B}{v} - \\frac{2x}{v} = \\frac{2(${L} - 2x)}{${v}} = ${dt}\\text{ s}$.`,
            `Rút gọn: $${L} - 2x = ${170 * dt} \\implies x = ${x}\\text{ m}$ (và $d_B = ${dB}\\text{ m}$).`
          ],
          trap: `Bẫy kinh điển: quên hệ số $2$ (quãng đường khứ hồi) sẽ tính sai ra $${round2((L - 340 * dt) / 2)}\\text{ m}$ hoặc nhầm sang khoảng cách tới $B$ ($${dB}\\text{ m}$)!`
        }, x, 'm', [dB, L - 170 * dt, round2(L / 2), x + 85], v => `$${fmtTexNum(v)}\\text{ m}$`, mode);
      }
    },
    // 8. Sóng cầu - Cường độ & năng lượng
    {
      id: 'wave_intensity_energy',
      topic: 'waves',
      levels: [2],
      build(mode) {
        const n = pick([2, 3, 4, 5]);
        const I2 = pick([0.02, 0.05, 0.1, 0.2, 0.25]);
        const I1 = round2(I2 * n * n);
        const S = pick([2, 4, 5, 10]);
        const tMin = pick([1, 2, 3]);
        const tSec = tMin * 60;
        const E = round2(I2 * S * tSec);
        return makeNumericQ({
          tag: 'wvint',
          topic: 'waves',
          difficulty: 'Vận dụng',
          time: 45,
          question: `Một nguồn sóng điểm phát sóng cầu đẳng hướng trong môi trường không hấp thụ năng lượng. Tại điểm $M$ cách nguồn đoạn $r_1$, cường độ sóng là $I_1 = ${fmtTexNum(I1)}\\text{ W/m}^2$. Tại điểm $N$ cách nguồn đoạn $r_2 = ${n}r_1$, năng lượng sóng truyền qua một mặt vuông góc với tia sóng có diện tích $S = ${S}\\text{ m}^2$ trong thời gian **${tMin} phút** là:`,
          hint: 'Cường độ sóng cầu $I \\propto 1/r^2$, và năng lượng $E = I_2\\cdot S\\cdot t$ với $t$ tính bằng **giây**!',
          steps: [
            `Cường độ tại $N$: $I_2 = I_1\\left(\\frac{r_1}{r_2}\\right)^2 = \\frac{${fmtTexNum(I1)}}{${n}^2} = ${fmtTexNum(I2)}\\text{ W/m}^2$.`,
            `Đổi thời gian $t = ${tMin}\\text{ phút} = ${tSec}\\text{ s}$.`,
            `Năng lượng truyền qua diện tích $S$: $E = I_2 \\cdot S \\cdot t = ${fmtTexNum(I2)} \\cdot ${S} \\cdot ${tSec} = ${fmtTexNum(E)}\\text{ J}$.`
          ],
          trap: `Bẫy kép: chia nhầm cho $${n}$ thay vì $${n}^2$, hoặc quên đổi ${tMin} phút ra ${tSec} giây (ra $${fmtTexNum(I2 * S * tMin)}\\text{ J}$)!`
        }, E, 'J', [round2(E * n), round2(I2 * S * tMin), round2(I1 * S * tSec), round2(E / 2)], v => `$${fmtTexNum(v)}\\text{ J}$`, mode);
      }
    },
    // 9. Tỉ số tốc độ truyền sóng / tốc độ dao động cực đại
    {
      id: 'wave_speed_ratio',
      topic: 'waves',
      levels: [2, 3],
      build(mode) {
        const [A, k] = pick([[2, 5], [4, 5], [5, 4], [5, 5], [5, 2], [2, 10], [4, 10], [5, 8], [4, 2], [2, 2]]);
        const omega = pick([20, 30, 40, 50, 60]);
        const ratio = round2(100 / (k * A));
        return makeNumericQ({
          tag: 'wvrat',
          topic: 'waves',
          difficulty: 'Siêu khó',
          time: 50,
          question: `Một sóng cơ hình sin có phương trình $u = ${A}\\cos(${omega}t - ${k}x)$ (trong đó $u$ tính bằng **cm**, $x$ tính bằng **m**, $t$ tính bằng **s**). Tỉ số giữa tốc độ truyền sóng $v$ và tốc độ dao động cực đại $v_{\\max}$ của một phần tử môi trường bằng:`,
          hint: 'Tốc độ truyền sóng $v = \\frac{\\omega}{k}$ (m/s) và $v_{\\max} = \\omega A$ — nhớ **đồng bộ đơn vị cm sang m**!',
          steps: [
            `Từ phương trình: $A = ${A}\\text{ cm} = ${fmtTexNum(A / 100)}\\text{ m}$; $\\omega = ${omega}\\text{ rad/s}$; $k = ${k}\\text{ rad/m}$.`,
            `Tốc độ truyền sóng: $v = \\frac{\\omega}{k} = \\frac{${omega}}{${k}}\\text{ m/s}$.`,
            `Tốc độ dao động cực đại: $v_{\\max} = \\omega A = ${omega}\\cdot ${fmtTexNum(A / 100)}\\text{ m/s}$.`,
            `Tỉ số: $\\frac{v}{v_{\\max}} = \\frac{1}{k A_{\\text{(m)}}} = \\frac{100}{${k}\\cdot ${A}} = ${fmtTexNum(ratio)}$.`
          ],
          trap: `Bẫy đơn vị: quên đổi $A$ từ cm sang m sẽ ra $${fmtTexNum(round2(1 / (k * A)))}$ (nhỏ hơn đúng $100$ lần)!`
        }, ratio, '', [round2(1 / (k * A)), round2(ratio / 2), round2(ratio * 2), round2(k * A / 10)], v => `$${fmtTexNum(v)}$`, mode);
      }
    },
    // 10. Ra-đa 2 xung tính tốc độ tàu chuyển động
    {
      id: 'em_radar_moving_ship',
      topic: 'em',
      levels: [3, 4],
      build(mode) {
        const tMin = pick([1, 2, 3]);
        const deltaCandidates = tMin === 3 ? [6, 9, 12, 18] : [4, 6, 8, 10, 12];
        const delta = pick(deltaCandidates);
        const dt1 = pick([240, 300, 360, 420]);
        const dt2 = dt1 - delta;
        const vKmh = round2((9 * delta) / tMin);
        const vMs = round2((2.5 * delta) / tMin);
        const askKmh = Math.random() < 0.65;
        const ans = askKmh ? vKmh : vMs;
        const unit = askKmh ? 'km/h' : 'm/s';
        return makeNumericQ({
          tag: 'emrad',
          topic: 'em',
          difficulty: 'Siêu khó',
          time: 55,
          question: `Một trạm ra-đa ven biển phát hai xung sóng điện từ liên tiếp hướng về một tàu đang chạy thẳng lại gần trạm, cách nhau **${tMin} phút**. Xung thứ nhất nhận được phản xạ sau $${dt1}\\,\\mu\\text{s}$, xung thứ hai nhận được phản xạ sau $${dt2}\\,\\mu\\text{s}$. Lấy $c = 3\\cdot 10^8\\text{ m/s}$. Tốc độ trung bình của tàu là:`,
          hint: 'Nhớ công thức khoảng cách ra-đa $d = \\frac{c\\Delta t}{2}$ (có chia $2$ vì sóng đi và về!).',
          steps: [
            `Độ giảm thời gian khứ hồi: $\\delta t = ${dt1} - ${dt2} = ${delta}\\,\\mu\\text{s} = ${delta}\\cdot 10^{-6}\\text{ s}$.`,
            `Quãng đường tàu đã tiến lại gần trạm: $\\Delta d = \\frac{c\\cdot \\delta t}{2} = \\frac{3\\cdot 10^8\\cdot ${delta}\\cdot 10^{-6}}{2} = ${150 * delta}\\text{ m}$.`,
            `Thời gian di chuyển: $T = ${tMin}\\text{ phút} = ${60 * tMin}\\text{ s}$.`,
            `Tốc độ tàu: $v = \\frac{${150 * delta}}{${60 * tMin}} = ${fmtTexNum(vMs)}\\text{ m/s} = ${fmtTexNum(vKmh)}\\text{ km/h}$.`
          ],
          trap: `Bẫy kinh điển: quên chia $2$ quãng đường khứ hồi sẽ cho đáp án gấp đôi ($${fmtTexNum(ans * 2)}\\text{ ${unit}}$)!`
        }, ans, unit, [round2(ans * 2), round2(ans / 2), askKmh ? vMs : vKmh, round2(ans + 10)], v => `$${fmtTexNum(v)}\\text{ ${unit}}$`, mode);
      }
    },
    // 11. Bán kính phủ sóng cực đại đài phát thanh
    {
      id: 'em_radio_coverage',
      topic: 'em',
      levels: [1, 2],
      build(mode) {
        const n = pick([2, 3, 4, 5]);
        const r1 = pick([4, 5, 6, 8, 10, 12]);
        const b = pick([1, 2, 3, 4]);
        const Imin = b;
        const I1 = b * n * n;
        const rMax = n * r1;
        return makeNumericQ({
          tag: 'emcov',
          topic: 'em',
          difficulty: 'Vận dụng',
          time: 40,
          question: `Một anten phát sóng vô tuyến đẳng hướng. Tại điểm cách anten $r_1 = ${r1}\\text{ km}$, cường độ sóng đo được là $I_1 = ${I1}\\cdot 10^{-8}\\text{ W/m}^2$. Biết một máy thu chỉ bắt được tín hiệu rõ khi cường độ sóng tối thiểu là $I_{\\min} = ${Imin}\\cdot 10^{-8}\\text{ W/m}^2$. Bán kính phủ sóng cực đại của trạm phát này là:`,
          hint: 'Cường độ tỉ lệ nghịch với bình phương khoảng cách: $I_1 r_1^2 = I_{\\min} r_{\\max}^2$.',
          steps: [
            `Ta có $I = \\frac{P}{4\\pi r^2} \\implies \\frac{r_{\\max}}{r_1} = \\sqrt{\\frac{I_1}{I_{\\min}}} = \\sqrt{\\frac{${I1}}{${Imin}}} = \\sqrt{${n * n}} = ${n}$.`,
            `Bán kính phủ sóng cực đại: $r_{\\max} = ${n} \\cdot ${r1} = ${rMax}\\text{ km}$.`
          ],
          trap: `Bẫy quên khai căn: lấy tỉ số $\\frac{I_1}{I_{\\min}} = ${n * n}$ nhân thẳng với $r_1$ sẽ ra $${r1 * n * n}\\text{ km}$!`
        }, rMax, 'km', [r1 * n * n, round2(r1 * n / 2), rMax + r1, r1 + n], v => `$${fmtTexNum(v)}\\text{ km}$`, mode);
      }
    },
    // 12. Sóng điện từ truyền qua môi trường khác
    {
      id: 'em_medium_refraction',
      topic: 'em',
      levels: [1, 2],
      build(mode) {
        const [n, v8, lams] = pick([
          [1.2, 2.5, [400, 450, 500, 550]],
          [1.25, 2.4, [400, 440, 480, 520]],
          [1.5, 2.0, [360, 400, 420, 460, 500]],
          [2.0, 1.5, [300, 350, 400, 450]]
        ]);
        const lamMed = pick(lams);
        const lam0 = Math.round(n * lamMed);
        const dLam = lam0 - lamMed;
        const askDrop = Math.random() < 0.5;
        const ans = askDrop ? dLam : lamMed;
        return makeNumericQ({
          tag: 'emref',
          topic: 'em',
          difficulty: askDrop ? 'Vận dụng' : 'Thông hiểu',
          time: 35,
          question: `Một bức xạ điện từ có bước sóng trong chân không là $\\lambda_0 = ${lam0}\\text{ nm}$ truyền vào một môi trường trong suốt có tốc độ ánh sáng $v = ${fmtTexNum(v8)}\\cdot 10^8\\text{ m/s}$. Khi truyền vào môi trường đó, ${askDrop ? '**độ giảm bước sóng** $\\Delta\\lambda = \\lambda_0 - \\lambda$' : '**bước sóng $\\lambda$** của bức xạ'} bằng:`,
          hint: 'Khi đổi môi trường, tần số $f$ không đổi nên $\\lambda = \\frac{v}{c}\\lambda_0$.',
          steps: [
            `Tần số sóng điện từ không đổi khi truyền từ chân không vào môi trường khác: $\\frac{\\lambda}{\\lambda_0} = \\frac{v}{c} = \\frac{${fmtTexNum(v8)}}{3} = \\frac{1}{${fmtTexNum(n)}}$.`,
            `Bước sóng trong môi trường: $\\lambda = \\frac{${lam0}}{${fmtTexNum(n)}} = ${lamMed}\\text{ nm}$.`,
            ...(askDrop ? [`Độ giảm bước sóng: $\\Delta\\lambda = ${lam0} - ${lamMed} = ${dLam}\\text{ nm}$.`] : [])
          ],
          trap: 'Bẫy: nghĩ bước sóng tăng lên khi vào môi trường chiết suất lớn (ra $n\\lambda_0$), hoặc đọc nhầm giữa $\\lambda$ và độ giảm $\\Delta\\lambda$!'
        }, ans, 'nm', [askDrop ? lamMed : dLam, Math.round(lam0 * n), Math.round(lam0 / 2), ans + 50], v => `$${fmtTexNum(v)}\\text{ nm}$`, mode);
      }
    },
    // 13. Giao thoa sóng cơ - Tìm tốc độ gián tiếp qua số dãy cực đại ở giữa
    {
      id: 'interf_mech_indirect_v',
      topic: 'interf_mech',
      levels: [2, 3],
      build(mode) {
        const f = pick([20, 25, 40, 50]);
        const m = pick([2, 3, 4]);
        const isMax = Math.random() < 0.55;
        const lam = isMax ? pick([2, 3, 4, 5]) : pick([2, 4, 6]);
        const kEff = isMax ? (m + 1) : (m + 0.5);
        const d1 = pick([10, 12, 14, 15]);
        const d2 = d1 + kEff * lam;
        const vAns = lam * f;
        return makeNumericQ({
          tag: 'intv',
          topic: 'interf_mech',
          difficulty: isMax ? 'Vận dụng' : 'Siêu khó',
          time: 55,
          question: `Trong thí nghiệm giao thoa sóng mặt nước với hai nguồn kết hợp **cùng pha** dao động với tần số $f = ${f}\\text{ Hz}$. Tại điểm $M$ cách hai nguồn $d_1 = ${d1}\\text{ cm}$ và $d_2 = ${fmtTexNum(d2)}\\text{ cm}$, phần tử nước dao động với biên độ **${isMax ? 'cực đại' : 'cực tiểu'}**. Biết giữa $M$ và đường trung trực của hai nguồn còn có **${m} dãy cực đại** khác. Tốc độ truyền sóng là:`,
          hint: isMax ? 'Giữa $M$ (cực đại) và trung trực có $m$ cực đại $\\Rightarrow M$ thuộc cực đại bậc $k = m + 1$.' : 'Giữa $M$ (cực tiểu) và trung trực có $m$ cực đại $\\Rightarrow d_2 - d_1 = (m + 0{,}5)\\lambda$.',
          steps: [
            `Hiệu đường đi: $\\Delta d = d_2 - d_1 = ${fmtTexNum(d2)} - ${d1} = ${fmtTexNum(d2 - d1)}\\text{ cm}$.`,
            `Vì hai nguồn cùng pha và giữa $M$ với trung trực có $${m}$ dãy cực đại nên $M$ thỏa $\\Delta d = ${fmtTexNum(kEff)}\\lambda$.`,
            `Suy ra $\\lambda = \\frac{${fmtTexNum(d2 - d1)}}{${fmtTexNum(kEff)}} = ${lam}\\text{ cm}$.`,
            `Tốc độ truyền sóng: $v = \\lambda f = ${lam}\\cdot ${f} = ${vAns}\\text{ cm/s}$.`
          ],
          trap: `Bẫy đếm bậc: lấy nhầm $k = ${m}$ (thay vì $${fmtTexNum(kEff)}$) sẽ cho đáp án sai lệch!`
        }, vAns, 'cm/s', [round2((d2 - d1) * f / m), round2((d2 - d1) * f / (kEff + 1)), round2(vAns / 2), vAns + 20], v => `$${fmtTexNum(v)}\\text{ cm/s}$`, mode);
      }
    },
    // 14. Giao thoa sóng cơ - Đếm cực đại/cực tiểu trên đoạn vuông góc MA
    {
      id: 'interf_mech_count_segment',
      topic: 'interf_mech',
      levels: [3, 4],
      build(mode) {
        const [a0, b0, c0] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const s = pick([2, 3, 4]);
        const AB = a0 * s;
        const MA = b0 * s;
        const MB = c0 * s;
        const uLow = MB - MA;
        const uHigh = AB;
        const wantMax = Math.random() < 0.5;
        let lam = 2;
        let validKs = [];
        for (const cand of shuffle([1, 1.5, 2, 2.5, 3, 4])) {
          const ks = [];
          for (let k = -2; k <= 40; k++) {
            const val = wantMax ? k * cand : (k + 0.5) * cand;
            if (val >= uLow - 1e-9 && val < uHigh - 1e-9) ks.push(k);
          }
          if (ks.length >= 3 && ks.length <= 14) {
            lam = cand;
            validKs = ks;
            break;
          }
        }
        const count = validKs.length;
        const kMin = validKs[0];
        const kMax = validKs[validKs.length - 1];
        return makeNumericQ({
          tag: 'intma',
          topic: 'interf_mech',
          difficulty: 'Cực hạn',
          time: 65,
          question: `Hai nguồn sóng kết hợp **cùng pha** $A$ và $B$ cách nhau $AB = ${AB}\\text{ cm}$, phát sóng có bước sóng $\\lambda = ${fmtTexNum(lam)}\\text{ cm}$. Điểm $M$ trên mặt nước thỏa mãn $MA \\perp AB$ và $MA = ${MA}\\text{ cm}$. Số điểm dao động với biên độ **${wantMax ? 'cực đại' : 'cực tiểu'}** trên đoạn thẳng $MA$ (không tính nguồn $A$) là:`,
          hint: 'Tính cạnh huyền $MB = \\sqrt{AB^2 + MA^2}$, rồi chặn bất đẳng thức $MB - MA \\le \\Delta d < AB$!',
          steps: [
            `Vì $MA \\perp AB$ nên $MB = \\sqrt{${AB}^2 + ${MA}^2} = ${MB}\\text{ cm}$.`,
            `Đặt $u = d_B - d_A$: tại $M$ có $u_M = MB - MA = ${uLow}\\text{ cm}$; tại $A$ (không tính $A$) có $u_A = AB = ${uHigh}\\text{ cm}$.`,
            `Điều kiện ${wantMax ? 'cực đại' : 'cực tiểu'}: $${uLow} \\le ${wantMax ? 'k' : '(k+0{,}5)'}\\cdot ${fmtTexNum(lam)} < ${uHigh}$.`,
            `Các giá trị nguyên $k$ thỏa mãn là $k \\in \\{${kMin},\\dots,${kMax}\\} \\Rightarrow$ có đúng **${count}** điểm.`
          ],
          trap: 'Chú ý dấu "<" tại nguồn $A$ (không tính $A$ vì nguồn không được xét cực đại giao thoa) và dấu "$\\le$" tại điểm $M$!'
        }, count, 'điểm', [count + 1, count - 1, count + 2, count * 2], v => `$${v}$ điểm`, mode);
      }
    },
    // 15. Young - Dịch màn D ± ΔD lập tỉ số tìm i'
    {
      id: 'young_shift_D_ratio',
      topic: 'young',
      levels: [3, 4],
      build(mode) {
        const cfg = pick([
          { m: 2, p: 2, iChoices: [0.9, 1.2, 1.5, 1.8] },
          { m: 3, p: 2, iChoices: [0.8, 1.0, 1.2, 1.5] },
          { m: 3, p: 3, iChoices: [0.8, 1.0, 1.2, 1.6] },
          { m: 5, p: 2, iChoices: [0.9, 1.2, 1.5] }
        ]);
        const i0 = pick(cfg.iChoices);
        const ratio = (cfg.m - 1) / (cfg.m + 1);
        const iAns = round2(i0 * (1 + cfg.p * ratio));
        return makeNumericQ({
          tag: 'yshd',
          topic: 'young',
          difficulty: 'Siêu khó',
          time: 60,
          question: `Trong thí nghiệm Y-âng về giao thoa ánh sáng, ban đầu khoảng vân trên màn là $i = ${fmtTexNum(i0)}\\text{ mm}$. Nếu dịch màn ra xa hai khe thêm một đoạn $\\Delta D$ thì khoảng vân là $i_1$; nếu dịch màn lại gần hai khe một đoạn $\\Delta D$ thì khoảng vân là $i_2$. Biết $i_1 = ${cfg.m}i_2$. Hỏi từ vị trí ban đầu, nếu dịch màn **ra xa** thêm $${cfg.p}\\Delta D$ thì khoảng vân mới bằng:`,
          hint: 'Lập tỉ số $\\frac{i_1}{i_2} = \\frac{D + \\Delta D}{D - \\Delta D} = m$ để rút tỉ số $\\frac{\\Delta D}{D}$ trước!',
          steps: [
            `Ta có $\\frac{i_1}{i_2} = \\frac{D + \\Delta D}{D - \\Delta D} = ${cfg.m} \\Rightarrow \\frac{\\Delta D}{D} = \\frac{${cfg.m} - 1}{${cfg.m} + 1} = \\frac{${cfg.m - 1}}{${cfg.m + 1}}$.`,
            `Khi dịch màn ra xa thêm $${cfg.p}\\Delta D$ từ vị trí ban đầu: $i' = i\\left(1 + ${cfg.p}\\frac{\\Delta D}{D}\\right)$.`,
            `Thay số: $i' = ${fmtTexNum(i0)}\\cdot\\left(1 + ${cfg.p}\\cdot\\frac{${cfg.m - 1}}{${cfg.m + 1}}\\right) = ${fmtTexNum(iAns)}\\text{ mm}$.`
          ],
          trap: 'Bẫy: quên công thức $i \\propto D$ mà cộng thẳng $\\Delta D$, hoặc lấy nhầm $i_1 = m i_2$ từ vị trí $D - \\Delta D$ thay vì từ vị trí ban đầu!'
        }, iAns, 'mm', [round2(i0 * (1 + ratio)), round2(i0 * cfg.m), round2(iAns + 0.5), round2(i0 * cfg.p)], v => `$${fmtTexNum(v)}\\text{ mm}$`, mode);
      }
    },
    // 16. Young - Đổi khoảng cách 2 khe a ± Δa tại điểm M cố định
    {
      id: 'young_slit_change_fixed_P',
      topic: 'young',
      levels: [2, 3, 4],
      build() {
        const tuples = [
          [4, 1.0, 0.25, 1, 5],
          [4, 1.0, 0.25, -1, 3],
          [6, 1.2, 0.3, 1, 7.5],
          [6, 1.2, 0.3, -1, 4.5],
          [5, 1.0, 0.3, 1, 6.5],
          [5, 1.0, 0.3, -1, 3.5],
          [3, 1.2, 0.6, 1, 4.5],
          [6, 1.5, 0.25, -1, 5],
          [6, 1.5, 0.25, 1, 7],
          [4, 1.6, 0.2, 1, 4.5],
          [4, 1.6, 0.2, -1, 3.5]
        ];
        const [k1, a, da, sign, kPrime] = pick(tuples);
        const aNew = round2(a + sign * da);
        const label = (kp) => Number.isInteger(kp) ? `Vân sáng bậc $${kp}$` : `Vân tối thứ $${Math.floor(kp) + 1}$`;
        const ansText = label(kPrime);
        const trapTexts = Number.isInteger(kPrime)
          ? [`Vân tối thứ $${kPrime}$`, `Vân sáng bậc $${kPrime + 1}$`, `Vân tối thứ $${kPrime + 1}$`]
          : [`Vân tối thứ $${Math.floor(kPrime)}$`, `Vân sáng bậc $${Math.floor(kPrime)}$`, `Vân sáng bậc $${Math.floor(kPrime) + 1}$`];
        const opt = buildUniqueTextOptions(ansText, trapTexts);
        return {
          id: genId('yslit'),
          topic: 'young',
          category: 'formula',
          type: 'mcq',
          difficulty: Number.isInteger(kPrime) ? 'Vận dụng' : 'Cực hạn',
          time: 50,
          isGenerated: true,
          question: `Trong thí nghiệm Y-âng với hai khe cách nhau $a = ${fmtTexNum(a)}\\text{ mm}$, tại điểm $M$ cố định trên màn quan sát có **vân sáng bậc $${k1}$**. Nếu **${sign > 0 ? 'tăng' : 'giảm'}** khoảng cách hai khe một đoạn $\\Delta a = ${fmtTexNum(da)}\\text{ mm}$ (giữ nguyên $\\lambda$ và $D$) thì tại $M$ khi đó có:`,
          options: opt.options,
          correct: opt.correct,
          hint: 'Tọa độ $x_M$ không đổi nên $k_1/a = k\'/a\' \\Rightarrow k\' = k_1 \\cdot \\frac{a\'}{a}$. Nhớ $k\' = n + 0{,}5$ là **vân tối thứ $(n + 1)$**!',
          steps: [
            `Khoảng cách hai khe mới: $a' = ${fmtTexNum(a)} ${sign > 0 ? '+' : '-'} ${fmtTexNum(da)} = ${fmtTexNum(aNew)}\\text{ mm}$.`,
            `Vì $x_M = k_1\\frac{\\lambda D}{a} = k'\\frac{\\lambda D}{a'} \\Rightarrow k' = k_1\\cdot\\frac{a'}{a} = ${k1}\\cdot\\frac{${fmtTexNum(aNew)}}{${fmtTexNum(a)}} = ${fmtTexNum(kPrime)}$.`,
            Number.isInteger(kPrime)
              ? `Vì $k' = ${kPrime}$ là số nguyên $\\Rightarrow$ tại $M$ là **vân sáng bậc ${kPrime}**.`
              : `Vì $k' = ${Math.floor(kPrime)} + 0{,}5$ là số bán nguyên $\\Rightarrow$ tại $M$ là **vân tối thứ ${Math.floor(kPrime) + 1}**.`
          ],
          trap: Number.isInteger(kPrime)
            ? 'Coi chừng tính ngược tỉ số $k\' = k_1 \\cdot a / a\'$!'
            : `Bẫy số 1 của đề thi: $k' = ${fmtTexNum(kPrime)}$ ứng với **vân tối thứ ${Math.floor(kPrime) + 1}**, KHÔNG phải vân tối thứ ${Math.floor(kPrime)}!`
        };
      }
    },
    // 17. Young - Khử D khi dịch màn và đo khoảng cách N vân sáng liên tiếp
    {
      id: 'young_shift_screen_elim_D',
      topic: 'young',
      levels: [2, 3],
      build(mode) {
        const a = pick([0.8, 1.0, 1.2, 1.5]);
        const rCandidates = [0.4, 0.5, 0.6].filter(r => r * a >= 0.38 && r * a <= 0.76);
        const r = pick(rCandidates);
        const lam = round2(r * a);
        const D1 = pick([1.0, 1.2, 1.5]);
        const dD = pick([0.4, 0.5, 0.6, 0.8]);
        const D2 = round2(D1 + dD);
        const N = pick([5, 6, 7, 9, 11]);
        const L1 = round2((N - 1) * r * D1);
        const L2 = round2((N - 1) * r * D2);
        return makeNumericQ({
          tag: 'yelimd',
          topic: 'young',
          difficulty: 'Vận dụng',
          time: 50,
          question: `Trong thí nghiệm Y-âng với hai khe cách nhau $a = ${fmtTexNum(a)}\\text{ mm}$. Ban đầu khoảng cách giữa **${N} vân sáng liên tiếp** trên màn là $L_1 = ${fmtTexNum(L1)}\\text{ mm}$. Dịch màn ra xa hai khe thêm một đoạn $\\Delta D = ${fmtTexNum(dD)}\\text{ m}$ thì khoảng cách giữa ${N} vân sáng liên tiếp là $L_2 = ${fmtTexNum(L2)}\\text{ mm}$. Bước sóng ánh sáng $\\lambda$ bằng:`,
          hint: 'Khoảng cách giữa $N$ vân sáng liên tiếp chỉ gồm **$(N - 1)$** khoảng vân! Khử $D$ bằng $\\lambda = \\frac{a(i_2 - i_1)}{\\Delta D}$.',
          steps: [
            `Khoảng vân ban đầu: $i_1 = \\frac{L_1}{N - 1} = \\frac{${fmtTexNum(L1)}}{${N - 1}} = ${fmtTexNum(r * D1)}\\text{ mm}$.`,
            `Khoảng vân lúc sau: $i_2 = \\frac{L_2}{N - 1} = \\frac{${fmtTexNum(L2)}}{${N - 1}} = ${fmtTexNum(r * D2)}\\text{ mm}$.`,
            `Khử $D$: $\\Delta i = i_2 - i_1 = \\frac{\\lambda\\Delta D}{a} \\Rightarrow \\lambda = \\frac{a\\Delta i}{\\Delta D} = \\frac{${fmtTexNum(a)}\\cdot ${fmtTexNum(r * dD)}}{${fmtTexNum(dD)}} = ${fmtTexNum(lam)}\\,\\mu\\text{m}$.`
          ],
          trap: `Bẫy kinh điển: chia $L$ cho $${N}$ thay vì $${N - 1}$ sẽ ra $${fmtTexNum(round2(lam * (N - 1) / N))}\\,\\mu\\text{m}$!`
        }, lam, 'µm', [round2(lam * (N - 1) / N), round2(lam * 1.25), round2(lam * 0.75), round2(lam + 0.1)], v => `$${fmtTexNum(v)}\\,\\mu\\text{m}$`, mode);
      }
    },
    // 18. Sóng dừng - Hai tần số liên tiếp (2 đầu cố định / 1 đầu tự do / Ống khí)
    {
      id: 'standing_two_consec_freq',
      topic: 'standing',
      levels: [2, 3, 4],
      build(mode) {
        const sub = pick(['fixed', 'free_fmin', 'free_nodes', 'tube']);
        if (sub === 'fixed') {
          const fmin = pick([10, 12, 15, 20, 25]);
          const k = pick([2, 3, 4, 5]);
          const f1 = k * fmin;
          const f2 = (k + 1) * fmin;
          return makeNumericQ({
            tag: 'stfix',
            topic: 'standing',
            difficulty: 'Vận dụng',
            time: 40,
            question: `Một sợi dây đàn hồi có **2 đầu cố định** đang có sóng dừng. Hai tần số liên tiếp tạo được sóng dừng trên dây là $f_1 = ${f1}\\text{ Hz}$ và $f_2 = ${f2}\\text{ Hz}$. Tần số **nhỏ nhất** để có sóng dừng trên dây bằng:`,
            hint: 'Với 2 đầu cố định: $f_k = k\\cdot f_{\\min}$, nên hiệu hai tần số liên tiếp chính là $f_{\\min}$!',
            steps: [
              `Điều kiện sóng dừng 2 đầu cố định: $f_k = k\\cdot f_{\\min}$ ($k \\in \\mathbb{N}^*$).`,
              `Hai tần số liên tiếp: $f_2 - f_1 = (k+1)f_{\\min} - kf_{\\min} = f_{\\min}$.`,
              `Vậy $f_{\\min} = ${f2} - ${f1} = ${fmin}\\text{ Hz}$.`
            ],
            trap: 'Đừng nhầm với trường hợp 1 đầu tự do (chia 2) — 2 đầu cố định lấy hiệu trực tiếp $f_2 - f_1$!'
          }, fmin, 'Hz', [round2(fmin / 2), fmin * 2, f1, fmin + 5], v => `$${fmtTexNum(v)}\\text{ Hz}$`, mode);
        }
        if (sub === 'free_fmin' || sub === 'free_nodes') {
          const fmin = pick([10, 15, 20, 25, 30]);
          const k = pick([1, 2, 3, 4]);
          const f1 = (2 * k + 1) * fmin;
          const f2 = (2 * k + 3) * fmin;
          if (sub === 'free_fmin') {
            return makeNumericQ({
              tag: 'stfree',
              topic: 'standing',
              difficulty: 'Siêu khó',
              time: 50,
              question: `Một sợi dây đàn hồi có **1 đầu cố định và 1 đầu tự do**. Hai tần số liên tiếp tạo được sóng dừng trên dây là $f_1 = ${f1}\\text{ Hz}$ và $f_2 = ${f2}\\text{ Hz}$. Tần số **nhỏ nhất** (họa âm cơ bản) để có sóng dừng trên dây bằng:`,
              hint: 'CỰC KỲ CẨN THẬN! Với 1 đầu tự do, chỉ tồn tại **bội lẻ** của $f_{\\min}$: $f = (2k+1)f_{\\min}$!',
              steps: [
                `Sóng dừng 1 đầu cố định, 1 đầu tự do: $f_k = (2k+1)f_{\\min}$.`,
                `Hai tần số liên tiếp ứng với $(2k+1)$ và $(2k+3)$ nên $f_2 - f_1 = 2f_{\\min}$.`,
                `Suy ra $f_{\\min} = \\frac{${f2} - ${f1}}{2} = \\frac{${f2 - f1}}{2} = ${fmin}\\text{ Hz}$.`
              ],
              trap: `Bẫy chết người số 1 của CĐ10: quên chia $2$ (lấy $f_2 - f_1 = ${f2 - f1}\\text{ Hz}$)!`
            }, fmin, 'Hz', [2 * fmin, round2(fmin / 2), fmin + 10, Math.round(f1 / 2)], v => `$${fmtTexNum(v)}\\text{ Hz}$`, mode);
          }
          const nodes = k + 2;
          return makeNumericQ({
            tag: 'stfnod',
            topic: 'standing',
            difficulty: 'Cực hạn',
            time: 55,
            question: `Một sợi dây đàn hồi có **1 đầu cố định, 1 đầu tự do**. Hai tần số liên tiếp tạo sóng dừng trên dây là $f_1 = ${f1}\\text{ Hz}$ và $f_2 = ${f2}\\text{ Hz}$. Khi dây rung ở tần số $f_2$, tổng số **nút sóng** quan sát được trên dây (kể cả đầu cố định) là:`,
            hint: 'Tìm $f_{\\min} = \\frac{f_2 - f_1}{2}$, suy ra số lẻ $2k+3 = f_2/f_{\\min}$, rồi đếm số nút $= k + 2$!',
            steps: [
              `Với 1 đầu tự do: $f_{\\min} = \\frac{f_2 - f_1}{2} = \\frac{${f2} - ${f1}}{2} = ${fmin}\\text{ Hz}$.`,
              `Ở tần số $f_2$: $\\frac{f_2}{f_{\\min}} = \\frac{${f2}}{${fmin}} = ${2 * k + 3} = 2m + 1 \\Rightarrow m = ${k + 1}$.`,
              `Trên dây có $m$ bó nguyên + nửa bó ở đầu tự do $\\Rightarrow$ số nút = số bụng = $m + 1 = ${nodes}$ nút.`
            ],
            trap: `Bẫy: lấy thẳng $m = ${k + 1}$ (quên cộng nút ở đầu cố định) hoặc nhầm công thức 2 đầu cố định ra $${2 * k + 3}$!`
          }, nodes, 'nút', [nodes - 1, nodes + 1, 2 * k + 3, nodes * 2], v => `$${v}$ nút`, mode);
        }
        // tube
        const cfg = pick([
          { f: 425, lmin: 20 },
          { f: 850, lmin: 10 },
          { f: 340, lmin: 25 },
          { f: 500, lmin: 17 }
        ]);
        const k = pick([0, 1, 2]);
        const L1 = (2 * k + 1) * cfg.lmin;
        const L2 = (2 * k + 3) * cfg.lmin;
        return makeNumericQ({
          tag: 'sttube',
          topic: 'standing',
          difficulty: 'Siêu khó',
          time: 50,
          question: `Trong thí nghiệm đo tốc độ truyền âm bằng ống khí có **1 đầu kín, 1 đầu hở** (tốc độ âm $v = 340\\text{ m/s}$), hai chiều dài cột khí liên tiếp nghe được âm cộng hưởng to nhất là $L_1 = ${L1}\\text{ cm}$ và $L_2 = ${L2}\\text{ cm}$. Tần số của âm thoa kích thích bằng:`,
          hint: 'Ống 1 đầu kín là sóng dừng 1 nút + 1 bụng: $L_2 - L_1 = \\frac{\\lambda}{2} \\Rightarrow \\lambda = 2(L_2 - L_1)$!',
          steps: [
            `Hai lần cộng hưởng liên tiếp cách nhau nửa bước sóng: $\\frac{\\lambda}{2} = L_2 - L_1 = ${L2} - ${L1} = ${2 * cfg.lmin}\\text{ cm}$.`,
            `Suy ra bước sóng $\\lambda = ${4 * cfg.lmin}\\text{ cm} = ${fmtTexNum((4 * cfg.lmin) / 100)}\\text{ m}$.`,
            `Tần số âm thoa: $f = \\frac{v}{\\lambda} = \\frac{340}{${fmtTexNum((4 * cfg.lmin) / 100)}} = ${cfg.f}\\text{ Hz}$.`
          ],
          trap: `Bẫy: lấy $\\lambda = L_2 - L_1$ (quên nhân $2$) sẽ ra gấp đôi ($${cfg.f * 2}\\text{ Hz}$)!`
        }, cfg.f, 'Hz', [cfg.f * 2, round2(cfg.f / 2), cfg.f + 100, cfg.f - 85], v => `$${fmtTexNum(v)}\\text{ Hz}$`, mode);
      }
    },
    // 19. Sóng dừng - Đếm số nút/bụng từ L, v, f
    {
      id: 'standing_nodes_count',
      topic: 'standing',
      levels: [1, 2],
      build(mode) {
        const isTwoFixed = Math.random() < 0.55;
        if (isTwoFixed) {
          const n = pick([2, 3, 4, 5, 6]);
          const lam = pick([20, 24, 30, 40, 50]);
          const L = (n * lam) / 2;
          const f = pick([10, 20, 25, 40, 50]);
          const v = round2((lam * f) / 100);
          const askNodes = Math.random() < 0.6;
          const ans = askNodes ? (n + 1) : n;
          const unit = askNodes ? 'nút' : 'bụng';
          return makeNumericQ({
            tag: 'stcnt2',
            topic: 'standing',
            difficulty: 'Thông hiểu',
            time: 40,
            question: `Một sợi dây dài $\\ell = ${L}\\text{ cm}$ có **2 đầu cố định**. Sóng truyền trên dây với tốc độ $v = ${fmtTexNum(v)}\\text{ m/s}$ và tần số $f = ${f}\\text{ Hz}$. Số **${unit} sóng** trên dây (kể cả hai đầu) là:`,
            hint: 'Tính $\\lambda = v/f$ (cm), tìm số bó $k = \\frac{2\\ell}{\\lambda}$. Với 2 đầu cố định: số bụng $= k$, số nút $= k + 1$.',
            steps: [
              `Bước sóng: $\\lambda = \\frac{v}{f} = \\frac{${fmtTexNum(v)}}{${f}} = ${fmtTexNum(lam / 100)}\\text{ m} = ${lam}\\text{ cm}$.`,
              `Số bó sóng nguyên: $k = \\frac{2\\ell}{\\lambda} = \\frac{2\\cdot ${L}}{${lam}} = ${n}$.`,
              askNodes ? `Vì 2 đầu cố định nên số nút $= k + 1 = ${n} + 1 = ${ans}$ nút.` : `Vì 2 đầu cố định nên số bụng $= k = ${ans}$ bụng.`
            ],
            trap: 'Nhầm giữa số nút ($k + 1$) và số bụng ($k$) là lỗi phổ biến nhất ở dạng này!'
          }, ans, unit, [askNodes ? n : n + 1, n * 2, n + 2, Math.max(1, n - 1)], v => `$${v}$ ${unit}`, mode);
        }
        const m = pick([1, 2, 3, 4]);
        const lam = pick([20, 40, 60, 80]);
        const L = ((2 * m + 1) * lam) / 4;
        const f = pick([10, 20, 25, 50]);
        const v = round2((lam * f) / 100);
        const ans = m + 1;
        return makeNumericQ({
          tag: 'stcnt1',
          topic: 'standing',
          difficulty: 'Vận dụng',
          time: 45,
          question: `Một sợi dây dài $\\ell = ${L}\\text{ cm}$ có **1 đầu cố định, 1 đầu tự do**. Sóng truyền trên dây với tốc độ $v = ${fmtTexNum(v)}\\text{ m/s}$ và tần số $f = ${f}\\text{ Hz}$. Số **bụng sóng** trên dây (kể cả đầu tự do) là:`,
          hint: 'Với 1 đầu tự do: $\\ell = (2k + 1)\\frac{\\lambda}{4}$ và số nút = số bụng = $k + 1$!',
          steps: [
            `Bước sóng: $\\lambda = \\frac{v}{f} = ${lam}\\text{ cm}$.`,
            `Tỉ số: $\\frac{4\\ell}{\\lambda} = \\frac{4\\cdot ${L}}{${lam}} = ${2 * m + 1} = 2k + 1 \\Rightarrow k = ${m}$.`,
            `Số bụng sóng (= số nút sóng) $= k + 1 = ${ans}$ bụng.`
          ],
          trap: 'Bẫy: chỉ đếm $k$ bó nguyên và bỏ quên nửa bó ở đầu tự do!'
        }, ans, 'bụng', [m, 2 * m + 1, m + 2, Math.max(1, m - 1)], v => `$${v}$ bụng`, mode);
      }
    }
  ];

  // ==================== 6 BỘ SINH ĐÚNG / SAI 4 Ý TÌNH HUỐNG ====================
  const TF4_TEMPLATES = {
    oscillation() {
      const A = pick([4, 6, 8, 10]);
      const omega = pick([4, 5, 10]);
      const mGram = pick([100, 200, 250, 500]);
      const m = mGram / 1000;
      const k = m * omega * omega;
      const W_mJ = round2(0.5 * k * (A / 100) * (A / 100) * 1000);
      const vMax = omega * A;
      const aMax = omega * omega * A;
      const f0 = round2(omega / (2 * Math.PI));
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[1] = false;
      if (useFalse.every(v => !v)) useFalse[0] = true;

      const statements = [
        {
          text: `a) Tốc độ cực đại của vật bằng $${useFalse[0] ? vMax * 2 : vMax}\\text{ cm/s}$.`,
          correct: !useFalse[0]
        },
        {
          text: `b) Độ lớn gia tốc cực đại bằng $${useFalse[1] ? round2(aMax / 2) : aMax}\\text{ cm/s}^2$.`,
          correct: !useFalse[1]
        },
        {
          text: `c) Cơ năng toàn phần của con lắc bằng $${useFalse[2] ? round2(W_mJ * 2) : W_mJ}\\text{ mJ}$.`,
          correct: !useFalse[2]
        },
        {
          text: `d) ${useFalse[3] ? 'Động năng và thế năng biến thiên tuần hoàn cùng tần số góc $\\omega$ với li độ.' : 'Động năng và thế năng biến thiên tuần hoàn với tần số góc $2\\omega$ (chu kì $T/2$).'}`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfosc'),
        topic: 'oscillation',
        category: 'formula',
        type: 'tf4',
        difficulty: 'Vận dụng',
        time: 65,
        isGenerated: true,
        question: `Một con lắc lò xo gồm vật nặng khối lượng $m = ${mGram}\\text{ g}$ dao động điều hòa với phương trình $x = ${A}\\cos(${omega}t)\\text{ (cm)}$. Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Dùng $v_{\\max} = \\omega A$, $a_{\\max} = \\omega^2 A$, $W = \\frac{1}{2}m\\omega^2 A^2$ (đổi $m$ sang kg, $A$ sang m!).',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: $v_{\\max} = \\omega A = ${omega}\\cdot ${A} = ${vMax}\\text{ cm/s}$.`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: $a_{\\max} = \\omega^2 A = ${omega}^2\\cdot ${A} = ${aMax}\\text{ cm/s}^2$.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: $W = \\frac{1}{2}\\cdot ${fmtTexNum(m)}\\cdot ${omega}^2\\cdot(${fmtTexNum(A / 100)})^2 = ${fmtTexNum(W_mJ)}\\text{ mJ}$ (lưu ý $k = m\\omega^2 = ${fmtTexNum(k)}\\text{ N/m}$, $f_0 \\approx ${fmtTexNum(f0)}\\text{ Hz}$).`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: $W_đ$ và $W_t$ biến thiên tuần hoàn với chu kì $T/2$, tức tần số góc $2\\omega$.`
        ],
        trap: 'Cẩn thận bẫy chu kì năng lượng ($T/2$, tần số góc $2\\omega$) và bẫy đổi đơn vị $m$ (g $\\to$ kg), $A$ (cm $\\to$ m)!'
      };
    },
    waves() {
      const f = pick([20, 25, 40, 50]);
      const lam = pick([4, 6, 8, 10]);
      const v = round2((lam * f) / 100);
      const T = round2(1 / f);
      const dHalf = lam / 2;
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[2] = false;
      if (useFalse.every(v0 => !v0)) useFalse[1] = true;
      const statements = [
        {
          text: `a) Chu kì sóng bằng $${useFalse[0] ? round2(T * 2) : T}\\text{ s}$.`,
          correct: !useFalse[0]
        },
        {
          text: `b) Tốc độ truyền sóng bằng $${useFalse[1] ? round2(v * 2) : v}\\text{ m/s}$.`,
          correct: !useFalse[1]
        },
        {
          text: `c) Hai điểm trên cùng phương truyền sóng cách nhau $${dHalf}\\text{ cm}$ dao động ${useFalse[2] ? 'cùng pha' : 'ngược pha'} nhau.`,
          correct: !useFalse[2]
        },
        {
          text: `d) ${useFalse[3] ? 'Khi sóng truyền từ không khí sang nước, tần số sóng tăng lên.' : 'Khi sóng truyền từ không khí sang nước, tần số sóng không đổi.'}`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfwav'),
        topic: 'waves',
        category: 'formula',
        type: 'tf4',
        difficulty: 'Thông hiểu',
        time: 55,
        isGenerated: true,
        question: `Một sóng cơ hình sin có tần số $f = ${f}\\text{ Hz}$ và bước sóng $\\lambda = ${lam}\\text{ cm}$ truyền trong một môi trường đàn hồi đồng tính. Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Dùng $T = 1/f$, $v = \\lambda f$ (đổi cm $\\to$ m), hai điểm cách nhau $\\lambda/2$ thì ngược pha.',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: $T = \\frac{1}{${f}} = ${fmtTexNum(T, 3)}\\text{ s}$.`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: $v = \\lambda f = ${fmtTexNum(lam / 100)}\\cdot ${f} = ${fmtTexNum(v)}\\text{ m/s}$.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: $d = ${dHalf}\\text{ cm} = \\frac{\\lambda}{2} \\Rightarrow$ hai điểm dao động **ngược pha**.`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: Khi đổi môi trường, tần số sóng **không đổi**, chỉ tốc độ và bước sóng thay đổi.`
        ],
        trap: 'Tần số sóng luôn do nguồn quyết định, KHÔNG đổi khi truyền sang môi trường khác!'
      };
    },
    em() {
      const fMHz = pick([10, 20, 30, 50, 100]);
      const lamM = round2(300 / fMHz);
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[3] = false;
      if (useFalse.every(v0 => !v0)) useFalse[0] = true;
      const statements = [
        {
          text: `a) Bước sóng của sóng này trong chân không bằng $${useFalse[0] ? round2(lamM * 2) : lamM}\\text{ m}$.`,
          correct: !useFalse[0]
        },
        {
          text: `b) ${useFalse[1] ? 'Sóng điện từ là sóng dọc, truyền được trong chân không.' : 'Sóng điện từ là sóng ngang, truyền được trong chân không.'}`,
          correct: !useFalse[1]
        },
        {
          text: `c) Tại một điểm có sóng truyền qua, vectơ $\\vec{E}$ và $\\vec{B}$ luôn dao động ${useFalse[2] ? 'vuông pha' : 'cùng pha'} với nhau.`,
          correct: !useFalse[2]
        },
        {
          text: `d) Bức xạ trên có bước sóng ${useFalse[3] ? 'nhỏ hơn' : 'lớn hơn'} bước sóng của ánh sáng nhìn thấy.`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfem'),
        topic: 'em',
        category: 'theory',
        type: 'tf4',
        difficulty: 'Vận dụng',
        time: 55,
        isGenerated: true,
        question: `Một đài phát sóng phát ra sóng điện từ có tần số $f = ${fMHz}\\text{ MHz}$ lan truyền trong chân không ($c = 3\\cdot 10^8\\text{ m/s}$). Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Nhớ $1\\text{ MHz} = 10^6\\text{ Hz}$, $\\vec{E} \\perp \\vec{B}$ về phương nhưng **cùng pha** về dao động!',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: $\\lambda = \\frac{3\\cdot 10^8}{${fMHz}\\cdot 10^6} = ${fmtTexNum(lamM)}\\text{ m}$.`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: Sóng điện từ là **sóng ngang** và truyền được trong chân không.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: $\\vec{E}$ và $\\vec{B}$ vuông phương nhưng luôn **cùng pha**!`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: Ánh sáng nhìn thấy có bước sóng $380 - 760\\text{ nm}$, rất nhỏ so với $${fmtTexNum(lamM)}\\text{ m}$.`
        ],
        trap: 'Bẫy kinh điển: $\\vec{E} \\perp \\vec{B}$ khiến rất nhiều bạn tưởng chúng "vuông pha" — sự thật là CÙNG PHA!'
      };
    },
    interf_mech() {
      const lam = pick([2, 3, 4]);
      const kAB = pick([3, 4, 5]);
      const AB = kAB * lam + 1;
      const maxCount = 2 * Math.floor(AB / lam) + 1;
      const minCount = 2 * Math.floor(AB / lam + 0.5);
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[0] = false;
      if (useFalse.every(v0 => !v0)) useFalse[2] = true;
      const statements = [
        {
          text: `a) Đường trung trực của đoạn $AB$ là dãy điểm dao động với biên độ ${useFalse[0] ? 'cực tiểu' : 'cực đại'}.`,
          correct: !useFalse[0]
        },
        {
          text: `b) Trên đoạn $AB$ có đúng $${useFalse[1] ? maxCount + 2 : maxCount}$ điểm dao động với biên độ cực đại.`,
          correct: !useFalse[1]
        },
        {
          text: `c) Trên đoạn $AB$ có đúng $${useFalse[2] ? minCount - 2 : minCount}$ điểm dao động với biên độ cực tiểu.`,
          correct: !useFalse[2]
        },
        {
          text: `d) Khoảng cách giữa hai điểm cực đại liên tiếp trên đoạn $AB$ bằng $${useFalse[3] ? lam : lam / 2}\\text{ cm}$.`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfint'),
        topic: 'interf_mech',
        category: 'formula',
        type: 'tf4',
        difficulty: 'Vận dụng',
        time: 60,
        isGenerated: true,
        question: `Hai nguồn sóng mặt nước kết hợp **cùng pha** $A, B$ cách nhau $AB = ${AB}\\text{ cm}$ tạo hệ vân giao thoa ổn định với bước sóng $\\lambda = ${lam}\\text{ cm}$. Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Đếm cực đại bằng $-AB/\\lambda < k < AB/\\lambda$; cực tiểu bằng $-AB/\\lambda - 0{,}5 < k < AB/\\lambda - 0{,}5$.',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: Hai nguồn cùng pha nên đường trung trực ($d_2 - d_1 = 0$) là cực đại bậc $0$.`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: $-${fmtTexNum(AB / lam)} < k < ${fmtTexNum(AB / lam)} \\Rightarrow$ có **${maxCount}** cực đại.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: $-${fmtTexNum(AB / lam + 0.5)} < k < ${fmtTexNum(AB / lam - 0.5)} \\Rightarrow$ có **${minCount}** cực tiểu.`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: Hai cực đại liên tiếp trên đoạn nối hai nguồn cách nhau $\\frac{\\lambda}{2} = ${fmtTexNum(lam / 2)}\\text{ cm}$.`
        ],
        trap: 'Bẫy phổ biến: khoảng cách giữa hai cực đại liên tiếp trên đoạn $AB$ là $\\lambda/2$, KHÔNG phải $\\lambda$!'
      };
    },
    young() {
      const a = pick([1.0, 1.2, 1.5]);
      const D = pick([1.5, 2.0, 2.5]);
      const lam = pick([0.48, 0.54, 0.60]);
      const i = round2((lam * D) / a);
      const kTest = pick([2, 3, 4]);
      const xS = round2(kTest * i);
      const xT = round2((kTest - 0.5) * i);
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[1] = false;
      if (useFalse.every(v0 => !v0)) useFalse[3] = true;
      const statements = [
        {
          text: `a) Khoảng vân giao thoa trên màn bằng $${useFalse[0] ? round2(i * 2) : i}\\text{ mm}$.`,
          correct: !useFalse[0]
        },
        {
          text: `b) Tại vị trí cách vân trung tâm $x = ${fmtTexNum(xS)}\\text{ mm}$ là ${useFalse[1] ? `vân tối thứ ${kTest}` : `vân sáng bậc ${kTest}`}.`,
          correct: !useFalse[1]
        },
        {
          text: `c) Tại vị trí cách vân trung tâm $x = ${fmtTexNum(xT)}\\text{ mm}$ là ${useFalse[2] ? `vân tối thứ ${kTest - 1}` : `vân tối thứ ${kTest}`}.`,
          correct: !useFalse[2]
        },
        {
          text: `d) Nếu ${useFalse[3] ? 'giảm' : 'tăng'} khoảng cách $D$ từ hai khe đến màn thì khoảng vân $i$ sẽ tăng lên.`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfyng'),
        topic: 'young',
        category: 'formula',
        type: 'tf4',
        difficulty: 'Vận dụng',
        time: 60,
        isGenerated: true,
        question: `Trong thí nghiệm Y-âng về giao thoa ánh sáng đơn sắc: $a = ${fmtTexNum(a)}\\text{ mm}$, $D = ${fmtTexNum(D)}\\text{ m}$, $\\lambda = ${fmtTexNum(lam)}\\,\\mu\\text{m}$. Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Dùng $i = \\frac{\\lambda D}{a}$ (mm), rồi xét tỉ số $x/i$: nguyên là sáng, $n + 0{,}5$ là **vân tối thứ $(n + 1)$**!',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: $i = \\frac{${fmtTexNum(lam)}\\cdot ${fmtTexNum(D)}}{${fmtTexNum(a)}} = ${fmtTexNum(i)}\\text{ mm}$.`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: $\\frac{x}{i} = ${kTest}$ (nguyên) $\\Rightarrow$ vân sáng bậc ${kTest}.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: $\\frac{x}{i} = ${fmtTexNum(kTest - 0.5)} = ${kTest - 1} + 0{,}5 \\Rightarrow$ **vân tối thứ ${kTest}**.`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: Vì $i = \\frac{\\lambda D}{a}$ tỉ lệ thuận với $D$ nên tăng $D$ thì $i$ tăng.`
        ],
        trap: `Ý c) gài bẫy kinh điển: $x/i = ${fmtTexNum(kTest - 0.5)}$ là vân tối thứ **${kTest}**, không phải thứ ${kTest - 1}!`
      };
    },
    standing() {
      const fmin = pick([10, 15, 20, 25]);
      const k = pick([2, 3, 4]);
      const fCur = (2 * k + 1) * fmin;
      const nodes = k + 1;
      const useFalse = [Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5, Math.random() < 0.5];
      if (useFalse.every(Boolean)) useFalse[2] = false;
      if (useFalse.every(v0 => !v0)) useFalse[0] = true;
      const statements = [
        {
          text: `a) Khi rung ở tần số $f = ${fCur}\\text{ Hz}$, trên dây có $${useFalse[0] ? nodes + 1 : nodes}$ nút sóng (kể cả đầu cố định).`,
          correct: !useFalse[0]
        },
        {
          text: `b) Tần số tiếp theo ngay sau $${fCur}\\text{ Hz}$ tạo sóng dừng trên dây là $${useFalse[1] ? fCur + fmin : fCur + 2 * fmin}\\text{ Hz}$.`,
          correct: !useFalse[1]
        },
        {
          text: `c) Khoảng cách giữa hai nút sóng liên tiếp luôn bằng $${useFalse[2] ? 'một bước sóng $\\lambda$' : 'nửa bước sóng $\\lambda/2$'}$.`,
          correct: !useFalse[2]
        },
        {
          text: `d) Tại đầu cố định, sóng tới và sóng phản xạ luôn ${useFalse[3] ? 'cùng pha' : 'ngược pha'} nhau.`,
          correct: !useFalse[3]
        }
      ];
      return {
        id: genId('tfstd'),
        topic: 'standing',
        category: 'theory',
        type: 'tf4',
        difficulty: 'Siêu khó',
        time: 60,
        isGenerated: true,
        question: `Một sợi dây đàn hồi có **1 đầu cố định và 1 đầu tự do** có tần số cơ bản (nhỏ nhất tạo sóng dừng) là $f_{\\min} = ${fmin}\\text{ Hz}$. Đang kích thích dây ở tần số $f = ${fCur}\\text{ Hz}$. Xét tính **ĐÚNG / SAI** của 4 nhận định sau:`,
        statements,
        hint: 'Nhớ 1 đầu tự do chỉ có **họa âm lẻ** $(2k+1)f_{\\min}$, sóng phản xạ tại vật cản cố định bị đổi pha $\\pi$ (ngược pha)!',
        steps: [
          `a) ${statements[0].correct ? 'ĐÚNG' : 'SAI'}: $f/f_{\\min} = ${2 * k + 1} = 2\\cdot ${k} + 1 \\Rightarrow$ có $k + 1 = ${nodes}$ nút (= số bụng).`,
          `b) ${statements[1].correct ? 'ĐÚNG' : 'SAI'}: Họa âm lẻ kế tiếp là $(2k+3)f_{\\min} = ${fCur} + 2\\cdot ${fmin} = ${fCur + 2 * fmin}\\text{ Hz}$.`,
          `c) ${statements[2].correct ? 'ĐÚNG' : 'SAI'}: Hai nút liên tiếp (hoặc hai bụng liên tiếp) cách nhau $\\lambda/2$.`,
          `d) ${statements[3].correct ? 'ĐÚNG' : 'SAI'}: Tại đầu cố định, sóng phản xạ **ngược pha** sóng tới nên triệt tiêu thành nút sóng.`
        ],
        trap: 'Cực dễ sập ý b): với 1 đầu tự do phải cộng $2f_{\\min}$, KHÔNG cộng $f_{\\min}$!'
      };
    }
  };

  function generateFromTemplateList(templates, mode = null) {
    if (!templates.length) return null;
    const tpl = pick(templates);
    return tpl.build(mode);
  }

  function matchLevelFilter(q, levelKey) {
    if (!levelKey || levelKey === 'all') return true;
    if (levelKey === 'basic') return ['Nền tảng', 'Thông hiểu'].includes(q.difficulty);
    if (levelKey === 'apply') return q.difficulty === 'Vận dụng';
    if (levelKey === 'hard') return ['Siêu khó', 'Cực hạn'].includes(q.difficulty);
    return true;
  }

  // ==================== PUBLIC API ====================
  function generateForPractice(opts = {}) {
    const topics = (opts.topics && opts.topics.length) ? opts.topics : TOPIC_IDS;
    const typeFilter = opts.type || 'all';
    const levelFilter = opts.level || 'all';
    const count = Math.max(1, Number(opts.count) || 15);
    const out = [];

    for (let i = 0; i < count; i++) {
      const topic = topics[i % topics.length];
      let chosenType = typeFilter;
      if (typeFilter === 'all') {
        const r = Math.random();
        chosenType = r < 0.5 ? 'mcq' : (r < 0.72 ? 'tf4' : 'input');
      }

      let q = null;
      if (chosenType === 'tf4') {
        q = TF4_TEMPLATES[topic] ? TF4_TEMPLATES[topic]() : null;
      } else {
        const cands = CALC_TEMPLATES.filter(t => t.topic === topic);
        for (let attempt = 0; attempt < 5; attempt++) {
          const item = generateFromTemplateList(cands, chosenType);
          if (item && matchLevelFilter(item, levelFilter)) { q = item; break; }
          if (item && attempt === 4) q = item;
        }
      }
      if (q) out.push(q);
    }
    return shuffle(out);
  }

  function generateForKahoot(opts = {}) {
    const topics = (opts.topics && opts.topics.length) ? opts.topics : TOPIC_IDS;
    const category = opts.category || 'all';
    const difficulty = opts.difficulty || 'all';
    const count = Math.max(1, Number(opts.count) || 15);
    const out = [];

    for (let i = 0; i < count; i++) {
      const topic = topics[i % topics.length];
      let q = null;
      if (category === 'theory' && TF4_TEMPLATES[topic]) {
        q = TF4_TEMPLATES[topic]();
      } else {
        const wantTf4 = category === 'all' && Math.random() < 0.2;
        if (wantTf4 && TF4_TEMPLATES[topic]) {
          q = TF4_TEMPLATES[topic]();
        } else {
          const mode = Math.random() < 0.78 ? 'mcq' : 'input';
          const cands = CALC_TEMPLATES.filter(t => t.topic === topic);
          for (let attempt = 0; attempt < 6; attempt++) {
            const item = generateFromTemplateList(cands, mode);
            if (!item) continue;
            if (difficulty === 'all' || item.difficulty === difficulty) {
              q = item;
              break;
            }
            if (attempt === 5) q = item;
          }
        }
      }
      if (q) out.push(q);
    }
    return shuffle(out);
  }

  function computeTopicWeights(allBank, wrongSet, smartFocus) {
    const weights = {};
    TOPIC_IDS.forEach(id => { weights[id] = 1; });
    if (!smartFocus) return weights;
    const qMap = new Map(allBank.map(q => [q.id, q]));
    wrongSet.forEach(id => {
      const q = qMap.get(id);
      if (q && weights[q.topic] !== undefined) weights[q.topic] += 2;
    });
    return weights;
  }

  function weightedTopicPick(weights) {
    const entries = Object.entries(weights);
    const total = entries.reduce((s, [, w]) => s + w, 0);
    let r = Math.random() * total;
    for (const [tid, w] of entries) {
      r -= w;
      if (r <= 0) return tid;
    }
    return entries[0][0];
  }

  function pickBankQuestion(pool, usedIds, seenSet, smartFocus) {
    const avail = pool.filter(q => !usedIds.has(q.id));
    if (!avail.length) return null;
    if (smartFocus) {
      const unseen = avail.filter(q => !seenSet.has(q.id));
      if (unseen.length) return pick(unseen);
    }
    return pick(avail);
  }

  function matchExamLevelBank(q, level) {
    if (level === 1) return ['Nền tảng', 'Thông hiểu', 'Vận dụng'].includes(q.difficulty);
    if (level === 2) return ['Thông hiểu', 'Vận dụng', 'Siêu khó'].includes(q.difficulty);
    if (level === 3) return ['Vận dụng', 'Siêu khó', 'Cực hạn'].includes(q.difficulty);
    return ['Siêu khó', 'Cực hạn'].includes(q.difficulty);
  }

  function buildSmartExam(level = 2, allBankQuestions = [], opts = {}) {
    const lv = Math.max(1, Math.min(4, Number(level) || 2));
    const smartFocus = opts.smartFocus !== false;
    const seenSet = getSeenSet();
    const wrongSet = new Set(loadArr(WRONG_KEY));
    const weights = computeTopicWeights(allBankQuestions, wrongSet, smartFocus);

    const usedIds = new Set();
    const generatedQuestions = [];
    const part1 = [];
    const part2 = [];
    const part3 = [];

    const genRatio = lv === 1 ? 0.45 : (lv === 2 ? 0.55 : 0.65);

    const getBankPool = (topic, type) => {
      let pool = allBankQuestions.filter(q => q.topic === topic && q.type === type && matchExamLevelBank(q, lv));
      if (!pool.length) pool = allBankQuestions.filter(q => q.topic === topic && q.type === type);
      if (!pool.length) pool = allBankQuestions.filter(q => q.type === type);
      return pool;
    };

    const tryGenerate = (topic, type) => {
      if (type === 'tf4') {
        return TF4_TEMPLATES[topic] ? TF4_TEMPLATES[topic]() : null;
      }
      let cands = CALC_TEMPLATES.filter(t => t.topic === topic && t.levels.includes(lv));
      if (!cands.length) cands = CALC_TEMPLATES.filter(t => t.topic === topic);
      return generateFromTemplateList(cands, type);
    };

    // Phần I: 12 MCQ (mỗi chủ đề ít nhất 1, còn lại ưu tiên chủ đề yếu)
    const p1Topics = shuffle(TOPIC_IDS).slice();
    while (p1Topics.length < 12) p1Topics.push(weightedTopicPick(weights));
    p1Topics.forEach(topic => {
      let q = null;
      if (Math.random() < genRatio) q = tryGenerate(topic, 'mcq');
      if (!q) q = pickBankQuestion(getBankPool(topic, 'mcq'), usedIds, seenSet, smartFocus);
      if (!q) q = tryGenerate(topic, 'mcq');
      if (q) {
        usedIds.add(q.id);
        if (q.isGenerated) generatedQuestions.push(q);
        part1.push(q.id);
      }
    });

    // Phần II: 4 TF4 từ 4 chủ đề khác nhau (ưu tiên chủ đề yếu)
    const p2PoolTopics = TOPIC_IDS.slice().sort((a, b) => (weights[b] - weights[a]) + (Math.random() - 0.5) * 1.5);
    const p2Topics = p2PoolTopics.slice(0, 4);
    p2Topics.forEach(topic => {
      let q = null;
      if (Math.random() < genRatio) q = tryGenerate(topic, 'tf4');
      if (!q) q = pickBankQuestion(getBankPool(topic, 'tf4'), usedIds, seenSet, smartFocus);
      if (!q) q = tryGenerate(topic, 'tf4');
      if (q) {
        usedIds.add(q.id);
        if (q.isGenerated) generatedQuestions.push(q);
        part2.push(q.id);
      }
    });

    // Phần III: 6 Input (đúng 6 chủ đề, mỗi chủ đề 1 câu)
    shuffle(TOPIC_IDS).forEach(topic => {
      let q = null;
      if (Math.random() < genRatio + 0.15) q = tryGenerate(topic, 'input');
      if (!q) q = pickBankQuestion(getBankPool(topic, 'input'), usedIds, seenSet, smartFocus);
      if (!q) q = tryGenerate(topic, 'input');
      if (q) {
        usedIds.add(q.id);
        if (q.isGenerated) generatedQuestions.push(q);
        part3.push(q.id);
      }
    });

    const levelMeta = {
      1: { name: 'Nền Tảng', time: 45, color: '#257a4c', target: 'Mục tiêu 7,0 – 8,0+' },
      2: { name: 'Chuẩn HK1', time: 50, color: '#18566d', target: 'Mục tiêu 8,5 – 9,0+' },
      3: { name: 'Vận Dụng Cao', time: 50, color: '#c88a14', target: 'Mục tiêu 9,5+' },
      4: { name: 'Boss Cực Hạn', time: 50, color: '#d63649', target: 'Mục tiêu 10,0' }
    }[lv];

    const code = Math.floor(1000 + Math.random() * 9000);
    const examObj = {
      id: `smart_lv${lv}_${Date.now().toString(36)}`,
      level: lv,
      isSmart: true,
      badge: `🎲 Đề Sinh Cấp ${lv} (#${code})`,
      title: `Đề Thi Thử Thông Minh — ${levelMeta.name} #${code}`,
      subtitle: `${generatedQuestions.length} câu sinh số mới hoàn toàn + ${22 - generatedQuestions.length} câu chọn lọc ${smartFocus ? 'ưu tiên câu yếu/chưa làm' : 'ngẫu nhiên'}.`,
      targetScore: levelMeta.target,
      timeMinutes: levelMeta.time,
      color: levelMeta.color,
      part1,
      part2,
      part3
    };

    return { examObj, generatedQuestions };
  }

  window.VL11Generator = {
    generateForPractice,
    generateForKahoot,
    buildSmartExam,
    markSeen,
    getSeenCount,
    templateCount: CALC_TEMPLATES.length + Object.keys(TF4_TEMPLATES).length
  };
})();
