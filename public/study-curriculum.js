// Chương trình Học & Ôn Tập Vật Lí 11 HK1 — Bám sát 7 đề HK1 + CĐ8 + CĐ9 + CĐ10
// Gồm 6 chủ đề: Lý thuyết & Bảng so sánh, Bẫy chết người, Công thức Gốc -> Biến đổi, 20 Dạng bài đặc trưng & khó

window.STUDY_MODULES = [
  // ==================== 1. DAO ĐỘNG & NĂNG LƯỢNG ====================
  {
    id: 'oscillation',
    title: 'Dao động điều hòa & Năng lượng',
    subtitle: 'Phương trình x–v–a, đồ thị động năng/thế năng, tắt dần, cưỡng bức & cộng hưởng',
    weight: 'Trọng tâm 2,0 – 2,5 điểm HK1',
    theory: [
      {
        heading: '1. Hệ thống phương trình & độ lệch pha',
        bullets: [
          'Li độ: $x = A\\cos(\\omega t + \\varphi_0)$; đại lượng $\\omega$ là tần số góc (rad/s), $(\\omega t + \\varphi_0)$ là pha dao động đặc trưng cho **trạng thái dao động** tại thời điểm $t$.',
          'Vận tốc: $v = x\' = -\\omega A\\sin(\\omega t + \\varphi_0) = \\omega A\\cos\\left(\\omega t + \\varphi_0 + \\frac{\\pi}{2}\\right)$ $\\Rightarrow$ **sớm pha $\\frac{\\pi}{2}$** so với li độ.',
          'Gia tốc: $a = v\' = -\\omega^2 x = \\omega^2 A\\cos(\\omega t + \\varphi_0 + \\pi)$ $\\Rightarrow$ **sớm pha $\\frac{\\pi}{2}$** so với vận tốc, **ngược pha ($\\pi$)** với li độ.',
          'Chu kì con lắc lò xo: $T = 2\\pi\\sqrt{\\frac{m}{k}}$. Chu kì nhỏ con lắc đơn: $T = 2\\pi\\sqrt{\\frac{l}{g}}$ (**KHÔNG** phụ thuộc khối lượng vật nặng).'
        ]
      },
      {
        heading: '2. Động năng, Thế năng & Cơ năng',
        bullets: [
          'Động năng $W_đ = \\frac{1}{2}mv^2$ và thế năng $W_t = \\frac{1}{2}kx^2 = \\frac{1}{2}m\\omega^2 x^2$ biến thiên tuần hoàn với chu kì $T\' = \\frac{T}{2}$ (tần số $f\' = 2f$).',
          'Cơ năng $W = W_đ + W_t = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$ được **bảo toàn** (hằng số, KHÔNG biến thiên tuần hoàn!).',
          'Khi đi từ **VTCB ra biên**: $|x|$ tăng $\\Rightarrow W_t$ tăng, $W_đ$ giảm, $|v|$ giảm, $|a|$ tăng. Khi đi từ **biên về VTCB**: ngược lại.'
        ]
      },
      {
        heading: '3. Phân biệt Dao động tắt dần — Duy trì — Cưỡng bức — Cộng hưởng',
        table: {
          headers: ['Loại dao động', 'Nguyên nhân / Đặc điểm', 'Tần số & Biên độ', 'Ví dụ thực tế'],
          rows: [
            ['Tắt dần', 'Có lực cản / ma sát làm cơ năng giảm dần', 'Biên độ & cơ năng giảm dần; tần số xấp xỉ $f_0$', 'Giảm xóc ô tô/xe máy, chuông rung yếu dần'],
            ['Cưỡng bức', 'Chịu ngoại lực tuần hoàn $F = F_0\\cos(\\omega t)$', '$f = f_{\\text{ngl}}$; biên độ phụ thuộc $F_0$, lực cản & $|f - f_0|$', 'Nôi tự động, máy rung sàng vật liệu'],
            ['Cộng hưởng', 'Khi $f_{\\text{ngl}} = f_0$ (độ lệch tần số = 0)', 'Biên độ đạt **cực đại**; lực cản càng nhỏ đỉnh càng nhọn', 'Hộp cộng hưởng đàn guitar (có lợi); cầu sập (có hại)']
          ]
        }
      }
    ],
    traps: [
      'Cơ năng biến thiên tuần hoàn theo thời gian là **SAI** — cơ năng không đổi (chỉ động năng và thế năng biến thiên với chu kì $T/2$).',
      'Gia tốc và vận tốc **vuông pha** (lệch $\\pi/2$), KHÔNG phải ngược pha! Khi $a = 0$ (tại VTCB) thì $v$ cực đại hoặc cực tiểu ($\\pm v_{\\max}$).',
      'Trong dao động tắt dần, **KHÔNG** phải cả động năng và thế năng cùng giảm liên tục — chúng vẫn luân phiên chuyển hóa, chỉ có **cơ năng** giảm dần.',
      'Khi đọc đồ thị $W_đ(t)$: khoảng thời gian giữa 2 lần liên tiếp $W_đ = 0$ là $\\frac{T}{2}$, nên phải **nhân đôi** để ra $T$ của dao động!',
      'Đọc kỹ câu hỏi "cách **vị trí biên** gần nhất đoạn $d$": li độ là $|x| = A - d$, KHÔNG phải $x = d$!',
      'Khi ngừng ngoại lực cưỡng bức, vật **KHÔNG** đứng yên ngay mà tiếp tục dao động tự do (rồi tắt dần nếu có lực cản).'
    ],
    formulas: [
      {
        name: 'Khử biên độ A từ 2 thời điểm (x₁, v₁) và (x₂, v₂)',
        origin: '$A^2 = x_1^2 + \\dfrac{v_1^2}{\\omega^2} = x_2^2 + \\dfrac{v_2^2}{\\omega^2}$',
        transform: '$\\omega = \\sqrt{\\dfrac{v_1^2 - v_2^2}{x_2^2 - x_1^2}} \\Rightarrow T = \\dfrac{2\\pi}{\\omega}$',
        note: 'Chú ý thứ tự $x_2^2 - x_1^2$ ở mẫu ngược với $v_1^2 - v_2^2$ ở tử.'
      },
      {
        name: 'Khử 1/2·m·ω² theo tỉ số thế năng (bài ngưỡng cảm biến)',
        origin: '$W_t = W - W_đ = \\dfrac{1}{2}m\\omega^2 x^2$',
        transform: '$\\dfrac{x^2}{x_1^2} = \\dfrac{W - W_{đ}}{W - W_{đ1}} \\Rightarrow |x| = |x_1|\\sqrt{\\dfrac{W - W_đ}{W - W_{đ1}}}$',
        note: 'Tránh nhầm lập tỉ số trực tiếp $W_đ$ với $x^2$.'
      },
      {
        name: 'Tìm nhanh |x| và |v| khi Wđ = n·Wt',
        origin: '$W = W_đ + W_t = (n + 1)W_t = \\dfrac{n+1}{n}W_đ$',
        transform: '$|x| = \\dfrac{A}{\\sqrt{n + 1}};\\qquad |v| = v_{\\max}\\sqrt{\\dfrac{n}{n + 1}}$',
        note: 'Khi $W_đ = 3W_t \\Rightarrow |x| = A/2$ nhưng $|v| = v_{\\max}\\sqrt{3}/2$!'
      },
      {
        name: 'Động năng khi biết độ cứng k và li độ x',
        origin: '$W_đ = W - W_t$',
        transform: '$W_đ = \\dfrac{1}{2}k(A^2 - x^2) \\quad (\\text{đổi } A, x \\text{ sang m})$',
        note: 'Kiểm tra kết quả ra J hay mJ ($1\\text{ J} = 1000\\text{ mJ}$).'
      },
      {
        name: 'Năng lượng tiêu hao trong dao động tắt dần',
        origin: '$W = \\dfrac{1}{2}kA^2 \\propto A^2$',
        transform: '$\\Delta W = \\dfrac{1}{2}k(A_0^2 - A^2);\\qquad \\dfrac{\\Delta W}{W_0} = 1 - \\left(\\dfrac{A}{A_0}\\right)^2$',
        note: 'Giảm $20\\%$ biên độ $\\Rightarrow$ mất $36\\%$ cơ năng (không phải $40\\%$!).'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Ngưỡng động năng an toàn (Khử ẩn mω²)',
        level: 'Vận dụng cao',
        method: [
          'Chuyển điều kiện giới hạn động năng $W_đ \\le W_{đ0}$ thành điều kiện thế năng $W_t = W - W_đ \\ge W - W_{đ0}$.',
          'Tính thế năng $W_{t1} = W - W_{đ1}$ tại trạng thái $(x_1, W_{đ1})$ đã biết.',
          'Lập tỉ số $\\frac{x^2}{x_1^2} = \\frac{W_t}{W_{t1}}$ để khử hẳn $\\frac{1}{2}m\\omega^2$, rồi khai căn tìm $|x|_{\\min}$.'
        ],
        example: {
          problem: 'Một cơ cấu dao động điều hòa có cơ năng $W = 180\\text{ mJ}$. Tại $x_1 = 3\\text{ cm}$ động năng bằng $160\\text{ mJ}$. Bộ phận đo chỉ hoạt động khi $W_đ \\le 100\\text{ mJ}$. Tính độ lớn li độ nhỏ nhất để bộ phận đo hoạt động.',
          steps: [
            'Tại $x_1 = 3\\text{ cm}$: $W_{t1} = 180 - 160 = 20\\text{ mJ}$.',
            'Điều kiện hoạt động: $W_đ \\le 100\\text{ mJ} \\Leftrightarrow W_t \\ge 180 - 100 = 80\\text{ mJ}$.',
            'Lập tỉ số: $\\frac{x^2}{x_1^2} = \\frac{W_t}{W_{t1}} \\ge \\frac{80}{20} = 4 \\Rightarrow |x| \\ge 2|x_1| = 6\\text{ cm}$.'
          ],
          finalAnswer: '$|x|_{\\min} = 6\\text{ cm}$'
        }
      },
      {
        name: 'Dạng 2: Đọc đồ thị động năng Wđ(t) tìm biên độ A',
        level: 'Vận dụng cao',
        method: [
          'Đọc đỉnh đồ thị để xác định cơ năng toàn phần $W = W_{đ\\max}$.',
          'Đọc chu kì tuần hoàn của đồ thị động năng $T\'$ (từ $0 \\to \\max \\to 0$ hoặc giữa 2 đỉnh liên tiếp), rồi nhân đôi: $T = 2T\'$.',
          'Rút $A = \\sqrt{\\frac{2W}{m\\omega^2}} = \\sqrt{\\frac{2T^2 W}{4\\pi^2 m}}$ (đổi $m$ sang kg, $W$ sang J).'
        ],
        example: {
          problem: 'Con lắc lò xo có $m = 200\\text{ g}$ dao động điều hòa. Đồ thị động năng như hình vẽ (đỉnh $90\\text{ mJ}$, chu kì đồ thị $0{,}30\\text{ s}$). Lấy $\\pi^2 = 10$. Tìm biên độ dao động $A$.',
          svg: 'wd_graph',
          steps: [
            'Từ đồ thị: $W = 90\\text{ mJ} = 0{,}09\\text{ J}$ và $T\' = 0{,}30\\text{ s}$.',
            'Chu kì dao động của vật: $T = 2T\' = 0{,}60\\text{ s} \\Rightarrow \\omega = \\frac{2\\pi}{0{,}6} = \\frac{10\\pi}{3}\\text{ rad/s}$.',
            '$A = \\sqrt{\\frac{2\\cdot 0{,}09}{0{,}2\\cdot \\frac{100\\cdot 10}{9}}} = \\sqrt{0{,}0081} = 0{,}09\\text{ m} = 9\\text{ cm}$.'
          ],
          finalAnswer: '$A = 9{,}0\\text{ cm}$'
        }
      },
      {
        name: 'Dạng 3: Tìm ω, T, A từ 2 cặp (x, v) độc lập thời gian',
        level: 'Đặc trưng',
        method: [
          'Áp dụng công thức khử $A$: $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$.',
          'Tính $T = \\frac{2\\pi}{\\omega}$ và thay ngược vào $A = \\sqrt{x_1^2 + \\frac{v_1^2}{\\omega^2}}$.',
          'Nếu hỏi quãng đường trong $n\\cdot \\frac{T}{2}$ chu kì thì dùng thẳng $S = n\\cdot 2A$.'
        ],
        example: {
          problem: 'Vật dao động điều hòa qua $x_1 = 3\\text{ cm}$ có tốc độ $8\\pi\\text{ cm/s}$; qua $x_2 = -4\\text{ cm}$ có tốc độ $6\\pi\\text{ cm/s}$. Tính chu kì $T$ và biên độ $A$.',
          steps: [
            '$\\omega = \\sqrt{\\frac{(8\\pi)^2 - (6\\pi)^2}{(-4)^2 - 3^2}} = \\sqrt{\\frac{28\\pi^2}{7}} = 2\\pi\\text{ rad/s}$.',
            'Chu kì: $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{2\\pi} = 1\\text{ s}$.',
            'Biên độ: $A = \\sqrt{3^2 + \\left(\\frac{8\\pi}{2\\pi}\\right)^2} = \\sqrt{9 + 16} = 5\\text{ cm}$.'
          ],
          finalAnswer: '$T = 1\\text{ s};\\quad A = 5\\text{ cm}$'
        }
      }
    ]
  },

  // ==================== 2. SÓNG CƠ, ĐỒ THỊ & SÓNG ÂM ====================
  {
    id: 'waves',
    title: 'Sóng cơ, Đồ thị sóng & Sóng âm',
    subtitle: 'Sóng ngang/dọc, phương trình sóng, đọc chiều truyền trên đồ thị, phản xạ âm, sai số đo v',
    weight: 'Trọng tâm 1,5 – 2,0 điểm HK1',
    theory: [
      {
        heading: '1. Bản chất sóng cơ & phân loại',
        bullets: [
          'Sóng cơ là sự lan truyền dao động (biến dạng cơ) trong môi trường vật chất đàn hồi. Quá trình truyền sóng là quá trình **truyền năng lượng & pha dao động**, **KHÔNG** truyền phần tử vật chất.',
          '**Sóng ngang**: phần tử dao động vuông góc phương truyền sóng (sóng trên dây, mặt nước). **Sóng dọc**: phần tử dao động trùng phương truyền sóng (sóng âm trong khí/lỏng, lò xo nén dãn).',
          'Sóng cơ **KHÔNG** truyền được trong chân không. Khi truyền từ môi trường này sang môi trường khác, **tần số $f$ không đổi**, tốc độ $v$ và bước sóng $\\lambda$ cùng tăng hoặc cùng giảm.'
        ]
      },
      {
        heading: '2. Phân vùng sóng âm & Thí nghiệm đo sóng âm',
        bullets: [
          'Hạ âm: $f < 16\\text{ Hz}$. Âm nghe được: $16\\text{ Hz} \\le f \\le 20\\,000\\text{ Hz}$. Siêu âm: $f > 20\\,000\\text{ Hz}$ (dùng trong siêu âm y học, sonar).',
          'Thí nghiệm đo $f$ bằng **dao động kí điện tử**: âm thoa & búa cao su tạo âm chuẩn; micro chuyển sóng âm thành tín hiệu điện; màn hình hiển thị đồ thị $u(t)$ theo thời gian ($T = N_{\\text{ô}}\\cdot \\tau_{\\text{ms/ô}}$).'
        ]
      },
      {
        heading: '3. Quy tắc vàng đọc đồ thị sóng u(x)',
        table: {
          headers: ['Phương pháp', 'Cách làm nhanh 3 giây', 'Kết luận'],
          rows: [
            ['Phép dịch đồ thị', 'Tưởng tượng nhích đường sóng một đoạn nhỏ $\\Delta x$ theo chiều truyền', 'Đường mới nằm CAO hơn đường cũ $\\Rightarrow$ điểm ĐI LÊN'],
            ['Quy tắc sườn', 'Đứng ở đỉnh sóng nhìn về phía sóng đi tới (sườn trước)', 'Sườn trước (đón sóng): ĐI LÊN; Sườn sau: ĐI XUỐNG']
          ]
        }
      }
    ],
    traps: [
      'Cực dễ nhầm **tốc độ truyền sóng** $v = \\lambda f$ (phụ thuộc bản chất môi trường) với **tốc độ dao động cực đại của phần tử** $v_{\\max} = \\omega A$ (phụ thuộc biên độ).',
      'Trong phương trình $u = A\\cos(\\omega t - bx)$, luôn kiểm tra kỹ đơn vị của $u$ và $x$ (hay lệch $u$ bằng cm/mm nhưng $x$ bằng m)!',
      'Đếm $n$ đỉnh/ngọn sóng liên tiếp chỉ có **$(n - 1)$** bước sóng $\\lambda$ (hoặc $(n-1)$ chu kì $T$).',
      'Khi tính **sai số gián tiếp** của tích $v = \\lambda f$, phải **cộng sai số tỉ đối** $\\frac{\\Delta v}{\\bar{v}} = \\frac{\\Delta\\lambda}{\\bar{\\lambda}} + \\frac{\\Delta f}{\\bar{f}}$, TUYỆT ĐỐI không nhân $\\Delta\\lambda\\cdot\\Delta f$!',
      'Bài toán tàu hú còi giữa đảo & vách núi: $\\frac{2(L-x)}{v} = \\Delta t$ cho ra khoảng cách đến **VÁCH NÚI** ($L-x$), đọc kỹ đề hỏi đến ĐẢO hay VÁCH NÚI!'
    ],
    formulas: [
      {
        name: 'Tỉ số tốc độ truyền sóng và v_max phần tử',
        origin: '$v = \\lambda f;\\qquad v_{\\max} = \\omega A = 2\\pi f A$',
        transform: '$\\dfrac{v}{v_{\\max}} = \\dfrac{\\lambda}{2\\pi A}$ (đổi $\\lambda, A$ cùng đơn vị!)',
        note: 'Khử gọn tần số $f$ ngay từ đầu.'
      },
      {
        name: 'Chặn v hoặc f theo độ lệch pha hai điểm',
        origin: '$\\Delta\\varphi = \\dfrac{2\\pi d}{\\lambda} = \\dfrac{2\\pi f d}{v}$',
        transform: 'Cùng pha: $v = \\dfrac{fd}{k}$ | Ngược: $v = \\dfrac{2fd}{2k+1}$ | Vuông: $v = \\dfrac{4fd}{2k+1}$',
        note: 'Kẹp vào khoảng $(v_1; v_2)$ để lọc số nguyên $k \\in \\mathbb{Z}$.'
      },
      {
        name: 'Phản xạ âm (Tàu ở giữa đảo và vách núi)',
        origin: '$s_1 = x;\\qquad s_2 = 2(L - x) + x = 2L - x$',
        transform: '$\\Delta t = \\dfrac{s_2 - s_1}{v} = \\dfrac{2(L - x)}{v} \\Rightarrow x = L - \\dfrac{v\\Delta t}{2}$',
        note: '$x$ là khoảng cách tàu – đảo; $L - x$ là tàu – vách núi.'
      },
      {
        name: 'Cường độ & năng lượng sóng cầu',
        origin: '$I = \\dfrac{P}{4\\pi r^2} = \\dfrac{E}{S\\cdot t}$',
        transform: '$\\dfrac{I_2}{I_1} = \\left(\\dfrac{r_1}{r_2}\\right)^2;\\qquad E = I\\cdot S\\cdot t$',
        note: 'Khoảng cách tăng $n$ lần thì cường độ sóng giảm $n^2$ lần.'
      },
      {
        name: 'Sai số gián tiếp đo tốc độ truyền âm',
        origin: '$\\bar{v} = \\bar{\\lambda}\\cdot \\bar{f}$',
        transform: '$\\dfrac{\\Delta v}{\\bar{v}} = \\dfrac{\\Delta\\lambda}{\\bar{\\lambda}} + \\dfrac{\\Delta f}{\\bar{f}} \\Rightarrow \\Delta v = \\bar{v}\\left(\\dfrac{\\Delta\\lambda}{\\bar{\\lambda}} + \\dfrac{\\Delta f}{\\bar{f}}\\right)$',
        note: 'Nhớ đổi $\\lambda$ từ cm sang m khi tính $\\bar{v}$ (m/s).'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Chặn khoảng tốc độ / tần số (cùng – ngược – vuông pha)',
        level: 'Vận dụng cao',
        method: [
          'Đổi $d$ về cùng đơn vị với $v$ (m và m/s).',
          'Viết điều kiện pha tương ứng và rút đại lượng chưa biết ($v$ hoặc $f$) theo số nguyên $k$.',
          'Kẹp vào khoảng cho trước, chọn giá trị nguyên duy nhất của $k$ rồi tính ngược lại $v, f, \\lambda$.'
        ],
        example: {
          problem: 'Sóng có $f = 40\\text{ Hz}$. Hai điểm $A, B$ trên cùng phương truyền sóng cách nhau $20\\text{ cm}$ luôn dao động **ngược pha**. Biết $5\\text{ m/s} \\le v \\le 7\\text{ m/s}$. Tìm $v$ và $\\lambda$.',
          steps: [
            'Ngược pha: $d = (2k+1)\\frac{v}{2f} \\Rightarrow v = \\frac{2\\cdot 40\\cdot 0{,}2}{2k+1} = \\frac{16}{2k+1}\\text{ (m/s)}$.',
            'Kẹp khoảng: $5 \\le \\frac{16}{2k+1} \\le 7 \\Leftrightarrow 2{,}29 \\le 2k+1 \\le 3{,}2 \\Rightarrow 2k+1 = 3$ ($k = 1$).',
            'Vậy $v = \\frac{16}{3} \\approx 5{,}33\\text{ m/s}$ và $\\lambda = \\frac{v}{f} = \\frac{2}{15} \\approx 0{,}133\\text{ m}$.'
          ],
          finalAnswer: '$v \\approx 5{,}3\\text{ m/s};\\quad \\lambda \\approx 0{,}13\\text{ m}$'
        }
      },
      {
        name: 'Dạng 2: Xác định chiều truyền sóng & chiều dao động từ đồ thị u(x)',
        level: 'Đặc trưng',
        method: [
          'Thử dịch nhẹ toàn bộ đường sóng sang phải ($+Ox$): so sánh vị trí đường mới với đường cũ tại điểm đã biết.',
          'Nếu khớp hướng đi lên/đi xuống của điểm đó thì sóng truyền theo $+Ox$; nếu ngược lại thì sóng truyền theo $-Ox$.',
          'Dùng cùng đường sóng đã dịch đó để đọc ngay trạng thái đi lên/xuống của mọi điểm còn lại.'
        ],
        example: {
          problem: 'Dựa vào hình vẽ sóng ngang $u(x)$, tại thời điểm đang xét phần tử $M$ đang chuyển động đi lên. Hỏi sóng truyền theo chiều nào và điểm $N$ đang đi lên hay đi xuống?',
          svg: 'wave_dir',
          steps: [
            'Dịch nhẹ đường sóng sang phải ($+Ox$): tại $M$ (sườn phải đỉnh) đường mới cao hơn đường cũ $\\Rightarrow M$ đi lên (KHỚP giả thiết).',
            'Vậy sóng truyền theo chiều dương $Ox$.',
            'Tại $N$ (sườn đi lên từ đáy), đường mới nằm thấp hơn đường cũ $\\Rightarrow N$ đang đi xuống.'
          ],
          finalAnswer: 'Sóng truyền theo $+Ox$, điểm $N$ đi xuống'
        }
      },
      {
        name: 'Dạng 3: Âm phản xạ (Tàu giữa đảo & vách núi)',
        level: 'Vận dụng cao',
        method: [
          'Đặt $x$ là khoảng cách từ nguồn âm (tàu) đến người nghe (đảo); khoảng cách tàu tới vách núi là $L - x$.',
          'Âm trực tiếp đi $s_1 = x$; âm phản xạ đi $s_2 = 2(L - x) + x = 2L - x$.',
          'Giải $\\frac{s_2 - s_1}{v} = \\Delta t \\Leftrightarrow \\frac{2(L-x)}{v} = \\Delta t \\Rightarrow x$.'
        ],
        example: {
          problem: 'Người trên đảo cách vách núi $3\\,000\\text{ m}$. Tàu ở giữa hú còi một lần, người trên đảo nghe 2 tiếng cách nhau $4\\text{ s}$. Biết $v = 340\\text{ m/s}$. Tìm khoảng cách từ tàu đến đảo.',
          svg: 'ship_echo',
          steps: [
            'Hiệu quãng đường: $s_2 - s_1 = 2(3000 - x) = v\\Delta t = 340\\cdot 4 = 1360\\text{ m}$.',
            'Suy ra khoảng cách tàu đến vách núi: $3000 - x = 680\\text{ m}$.',
            'Khoảng cách từ tàu đến đảo: $x = 3000 - 680 = 2320\\text{ m}$.'
          ],
          finalAnswer: '$x = 2\\,320\\text{ m}$'
        }
      }
    ]
  },

  // ==================== 3. SÓNG ĐIỆN TỪ & ỨNG DỤNG ====================
  {
    id: 'em',
    title: 'Sóng điện từ & Thang sóng điện từ',
    subtitle: 'Bản chất E–B, 6 vùng sóng, tầng điện li, Radar phản xạ & Vệ tinh địa tĩnh',
    weight: 'Trọng tâm 1,5 – 2,0 điểm HK1 (CĐ8)',
    theory: [
      {
        heading: '1. Bản chất & tính chất cốt lõi (Chuẩn Chủ đề 8)',
        bullets: [
          'Sóng điện từ là sự lan truyền của **điện trường biến thiên** và **từ trường biến thiên** trong không gian.',
          'Là **sóng ngang**: $\\vec{E}$, $\\vec{B}$ và $\\vec{v}$ đôi một **vuông góc** nhau; đặc biệt $\\vec{E}$ và $\\vec{B}$ luôn dao động **CÙNG PHA**!',
          'Truyền được trong **chân không** (và cả môi trường vật chất) với tốc độ $c = 3\\cdot 10^8\\text{ m/s}$ (mọi loại sóng điện từ đều có cùng tốc độ $c$ trong chân không!).',
          'Tuân theo các quy luật: phản xạ, khúc xạ, giao thoa, nhiễu xạ; mang năng lượng; khi chuyển môi trường thì **tần số $f$ không đổi**.'
        ]
      },
      {
        heading: '2. Bảng Thang sóng điện từ (chuẩn PDF CĐ8 — bước sóng tăng dần ⟵)',
        table: {
          headers: ['Vùng bức xạ', 'Bước sóng (chân không)', 'Nguồn phát đặc trưng', 'Tính chất & Ứng dụng hay thi'],
          rows: [
            ['Tia gamma ($\\gamma$)', '$10^{-5}\\text{ nm} \\to 0{,}1\\text{ nm}$', 'Bên trong hạt nhân nguyên tử', 'Năng lượng lớn nhất; chữa ung thư, tìm khuyết tật sâu'],
            ['Tia X (Rơn-ghen)', '$30\\text{ pm} \\to 3\\text{ nm}$', 'Chùm electron động năng lớn đập vào kim loại nặng', 'Đâm xuyên mạnh; chụp X-quang, soi hành lí, chắn bằng **chì**'],
            ['Tia tử ngoại (UV)', '$10\\text{ nm} \\to 400\\text{ nm}$', 'Vật trên $2\\,000^\\circ\\text{C}$ (Mặt Trời, hồ quang, đèn hơi Hg)', 'Phát quang (soi tiền giả, vết nứt bề mặt), tiệt trùng; bị **thủy tinh & nước hấp thụ**'],
            ['Ánh sáng nhìn thấy', '$380\\text{ nm} \\to 760\\text{ nm}$', 'Mặt Trời, bóng đèn, ngọn lửa', 'Đỏ dài nhất ($0{,}76\\text{ }\\mu\\text{m}$), tím ngắn nhất ($0{,}38\\text{ }\\mu\\text{m}$)'],
            ['Tia hồng ngoại (IR)', '$0{,}76\\text{ }\\mu\\text{m} \\to 1\\text{ mm}$', 'Mọi vật $> 0\\text{ K}$ (cơ thể $37^\\circ\\text{C}$, bếp gas, điốt IR)', 'Tác dụng nhiệt mạnh; sấy khô, camera nhiệt, **remote tivi**'],
            ['Sóng vô tuyến', '$1\\text{ mm} \\to 100\\text{ km}$', 'Các ăng-ten dao động điện từ', 'Phát thanh, truyền hình, điện thoại, **khóa ô tô / cửa cuốn**, WiFi']
          ]
        }
      },
      {
        heading: '3. Phân biệt sóng vô tuyến qua Tầng điện li',
        bullets: [
          '**$10\\text{ m} \\to 1000\\text{ m}$** ($300\\text{ kHz} - 30\\text{ MHz}$): **bị tầng điện li phản xạ** $\\Rightarrow$ truyền thông tin rất xa vòng quanh Trái Đất.',
          '**VHF ($1 - 10\\text{ m}$), UHF ($10\\text{ cm} - 1\\text{ m}$), vi ba (vài cm)**: **KHÔNG bị tầng điện li phản xạ** $\\Rightarrow$ truyền thẳng cho truyền hình địa phương, **liên lạc vệ tinh**, mạng di động.'
        ]
      }
    ],
    traps: [
      'Bẫy **$\\vec{E}$ và $\\vec{B}$ vuông góc nhưng CÙNG PHA** — đề rất hay đánh tráo thành "vuông pha"!',
      'Bẫy **Remote**: điều khiển **tivi/điều hòa** dùng **tia hồng ngoại**; chìa khóa **ô tô/xe máy/cửa cuốn** dùng **sóng vô tuyến**!',
      'Bẫy **Lò vi sóng vs Lò nướng vs Ấm siêu tốc**: chỉ **lò vi sóng** dùng sóng điện từ kích thích phân tử nước; lò nướng/ấm đun làm nóng bằng truyền nhiệt/bức xạ nhiệt!',
      'Bẫy **Nguồn phát IR**: MỌI vật có nhiệt độ **$> 0\\text{ K}$** (KHÔNG phải $> 0^\\circ\\text{C}$!) đều phát tia hồng ngoại.',
      'Bẫy **Tia tử ngoại là dòng electron** là SAI — đó là cách tạo tia X; bản chất cả UV lẫn tia X đều là sóng điện từ!',
      'Bẫy **Radar & Đo khoảng cách Mặt Trăng**: sóng đi VÀ phản xạ về nên phải chia đôi: $d = \\frac{1}{2}c\\Delta t$!'
    ],
    formulas: [
      {
        name: 'Liên hệ bước sóng, tốc độ & đổi môi trường',
        origin: '$\\lambda_0 = c\\cdot T = \\dfrac{c}{f}$',
        transform: '$f = \\text{const} \\Rightarrow \\dfrac{v_2}{v_1} = \\dfrac{\\lambda_2}{\\lambda_1};\\qquad \\dfrac{f_1}{f_2} = \\dfrac{\\lambda_2}{\\lambda_1}$',
        note: 'Đổi chuẩn: $1\\text{ }\\mu\\text{m} = 10^{-6}\\text{ m} = 10^3\\text{ nm}$; $1\\text{ GHz} = 10^9\\text{ Hz}$.'
      },
      {
        name: 'Radar đo khoảng cách & tốc độ vật chuyển động',
        origin: 'Sóng đi và về tổng quãng đường $2d = c\\Delta t$',
        transform: '$d_1 = \\dfrac{1}{2}c\\Delta t_1;\\ d_2 = \\dfrac{1}{2}c\\Delta t_2 \\Rightarrow v_{\\text{tb}} = \\dfrac{|d_2 - d_1|}{t}$',
        note: 'Nhớ đổi $\\mu\\text{s} \\to 10^{-6}\\text{ s}$ và phút $\\to 60\\text{ s}$!'
      },
      {
        name: 'Vệ tinh địa tĩnh truyền sóng về mặt đất',
        origin: '$OA = h + R;\\ OB = R;\\ \\widehat{OBA} = 90^\\circ$',
        transform: '$t_{\\min} = \\dfrac{2h}{c};\\qquad t_{\\max} = \\dfrac{h + \\sqrt{h^2 + 2Rh}}{c}$',
        note: 'Nhớ nhân $10^3$ để đổi km sang m trước khi chia $c = 3\\cdot 10^8\\text{ m/s}$.'
      },
      {
        name: 'Cường độ sóng vô tuyến / bức xạ sao',
        origin: '$I = \\dfrac{P}{4\\pi r^2}$',
        transform: '$r = \\sqrt{\\dfrac{P}{4\\pi I}};\\qquad \\dfrac{r_2}{r_1} = \\sqrt{\\dfrac{I_1}{I_2}}$',
        note: 'Kiểm tra kỹ đơn vị kW $\\to$ W và km $\\to$ m.'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Anten Radar đo khoảng cách & tốc độ tàu/vật',
        level: 'Vận dụng cao',
        method: [
          'Tính khoảng cách ở hai lần phát: $d_1 = \\frac{1}{2}c\\Delta t_1$ và $d_2 = \\frac{1}{2}c\\Delta t_2$.',
          'Quãng đường vật đi được giữa hai lần phát: $s = |d_2 - d_1|$.',
          'Chia cho khoảng thời gian giữa hai lần phát (đổi phút ra giây): $v_{\\text{tb}} = \\frac{s}{t}$.'
        ],
        example: {
          problem: 'Radar phát sóng điện từ đến vật đang chạy ra xa. Lần 1 thu phản xạ sau $80\\text{ }\\mu\\text{s}$; sau $5\\text{ phút}$, lần 2 thu phản xạ sau $84\\text{ }\\mu\\text{s}$. Tính tốc độ trung bình của vật.',
          steps: [
            '$d_1 = \\frac{1}{2}\\cdot 3\\cdot 10^8\\cdot 80\\cdot 10^{-6} = 12\\,000\\text{ m}$.',
            '$d_2 = \\frac{1}{2}\\cdot 3\\cdot 10^8\\cdot 84\\cdot 10^{-6} = 12\\,600\\text{ m}$.',
            '$s = 12\\,600 - 12\\,000 = 600\\text{ m} \\Rightarrow v_{\\text{tb}} = \\frac{600}{5\\cdot 60} = 2\\text{ m/s}$.'
          ],
          finalAnswer: '$v_{\\text{tb}} = 2\\text{ m/s}$'
        }
      },
      {
        name: 'Dạng 2: Thời gian truyền sóng qua vệ tinh địa tĩnh',
        level: 'Vận dụng cao',
        method: [
          'Nhỏ nhất: sóng từ đài $D$ lên vệ tinh $A$ rồi dội thẳng về $D$ $\\Rightarrow t_{\\min} = \\frac{2h}{c}$.',
          'Lớn nhất: sóng từ $A$ truyền theo **tiếp tuyến $AB$** với Trái Đất ($OB \\perp AB$) $\\Rightarrow AB = \\sqrt{(h+R)^2 - R^2} = \\sqrt{h^2 + 2Rh}$.',
          'Tính $t_{\\max} = \\frac{h + AB}{c}$.'
        ],
        example: {
          problem: 'Vệ tinh địa tĩnh ở độ cao $h = 36\\,600\\text{ km}$, Trái Đất bán kính $R = 6\\,400\\text{ km}$. Tính thời gian truyền sóng ngắn nhất và dài nhất từ đài phát lên vệ tinh rồi về mặt đất.',
          svg: 'satellite_geo',
          steps: [
            '$t_{\\min} = \\frac{2\\cdot 36\\,600\\cdot 10^3}{3\\cdot 10^8} \\approx 0{,}244\\text{ s} \\approx 0{,}24\\text{ s}$.',
            '$AB = \\sqrt{36\\,600^2 + 2\\cdot 6\\,400\\cdot 36\\,600} \\approx 42\\,521\\text{ km}$.',
            '$t_{\\max} = \\frac{(36\\,600 + 42\\,521)\\cdot 10^3}{3\\cdot 10^8} \\approx 0{,}264\\text{ s} \\approx 0{,}26\\text{ s}$.'
          ],
          finalAnswer: '$t_{\\min} \\approx 0{,}24\\text{ s};\\quad t_{\\max} \\approx 0{,}26\\text{ s}$'
        }
      },
      {
        name: 'Dạng 3: Cường độ bức xạ đẳng hướng & bán kính phủ sóng',
        level: 'Đặc trưng',
        method: [
          'Nếu biết $P, I$: rút thẳng $R = \\sqrt{\\frac{P}{4\\pi I}}$.',
          'Nếu biết $(r_1, I_1)$ và ngưỡng $I_{\\min}$: dùng tỉ số $\\frac{r_{\\max}}{r_1} = \\sqrt{\\frac{I_1}{I_{\\min}}}$ để khử $P$.'
        ],
        example: {
          problem: 'Đài phát sóng vô tuyến AM phát đẳng hướng công suất $P = 40\\text{ kW}$. Tính cường độ sóng tại điểm cách đài $20\\text{ km}$.',
          steps: [
            'Đổi đơn vị: $P = 40\\,000\\text{ W};\\ r = 20\\,000\\text{ m}$.',
            '$I = \\frac{P}{4\\pi r^2} = \\frac{40\\,000}{4\\pi\\cdot 20\\,000^2} \\approx 7{,}96\\cdot 10^{-6}\\text{ W/m}^2$.'
          ],
          finalAnswer: '$I \\approx 7{,}96\\cdot 10^{-6}\\text{ W/m}^2$'
        }
      }
    ]
  },

  // ==================== 4. GIAO THOA SÓNG CƠ ====================
  {
    id: 'interf_mech',
    title: 'Giao thoa sóng cơ',
    subtitle: 'Điều kiện kết hợp, đếm vân trên đoạn AB / MN / hình vuông / đường tròn / đoạn cắt AB',
    weight: 'Trọng tâm 1,5 – 2,0 điểm HK1 (CĐ9)',
    theory: [
      {
        heading: '1. Điều kiện xảy ra giao thoa & Hình ảnh vân',
        bullets: [
          'Hai sóng giao thoa được phải là **hai sóng kết hợp**: (1) **Cùng phương**, (2) **Cùng tần số**, (3) **Độ lệch pha không đổi theo thời gian**. (*KHÔNG nhất thiết phải cùng biên độ!*).',
          'Với 2 nguồn đồng bộ (cùng pha): đường trung trực là cực đại bậc $0$. Với 2 nguồn ngược pha: đường trung trực là cực tiểu.',
          'Quỹ tích các điểm cực đại, cực tiểu là các **đường hypebol** có hai tiêu điểm là $S_1, S_2$.',
          'Trên **đoạn nối hai nguồn**: 2 cực đại (hoặc 2 cực tiểu) liên tiếp cách nhau **$\\frac{\\lambda}{2}$**; cực đại và cực tiểu liên tiếp cách nhau **$\\frac{\\lambda}{4}$**.'
        ]
      },
      {
        heading: '2. Điều kiện cực đại & cực tiểu (2 nguồn cùng pha)',
        table: {
          headers: ['Loại điểm M', 'Độ lệch pha Δφ tại M', 'Hiệu đường đi d₁ − d₂', 'Thứ tự tính từ trung trực'],
          rows: [
            ['Cực đại giao thoa', '$2k\\pi$ (cùng pha)', '$k\\lambda$ ($k \\in \\mathbb{Z}$)', '$k = 0$: trung trực; $|k|=1$: bậc 1; $|k|=2$: bậc 2'],
            ['Cực tiểu giao thoa', '$(2k+1)\\pi$ (ngược pha)', '$(k+0{,}5)\\lambda$ ($k \\in \\mathbb{Z}$)', '$0{,}5\\lambda$: thứ 1; $1{,}5\\lambda$: thứ 2; $2{,}5\\lambda$: thứ 3']
          ]
        }
      }
    ],
    traps: [
      'Bẫy huyền thoại: **Hai điểm cùng nằm trên 1 vân cực đại (hoặc cùng đường trung trực) KHÔNG luôn dao động cùng pha nhau**, vì pha phụ thuộc TỔNG $(d_1 + d_2)$!',
      'Giữa $M$ và trung trực có **$n$ cực đại khác**: nếu $M$ là **cực đại** $\\Rightarrow k = n + 1$; nếu $M$ là **cực tiểu** $\\Rightarrow |d_1 - d_2| = (n + 0{,}5)\\lambda$!',
      'Bẫy **công thức đếm nhanh** $2[AB/\\lambda] + 1$: chỉ đúng khi tính cả 2 đầu $A, B$. Nếu đề ghi "**giữa** $A$ và $B$" mà $AB/\\lambda$ là số nguyên thì phải dùng bất đẳng thức chặt $-AB < k\\lambda < AB$!',
      'Đoạn $MN$ **cắt** đường thẳng nối hai nguồn $AB$ tại $I$: **KHÔNG** được kẹp trực tiếp từ $M$ đến $N$ — bắt buộc phải chia đôi xét riêng $MI$ và $NI$!',
      'Đường tròn tâm $O$ (trung điểm $AB$): nếu vân biên đi qua đúng hai đầu đường kính $M, N$ trên $AB$ thì mỗi vân biên chỉ cắt đường tròn tại **1 điểm** (không nhân đôi!).'
    ],
    formulas: [
      {
        name: 'Đếm số vân trên đoạn PQ (không cắt AB)',
        origin: '$\\Delta d_P = PS_1 - PS_2;\\qquad \\Delta d_Q = QS_1 - QS_2$',
        transform: 'CĐ: $\\Delta d_P \\le k\\lambda \\le \\Delta d_Q$ | CT: $\\Delta d_P \\le (k+0{,}5)\\lambda \\le \\Delta d_Q$',
        note: 'Nếu không tính đầu mút thì đổi $\\le$ thành $<$ tại đầu đó.'
      },
      {
        name: 'Đếm số vân trên đoạn AB (cả 2 nguồn)',
        origin: '$-AB \\le \\Delta d \\le AB$',
        transform: '$N_{\\text{CĐ}} = 2\\left[\\dfrac{AB}{\\lambda}\\right] + 1;\\qquad N_{\\text{CT}} = 2\\left[\\dfrac{AB}{\\lambda} + 0{,}5\\right]$',
        note: 'Trong khoảng giữa $A, B$: kiểm tra chặt $-AB < \\Delta d < AB$.'
      },
      {
        name: 'Hai điểm M, N cực đại, giữa chúng có n cực đại khác',
        origin: '$\\Delta d_M = k\\lambda;\\quad \\Delta d_N = (k + n + 1)\\lambda$',
        transform: '$\\lambda = \\dfrac{\\Delta d_N - \\Delta d_M}{n + 1}$',
        note: 'Rút gọn siêu nhanh không cần lập hệ rườm rà.'
      },
      {
        name: 'Cực đại trên tia vuông góc tại A xa A nhất',
        origin: 'Xa nhất $\\Leftrightarrow MB - MA$ nhỏ nhất dương ($k = 1$)',
        transform: '$MB - MA = \\lambda \\Rightarrow (MA + \\lambda)^2 = MA^2 + AB^2 \\Rightarrow MA = \\dfrac{AB^2 - \\lambda^2}{2\\lambda}$',
        note: 'Hữu ích cực mạnh cho trắc nghiệm tốc độ cao.'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Hình vuông ABCD có nguồn ở A, B (đếm trên cạnh/chéo)',
        level: 'Vận dụng cao',
        method: [
          'Tính 4 khoảng cách $DA = a,\\ DB = a\\sqrt{2},\\ BA = a,\\ BB = 0$ (cạnh $a = AB$).',
          'Tính hiệu khoảng cách tại 2 đầu đoạn cần xét (VD: $CD$ là $\\Delta d_D = a - a\\sqrt{2},\\ \\Delta d_C = a\\sqrt{2} - a$; $BD$ là $\\Delta d_D$ đến $\\Delta d_B = a$).',
          'Kẹp $k\\lambda$ hoặc $(k+0{,}5)\\lambda$ rồi đếm số giá trị $k \\in \\mathbb{Z}$.'
        ],
        example: {
          problem: 'Hai nguồn đồng bộ $A, B$ cách nhau $10\\text{ cm}$, $f = 50\\text{ Hz},\\ v = 75\\text{ cm/s}$. Hình vuông $ABCD$. Tìm số điểm **cực đại** trên $CD$ và **cực tiểu** trên $BD$.',
          svg: 'square_interf',
          steps: [
            '$\\lambda = \\frac{75}{50} = 1{,}5\\text{ cm}$; $\\Delta d_D = 10 - 10\\sqrt{2} \\approx -4{,}14\\text{ cm}$; $\\Delta d_C \\approx +4{,}14\\text{ cm}$; $\\Delta d_B = 10\\text{ cm}$.',
            'CĐ trên $CD$: $-4{,}14 \\le 1{,}5k \\le 4{,}14 \\Leftrightarrow -2{,}76 \\le k \\le 2{,}76 \\Rightarrow k \\in \\{-2; -1; 0; 1; 2\\}$ ($5$ điểm).',
            'CT trên $BD$: $-4{,}14 \\le (k+0{,}5)\\cdot 1{,}5 \\le 10 \\Leftrightarrow -3{,}26 \\le k \\le 6{,}17 \\Rightarrow k \\in \\{-3; \\dots; 6\\}$ ($10$ điểm).'
          ],
          finalAnswer: '$5$ cực đại trên $CD$; $10$ cực tiểu trên $BD$'
        }
      },
      {
        name: 'Dạng 2: Đếm cực đại trên đường tròn tâm O (trung điểm AB)',
        level: 'Vận dụng cao',
        method: [
          'Gọi $M, N$ là giao điểm của đường tròn bán kính $R$ với đường thẳng $AB$.',
          'Kẹp số vân đi qua đoạn $MN$: $-2R \\le k\\lambda \\le 2R$.',
          'Kiểm tra xem vân biên có đúng bằng $\\pm 2R/\\lambda$ nguyên (tiếp xúc tại $M, N$) không: vân tiếp xúc tính **1 điểm**, mỗi vân cắt trong tính **2 điểm**.'
        ],
        example: {
          problem: '$AB = 10\\text{ cm}$, $\\lambda = 1{,}5\\text{ cm}$. Đường tròn tâm $O$ (trung điểm $AB$) bán kính $R = 3\\text{ cm}$. Đếm số điểm cực đại trên đường tròn.',
          svg: 'circle_interf',
          steps: [
            'Trên $MN = 2R = 6\\text{ cm}$: $-6 \\le 1{,}5k \\le 6 \\Leftrightarrow -4 \\le k \\le 4$ ($9$ vân).',
            'Hai vân $k = -4$ và $k = +4$ đi qua đúng $M$ và $N$ (chỉ chạm $1$ điểm mỗi vân).',
            'Còn $7$ vân nằm hẳn bên trong $MN$, mỗi vân cắt đường tròn tại $2$ điểm $\\Rightarrow 7\\cdot 2 + 2 = 16$ điểm.'
          ],
          finalAnswer: '$16$ điểm cực đại'
        }
      },
      {
        name: 'Dạng 3: Đoạn thẳng MN cắt đường nối hai nguồn AB',
        level: 'Vận dụng cao',
        method: [
          'Chứng minh $\\triangle MAB$ vuông tại $M$, tính chân đường cao $I$ trên $AB$: $IA = \\frac{MA^2}{AB},\\ IB = AB - IA$.',
          'Xét riêng đoạn $MI$: tìm số điểm CĐ/CT và kiểm tra có trùng đầu $M$ hay $I$ không.',
          'Dùng tính đối xứng qua $AB$ để cộng phần trên $NI$ (chỉ cộng 1 lần nếu có điểm nằm trùng $I$!).'
        ],
        example: {
          problem: '$AB = 25\\text{ cm},\\ \\lambda = 2\\text{ cm}$, $MA = 20\\text{ cm},\\ MB = 15\\text{ cm}$; $N$ đối xứng với $M$ qua $AB$. Tìm số điểm CĐ và CT trên $MN$.',
          svg: 'mn_cut_ab',
          steps: [
            '$\\triangle MAB$ vuông tại $M \\Rightarrow IA = \\frac{20^2}{25} = 16\\text{ cm},\\ IB = 9\\text{ cm}$.',
            'Trên $MI$: $\\Delta d_M = 5,\\ \\Delta d_I = 7$. CĐ: $5 \\le 2k \\le 7 \\Rightarrow k = 3$ (nằm trong $MI$, không trùng $M, I$) $\\Rightarrow 2$ điểm trên $MN$.',
            'CT: $5 \\le (k+0{,}5)\\cdot 2 \\le 7 \\Rightarrow k = 2$ (trùng $M, N$) và $k = 3$ (trùng $I$) $\\Rightarrow 3$ điểm trên $MN$.'
          ],
          finalAnswer: '$2$ cực đại và $3$ cực tiểu'
        }
      }
    ]
  },

  // ==================== 5. GIAO THOA ÁNH SÁNG YOUNG ====================
  {
    id: 'young',
    title: 'Giao thoa ánh sáng (Thí nghiệm Young)',
    subtitle: 'Khoảng vân, dịch màn D ± ΔD, đổi khe a ± Δa, 2 bức xạ trùng nhau, đếm vân trên MN',
    weight: 'Trọng tâm 1,5 – 2,0 điểm HK1 (CĐ9)',
    theory: [
      {
        heading: '1. Hệ thống kiến thức nền tảng',
        bullets: [
          'Thí nghiệm Young chứng minh ánh sáng có **bản chất sóng** và cho phép **đo bước sóng ánh sáng** qua $\\lambda = \\frac{ai}{D}$.',
          'Khoảng vân $i = \\frac{\\lambda D}{a}$ là khoảng cách giữa **2 vân sáng liên tiếp** hoặc **2 vân tối liên tiếp**. Giữa 1 vân sáng và 1 vân tối liên tiếp là $\\frac{i}{2}$.',
          'Vân sáng bậc $k$: $x_s = k\\cdot i$ ($k = 0; \\pm 1; \\pm 2;\\dots$). Vân tối thứ $n$ (tính từ trung tâm): $x_t = (n - 0{,}5)\\cdot i$ (VD: tối thứ 1 là $0{,}5i$, tối thứ 6 là $5{,}5i$!).',
          'Đổi màu sáng cùng điều kiện: đỏ ($0{,}76\\text{ }\\mu\\text{m}$) cho khoảng vân **lớn nhất**; tím ($0{,}38\\text{ }\\mu\\text{m}$) cho khoảng vân **nhỏ nhất**.'
        ]
      },
      {
        heading: '2. Các thao tác thay đổi thí nghiệm (hay ra lý thuyết)',
        table: {
          headers: ['Thao tác', 'Khoảng vân i', 'Hệ vân trên màn'],
          rows: [
            ['Tăng $D$ (dịch màn ra xa)', 'Tăng', 'Dãn rộng ra; bậc vân tại $M$ cố định **giảm**'],
            ['Giảm $D$ (dịch màn lại gần)', 'Giảm', 'Thu hẹp lại; bậc vân tại $M$ cố định **tăng**'],
            ['Tăng $a$ (mở rộng 2 khe)', 'Giảm', 'Thu hẹp lại; bậc vân tại $M$ cố định **tăng**'],
            ['Dời nguồn $S$ song song 2 khe', 'Không đổi', 'Tịnh tiến **ngược chiều** dời của nguồn $S$'],
            ['Che kín 1 trong 2 khe', 'Mất vân', 'Cường độ sáng đều nhau ($< I_{\\text{vân sáng}}$ cũ)']
          ]
        }
      }
    ],
    traps: [
      'Thứ tự **vân tối**: $k\' = 12{,}5$ là **vân tối thứ 13** (KHÔNG phải thứ 12!). Nhớ mẹo: luôn làm tròn **lên** phần thập phân $0{,}5$!',
      'Khoảng cách $N$ vân sáng liên tiếp chỉ có **$(N - 1)$** khoảng vân $i$ (VD: 12 vân sáng liên tiếp là $11i$, không phải $12i$).',
      'Khi dịch màn **lại gần** ($D$ giảm), bậc tại $M$ **TĂNG**: từ sáng bậc 5 lên tối lần 1 là $5{,}5$, lần 2 là $6{,}5$, lần 3 là $7{,}5$. Đừng cộng nhầm $5 + 3{,}5 = 8{,}5$!',
      'Trong giao thoa 2 bức xạ, tại vân trùng hai ánh sáng **KHÔNG giao thoa với nhau** (vì khác tần số!), chúng chỉ cộng màu!',
      'Đếm tổng vân trên đoạn $AB$ có 2 bức xạ: $N = N_1 + N_2 - N_{\\text{trùng}}$ (chỉ trừ **1 lần** $N_{\\text{trùng}}$, không trừ 2 lần!).'
    ],
    formulas: [
      {
        name: 'Tịnh tiến màn D ± ΔD khử D',
        origin: '$i = \\dfrac{\\lambda D}{a};\\quad i\' = \\dfrac{\\lambda(D \\pm \\Delta D)}{a}$',
        transform: '$\\lambda = \\dfrac{a|i\' - i|}{\\Delta D};\\qquad \\dfrac{i_2}{i_1} = \\dfrac{D + \\Delta D}{D - \\Delta D}$',
        note: 'Chuẩn hóa đơn vị: $a, i$ (mm); $D, \\Delta D$ (m) $\\Rightarrow \\lambda$ ra thẳng $\\mu$m!'
      },
      {
        name: 'Thay đổi khoảng cách 2 khe a ± Δa tại M cố định',
        origin: '$x_M = k\\dfrac{\\lambda D}{a} \\Rightarrow k \\propto a$',
        transform: '$\\dfrac{k_2}{k_1} = \\dfrac{a + \\Delta a}{a - \\Delta a} \\Rightarrow \\text{rút } \\Delta a \\text{ theo } a$',
        note: 'Khi $a$ tăng thành $a\' = m\\cdot a$ thì bậc mới là $k\' = m\\cdot k_0$.'
      },
      {
        name: 'Dịch màn tới vân tối thứ n lần tại M',
        origin: '$x_M = k_0\\dfrac{\\lambda D}{a} = k\'\\dfrac{\\lambda(D \\pm \\Delta D)}{a}$',
        transform: '$k_0\\cdot D = k\'\\cdot (D \\pm \\Delta D) \\Rightarrow D \\Rightarrow \\lambda = \\dfrac{ax_M}{k_0 D}$',
        note: '$D$ giảm $\\Rightarrow k\'$ tăng ($5{,}5; 6{,}5; 7{,}5$). $D$ tăng $\\Rightarrow k\'$ giảm ($4{,}5; 3{,}5; 2{,}5$).'
      },
      {
        name: 'Chân đường cao 2 khe trùng vân tối thứ n',
        origin: '$\\dfrac{a}{2} = (n - 0{,}5)\\dfrac{\\lambda D}{a}$',
        transform: '$a = \\sqrt{(2n - 1)\\lambda D}$',
        note: 'Mẹo giải siêu nhanh trong 5 giây.'
      },
      {
        name: 'Giao thoa 2 bức xạ & vân trùng',
        origin: '$x = k_1 i_1 = k_2 i_2 \\Leftrightarrow k_1\\lambda_1 = k_2\\lambda_2$',
        transform: '$\\dfrac{k_1}{k_2} = \\dfrac{\\lambda_2}{\\lambda_1}\\ (\\text{tối giản}) \\Rightarrow i_{\\text{trùng}} = k_1 i_1 = k_2 i_2$',
        note: 'Trên $AB$ có 2 đầu trùng: $N_1 = \\frac{L}{i_1}+1,\\ N_2 = N - N_1 + N_{\\text{trùng}}$.'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Dịch màn lại gần/ra xa đến khi M là vân tối lần thứ m',
        level: 'Vận dụng cao',
        method: [
          'Kiểm tra chiều dịch: $D$ giảm $\\Rightarrow$ bậc **tăng**; $D$ tăng $\\Rightarrow$ bậc **giảm**.',
          'Liệt kê tuần tự các vân tối mà $M$ đi qua để chốt đúng số bán nguyên $k\'$.',
          'Giải $k\'(D \\pm \\Delta D) = k_0 D$ tìm $D$, rồi thay lại tìm $\\lambda = \\frac{a x_M}{k_0 D}$.'
        ],
        example: {
          problem: '$a = 1{,}2\\text{ mm}$, $M$ cách vân trung tâm $4{,}5\\text{ mm}$ là vân sáng bậc $5$. Dịch màn lại gần $0{,}5\\text{ m}$ thì $M$ thành vân tối lần thứ $3$. Tìm $D$ ban đầu và $\\lambda$.',
          svg: 'young_shift',
          steps: [
            '$D$ giảm $\\Rightarrow$ bậc tại $M$ tăng: $5 \\to 5{,}5$ (lần 1) $\\to 6{,}5$ (lần 2) $\\to 7{,}5$ (lần 3).',
            'Phương trình: $7{,}5(D - 0{,}5) = 5D \\Rightarrow 2{,}5D = 3{,}75 \\Rightarrow D = 1{,}5\\text{ m}$.',
            'Bước sóng: $\\lambda = \\frac{1{,}2\\cdot 4{,}5}{5\\cdot 1{,}5} = 0{,}72\\text{ }\\mu\\text{m}$.'
          ],
          finalAnswer: '$D = 1{,}5\\text{ m};\\quad \\lambda = 0{,}72\\text{ }\\mu\\text{m}$'
        }
      },
      {
        name: 'Dạng 2: Thay đổi khoảng cách 2 khe a ± Δa tại P cố định',
        level: 'Vận dụng cao',
        method: [
          'Vì $k \\propto a$ nên giảm $a$ ứng với bậc nhỏ ($k$), tăng $a$ ứng với bậc lớn ($2k$ hoặc $3k$).',
          'Giải tỉ số $\\frac{a + \\Delta a}{a - \\Delta a} = \\frac{k_{\\text{lớn}}}{k_{\\text{nhỏ}}}$ tìm $\\Delta a$ theo $a$.',
          'Tính hệ số mới $a\'/a$, nhân vào bậc ban đầu $k_0$ để suy ra $k\'$ (lưu ý đổi $n+0{,}5 \\to$ vân tối thứ $n+1$).'
        ],
        example: {
          problem: 'Tại $P$ ban đầu là vân sáng bậc $3$. Khi giảm, tăng $a$ một lượng $\\Delta a$ thì tại $P$ cho vân sáng bậc $k$ và $2k$. Nếu giảm $a$ đi $1{,}5\\Delta a$ thì tại $P$ là vân gì?',
          steps: [
            'Lập tỉ số: $\\frac{a + \\Delta a}{a - \\Delta a} = 2 \\Rightarrow a + \\Delta a = 2a - 2\\Delta a \\Rightarrow a = 3\\Delta a$.',
            'Khi giảm $1{,}5\\Delta a$: $a\' = a - 1{,}5\\cdot \\frac{a}{3} = 0{,}5a$.',
            'Bậc mới tại $P$: $k\' = 0{,}5\\cdot 3 = 1{,}5 \\Rightarrow$ **vân tối thứ 2**.'
          ],
          finalAnswer: 'Vân tối thứ $2$'
        }
      },
      {
        name: 'Dạng 3: Giao thoa 2 bức xạ tìm λ₂ khi biết tổng số vân trên AB',
        level: 'Vận dụng cao',
        method: [
          'Hai đầu $A, B$ là vân trùng $\\Rightarrow$ cả hai hệ đều có vân sáng tại $A, B$.',
          'Tính $i_1 = \\frac{\\lambda_1 D}{a} \\Rightarrow N_1 = \\frac{L}{i_1} + 1$.',
          'Dùng $N_2 = N - N_1 + N_{\\text{trùng}} \\Rightarrow i_2 = \\frac{L}{N_2 - 1} \\Rightarrow \\lambda_2 = \\frac{ai_2}{D}$.'
        ],
        example: {
          problem: '$a = 0{,}15\\text{ mm},\\ D = 1\\text{ m},\\ \\lambda_1 = 0{,}45\\text{ }\\mu\\text{m}$. Trên đoạn $AB = 4{,}8\\text{ cm}$ đối xứng qua $O$ có $25$ vân sáng, trong đó $5$ vân trùng ($2$ vân trùng ở hai đầu $A, B$). Tính $\\lambda_2$.',
          steps: [
            '$i_1 = \\frac{0{,}45\\cdot 1}{0{,}15} = 3\\text{ mm} \\Rightarrow N_1 = \\frac{48}{3} + 1 = 17$ vân.',
            'Số vân của $\\lambda_2$: $N_2 = 25 - 17 + 5 = 13$ vân.',
            '$i_2 = \\frac{48}{13 - 1} = 4\\text{ mm} \\Rightarrow \\lambda_2 = \\frac{0{,}15\\cdot 4}{1} = 0{,}60\\text{ }\\mu\\text{m}$.'
          ],
          finalAnswer: '$\\lambda_2 = 0{,}60\\text{ }\\mu\\text{m}$'
        }
      }
    ]
  },

  // ==================== 6. SÓNG DỪNG & SÓNG PHẢN XẠ ====================
  {
    id: 'standing',
    title: 'Sóng dừng, Phản xạ sóng & Nhạc cụ',
    subtitle: 'Điều kiện 2 đầu cố định vs 1 đầu tự do, ống cộng hưởng, biên độ theo d, hai tần số liên tiếp',
    weight: 'Trọng tâm 1,5 – 2,0 điểm HK1 (CĐ10)',
    theory: [
      {
        heading: '1. Phản xạ sóng & So sánh 2 trường hợp sóng dừng',
        bullets: [
          'Phản xạ tại **đầu cố định**: sóng phản xạ **ngược pha** sóng tới $\\Rightarrow$ tạo **nút sóng**.',
          'Phản xạ tại **đầu tự do**: sóng phản xạ **cùng pha** sóng tới $\\Rightarrow$ tạo **bụng sóng**.',
          'Khoảng cách giữa 2 nút (hoặc 2 bụng) liên tiếp là **$\\frac{\\lambda}{2}$**; giữa 1 nút và 1 bụng liên tiếp là **$\\frac{\\lambda}{4}$**. Thời gian giữa **2 lần liên tiếp sợi dây duỗi thẳng** là **$\\frac{T}{2}$**.'
        ]
      },
      {
        heading: '2. Bảng vàng đối chiếu 2 loại dây & nhạc cụ',
        table: {
          headers: ['Tiêu chí', '2 đầu cố định (đàn guitar)', '1 đầu cố định, 1 đầu tự do (ống sáo kín 1 đầu)'],
          rows: [
            ['Điều kiện chiều dài', '$L = k\\dfrac{\\lambda}{2} = k\\dfrac{v}{2f}$ ($k = 1, 2, 3\\dots$)', '$L = (2k+1)\\dfrac{\\lambda}{4} = (2k+1)\\dfrac{v}{4f}$ ($k = 0, 1, 2\\dots$)'],
            ['Số bụng / Số nút', 'Bụng = $k$; Nút = $k + 1$', 'Bụng = Nút = $k + 1$'],
            ['Tần số nhỏ nhất $f_{\\min}$', '$f_{\\min} = \\dfrac{v}{2L}$ (các họa âm $1, 2, 3\\dots f_{\\min}$)', '$f_{\\min} = \\dfrac{v}{4L}$ (chỉ bội **LẺ** $1, 3, 5\\dots f_{\\min}$)'],
            ['Hiệu 2 tần số liên tiếp', '$\\Delta f = f_{k+1} - f_k = f_{\\min}$', '$\\Delta f = f_{k+1} - f_k = 2f_{\\min}$'],
            ['Chiều dài cộng hưởng nhỏ nhất', '$L_{\\min} = \\dfrac{\\lambda}{2}$', '$L_{\\min} = \\dfrac{\\lambda}{4}$']
          ]
        }
      },
      {
        heading: '3. Phân biệt Sóng dừng vs Sóng chạy (hay bẫy lý thuyết)',
        bullets: [
          '**Pha dao động**: Sóng dừng chỉ có **2 trạng thái pha** — cùng pha (trong cùng 1 bó) hoặc ngược pha (hai bó liền kề); **KHÔNG** dùng $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$!',
          '**Năng lượng**: Sóng dừng **không** truyền năng lượng qua các nút sóng.',
          '**Ống sáo**: sóng dừng xảy ra trong **cột không khí** bên trong ống và là **SÓNG DỌC** (không phải sóng ngang trên thành ống!).',
          'Tăng lực căng dây đàn $\\Rightarrow$ tốc độ $v$ tăng $\\Rightarrow$ tần số âm cơ bản $f_1 = \\frac{v}{2L}$ tăng (âm nghe cao hơn).'
        ]
      }
    ],
    traps: [
      'Cú lừa số 1: Đọc lướt **1 đầu tự do** mà bê nguyên công thức 2 đầu cố định $f_{\\min} = f_2 - f_1$ — phải chia đôi $f_{\\min} = \\frac{f_2 - f_1}{2}$!',
      'Cú lừa số 2: Dây 1 đầu tự do đếm thấy **5 nút** thì $k = 5 - 1 = 4 \\Rightarrow L = 9\\frac{\\lambda}{4}$ (KHÔNG phải $k = 5 \\to 11\\frac{\\lambda}{4}$!).',
      'Cú lừa số 3: Thời gian giữa **2 lần liên tiếp sợi dây duỗi thẳng** là $\\frac{T}{2}$ (chứ KHÔNG phải $T$!).',
      'Cú lừa số 4: Trong ống cộng hưởng 1 đầu kín, 1 đầu hở: $L_2 - L_1 = \\frac{\\lambda}{2}$, còn chiều dài ngắn nhất là $L_{\\min} = \\frac{\\lambda}{4}$ (bằng MỘT NỬA độ chênh lệch!).',
      'Cú lừa số 5: Nhầm công thức biên độ điểm cách nút ($A_b|\\sin(2\\pi d/\\lambda)|$) với cách bụng ($A_b|\\cos(2\\pi d/\\lambda)|$).'
    ],
    formulas: [
      {
        name: 'Tần số nhỏ nhất từ 2 tần số liên tiếp',
        origin: '2 đầu cố định: $f_k = kf_{\\min}$ | 1 đầu tự do: $f_k = (2k+1)f_{\\min}$',
        transform: '2 đầu CĐ: $f_{\\min} = f_2 - f_1$ | 1 đầu TD: $f_{\\min} = \\dfrac{f_2 - f_1}{2}$',
        note: 'Mẹo thử lại: lấy $f_1 / f_{\\min}$ phải ra số nguyên (lẻ nếu 1 đầu TD)!'
      },
      {
        name: 'Tăng tần số thêm Δf, số bụng tăng thêm Δk (2 đầu CĐ)',
        origin: '$f = k\\dfrac{v}{2L}$',
        transform: '$\\Delta f = \\Delta k\\cdot \\dfrac{v}{2L} \\Rightarrow v = \\dfrac{2L\\cdot \\Delta f}{\\Delta k}$',
        note: 'Không cần biết giá trị $k$ ban đầu vẫn tìm thẳng $v$!'
      },
      {
        name: 'Biên độ dao động tại M trên dây sóng dừng',
        origin: 'Giao thoa sóng tới và sóng phản xạ',
        transform: 'Cách nút $d$: $A_M = A_b\\left|\\sin\\dfrac{2\\pi d}{\\lambda}\\right|$ | Cách bụng $d$: $A_M = A_b\\left|\\cos\\dfrac{2\\pi d}{\\lambda}\\right|$',
        note: 'Điểm đặc biệt $A_M = A_b/\\sqrt{2}$: cách nút & bụng đều là $\\lambda/8$.'
      },
      {
        name: 'Ống cộng hưởng đo tốc độ truyền âm',
        origin: '$L_2 - L_1 = \\dfrac{\\lambda}{2} = \\dfrac{v}{2f}$',
        transform: '$v = 2(L_2 - L_1)f;\\qquad L_{\\min} = \\dfrac{\\lambda}{4} = \\dfrac{L_2 - L_1}{2}$',
        note: 'Đổi $L_1, L_2$ sang mét trước khi nhân $f$!'
      }
    ],
    patterns: [
      {
        name: 'Dạng 1: Cho 2 tần số liên tiếp tìm f_min (nhận diện bẫy 1 đầu tự do)',
        level: 'Vận dụng cao',
        method: [
          'Kiểm tra kỹ điều kiện hai đầu dây: **2 đầu cố định** hay **1 đầu cố định – 1 đầu tự do**.',
          'Nếu 2 đầu cố định: $f_{\\min} = f_2 - f_1$. Nếu 1 đầu tự do: $f_{\\min} = \\frac{f_2 - f_1}{2}$.',
          'Thử ngược lại bằng phép chia $f_1 / f_{\\min}$ và $f_2 / f_{\\min}$ để chắc chắn đúng hai số nguyên (lẻ) liên tiếp.'
        ],
        example: {
          problem: 'Trên dây 1 đầu cố định, 1 đầu tự do, hai tần số liên tiếp tạo sóng dừng là $150\\text{ Hz}$ và $210\\text{ Hz}$. Tìm $f_{\\min}$ và số nút ứng với tần số $210\\text{ Hz}$.',
          steps: [
            '1 đầu tự do $\\Rightarrow 2f_{\\min} = 210 - 150 = 60\\text{ Hz} \\Rightarrow f_{\\min} = 30\\text{ Hz}$.',
            'Kiểm tra: $150 = 5\\cdot 30$ ($k = 2$), $210 = 7\\cdot 30$ ($k = 3$) — đúng 2 bội lẻ liên tiếp!',
            'Số nút ứng với $210\\text{ Hz}$ ($k = 3$): $k + 1 = 4$ nút sóng.'
          ],
          finalAnswer: '$f_{\\min} = 30\\text{ Hz}$; có $4$ nút sóng'
        }
      },
      {
        name: 'Dạng 2: Khoảng cách giữa 2 nút chứa n bụng & dây duỗi thẳng',
        level: 'Đặc trưng',
        method: [
          'Giữa 2 nút chứa $n$ bụng sóng có chiều dài $d = n\\frac{\\lambda}{2} \\Rightarrow \\lambda = \\frac{2d}{n}$.',
          'Hai lần liên tiếp sợi dây duỗi thẳng cách nhau $\\frac{T}{2} \\Rightarrow T = 2\\Delta t$.',
          'Tính $v = \\frac{\\lambda}{T}$.'
        ],
        example: {
          problem: 'Giữa 2 nút sóng có $4$ bụng sóng cách nhau $48\\text{ cm}$. Thời gian giữa 2 lần liên tiếp dây duỗi thẳng là $0{,}02\\text{ s}$. Tính tốc độ truyền sóng $v$.',
          svg: 'standing_4',
          steps: [
            '$4\\cdot \\frac{\\lambda}{2} = 48\\text{ cm} \\Rightarrow \\lambda = 24\\text{ cm} = 0{,}24\\text{ m}$.',
            '$\\frac{T}{2} = 0{,}02\\text{ s} \\Rightarrow T = 0{,}04\\text{ s}$.',
            '$v = \\frac{0{,}24}{0{,}04} = 6{,}0\\text{ m/s}$.'
          ],
          finalAnswer: '$v = 6{,}0\\text{ m/s}$'
        }
      },
      {
        name: 'Dạng 3: Chặn tần số f để có sóng dừng trên dây',
        level: 'Vận dụng cao',
        method: [
          'Viết $f = k\\frac{v}{2L}$ (2 đầu CĐ) hoặc $f = (2k+1)\\frac{v}{4L}$ (1 đầu TD).',
          'Kẹp $f$ vào khoảng đề bài cho để tìm số giá trị nguyên của $k$ (hoặc số lẻ $2k+1$).'
        ],
        example: {
          problem: 'Dây dài $1{,}5\\text{ m}$, 1 đầu cố định – 1 đầu tự do, $v = 60\\text{ m/s}$. Có bao nhiêu giá trị $f \\in (95; 165)\\text{ Hz}$ tạo sóng dừng?',
          steps: [
            '$f = (2k+1)\\frac{60}{4\\cdot 1{,}5} = 10(2k+1)$.',
            '$95 < 10(2k+1) < 165 \\Leftrightarrow 9{,}5 < 2k+1 < 16{,}5$.',
            'Chọn số lẻ: $2k+1 \\in \\{11; 13; 15\\} \\Rightarrow$ có $3$ giá trị ($110; 130; 150\\text{ Hz}$).'
          ],
          finalAnswer: '$3$ giá trị tần số'
        }
      }
    ]
  }
];
