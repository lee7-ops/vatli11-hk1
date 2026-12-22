// Ngân hàng bổ sung 66 câu hỏi chuẩn thi HK1 Vật Lí 11 (Nền tảng – Thông hiểu – Vận dụng)
// Đúng 11 câu/chủ đề (6 MCQ + 2 TF4 + 3 Input) × 6 chủ đề = 66 câu (ghép với 64 câu Siêu khó = 130 câu!)

window.PRACTICE_EXTRA_QUESTIONS = [
  // ================= CHỦ ĐỀ 1: DAO ĐỘNG & NĂNG LƯỢNG (P01–P11) =================
  {
    id: 'P01', topic: 'oscillation', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Bỏ qua lực cản của môi trường, chu kì dao động nhỏ của con lắc đơn **không** phụ thuộc vào:',
    options: ['chiều dài dây treo.', 'gia tốc trọng trường tại nơi treo con lắc.', 'vị trí treo con lắc trên Trái Đất.', 'khối lượng của vật nặng.'],
    correct: 3,
    steps: ['Chu kì dao động nhỏ của con lắc đơn là $T = 2\\pi\\sqrt{\\frac{l}{g}}$.', 'Biểu thức không chứa $m$ nên không phụ thuộc khối lượng vật nặng.'],
    trap: 'Đừng nhầm với con lắc lò xo $T = 2\\pi\\sqrt{\\frac{m}{k}}$ (có phụ thuộc $m$).'
  },
  {
    id: 'P02', topic: 'oscillation', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Trong dao động điều hòa, vận tốc của vật biến thiên điều hòa theo thời gian và luôn:',
    options: ['cùng pha với li độ.', 'ngược pha với li độ.', 'trễ pha $\\frac{\\pi}{2}$ so với li độ.', 'sớm pha $\\frac{\\pi}{2}$ so với li độ.'],
    correct: 3,
    steps: ['Li độ $x = A\\cos(\\omega t + \\varphi_0)$.', 'Vận tốc $v = x\' = \\omega A\\cos\\left(\\omega t + \\varphi_0 + \\frac{\\pi}{2}\\right)$ nên sớm pha $\\frac{\\pi}{2}$ so với li độ.'],
    trap: 'Chiều sớm pha chuẩn: $a \\xrightarrow{\\pi/2} v \\xrightarrow{\\pi/2} x$ ($a$ sớm nhất, $x$ trễ nhất).'
  },
  {
    id: 'P03', topic: 'oscillation', category: 'theory', type: 'mcq', difficulty: 'Thông hiểu', time: 35,
    question: 'Trong dao động điều hòa, động năng của vật biến thiên tuần hoàn với chu kì $T\'$. Biết chu kì dao động của vật là $T$. Biểu thức nào đúng?',
    options: ['$T\' = 2T$.', '$T\' = T$.', '$T\' = \\frac{T}{2}$.', '$T\' = 4T$.'],
    correct: 2,
    steps: ['Động năng $W_đ = \\frac{1}{2}mv_{\\max}^2\\sin^2(\\omega t + \\varphi_0) = \\frac{1}{4}mv_{\\max}^2[1 - \\cos(2\\omega t + 2\\varphi_0)]$.', 'Tần số góc gấp đôi ($2\\omega$) nên chu kì giảm một nửa: $T\' = \\frac{T}{2}$.'],
    trap: 'Cơ năng $W$ không biến thiên, chỉ $W_đ$ và $W_t$ biến thiên với chu kì $T/2$.'
  },
  {
    id: 'P04', topic: 'oscillation', category: 'theory', type: 'mcq', difficulty: 'Thông hiểu', time: 35,
    question: 'Gia tốc của chất điểm dao động điều hòa bằng $0$ khi:',
    options: ['vận tốc cực đại hoặc cực tiểu.', 'li độ cực đại.', 'vận tốc bằng $0$.', 'li độ cực tiểu.'],
    correct: 0,
    steps: ['Vì $a = -\\omega^2 x$, nên $a = 0 \\Leftrightarrow x = 0$ (tại vị trí cân bằng).', 'Khi qua VTCB, vận tốc đạt cực đại ($+A\\omega$) hoặc cực tiểu ($-A\\omega$).'],
    trap: 'Phân biệt "vận tốc cực tiểu" ($-A\\omega$, ở VTCB) và "tốc độ nhỏ nhất" ($0$, ở biên)!'
  },
  {
    id: 'P05', topic: 'oscillation', category: 'theory', type: 'mcq', difficulty: 'Thông hiểu', time: 35,
    question: 'Trường hợp nào sau đây là một ứng dụng **có lợi** của dao động cưỡng bức?',
    options: [
      'Chế tạo máy rung dùng để sàng và phân loại vật liệu trong công nghiệp.',
      'Hiện tượng cầu treo rung lắc mạnh khi chịu tác động của gió có tần số phù hợp.',
      'Hiện tượng nhà cửa rung chuyển khi xảy ra động đất.',
      'Hiện tượng các bộ phận máy móc rung mạnh khi hoạt động gần tần số riêng.'
    ],
    correct: 0,
    steps: ['Máy rung sàng vật liệu chủ động sử dụng dao động cưỡng bức tuần hoàn để phân loại hạt.', 'Ba trường hợp còn lại đều là dao động cưỡng bức/cộng hưởng gây hại cho công trình và máy móc.'],
    trap: 'Đọc kĩ từ "có lợi" để không khoanh nhầm ví dụ cầu treo hay động đất.'
  },
  {
    id: 'P06', topic: 'oscillation', category: 'formula', type: 'mcq', difficulty: 'Vận dụng', time: 45,
    question: 'Một vật có khối lượng $50\\text{ g}$ đang dao động điều hòa với biên độ $4\\text{ cm}$ và tần số góc $3\\text{ rad/s}$. Động năng cực đại của vật bằng:',
    options: ['$0{,}24\\text{ J}$.', '$0{,}24\\text{ mJ}$.', '$0{,}36\\text{ J}$.', '$0{,}36\\text{ mJ}$.'],
    correct: 3,
    steps: ['Đổi đơn vị chuẩn SI: $m = 0{,}05\\text{ kg}$; $A = 0{,}04\\text{ m}$.', '$W_{đ\\max} = W = \\frac{1}{2}m\\omega^2 A^2 = \\frac{1}{2}\\cdot 0{,}05\\cdot 3^2\\cdot 0{,}04^2 = 3{,}6\\cdot 10^{-4}\\text{ J} = 0{,}36\\text{ mJ}$.'],
    trap: 'Bẫy đơn vị cực kinh điển: chọn nhầm $0{,}36\\text{ J}$ thay vì $0{,}36\\text{ mJ}$!'
  },
  {
    id: 'P07', topic: 'oscillation', category: 'theory', type: 'tf4', difficulty: 'Nền tảng', time: 50,
    question: 'Một con lắc lò xo lí tưởng chịu tác dụng của ngoại lực cưỡng bức $F = F_0\\cos(10\\pi t)\\text{ (N)}$. Tần số dao động riêng của con lắc là $f_0 = 5\\text{ Hz}$. Xét tính **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Tần số của ngoại lực cưỡng bức tác dụng lên con lắc là $10\\text{ Hz}$.', correct: false },
      { text: 'b) Con lắc dao động cưỡng bức ổn định với tần số bằng $5\\text{ Hz}$.', correct: true },
      { text: 'c) Hiện tượng cộng hưởng xảy ra làm biên độ dao động của con lắc đạt giá trị cực đại.', correct: true },
      { text: 'd) Nếu thay đổi tần số ngoại lực thành $6\\text{ Hz}$ thì biên độ dao động của con lắc sẽ tăng lên.', correct: false }
    ],
    steps: ['a) SAI: $f = \\frac{\\omega}{2\\pi} = \\frac{10\\pi}{2\\pi} = 5\\text{ Hz}$.', 'b) ĐÚNG: Dao động cưỡng bức ổn định có tần số bằng tần số ngoại lực.', 'c) ĐÚNG: Do $f = f_0 = 5\\text{ Hz}$ nên xảy ra cộng hưởng.', 'd) SAI: Độ lệch $|f - f_0|$ tăng từ $0 \\to 1\\text{ Hz}$ nên biên độ giảm.'],
    trap: 'Nhớ luôn chia $\\omega$ cho $2\\pi$ để ra tần số $f$!'
  },
  {
    id: 'P08', topic: 'oscillation', category: 'formula', type: 'tf4', difficulty: 'Vận dụng', time: 60,
    question: 'Một con lắc lò xo nằm ngang dao động tắt dần. Ban đầu vật được kéo lệch khỏi VTCB $5\\text{ cm}$ rồi thả nhẹ. Sau $2$ chu kì, biên độ giảm còn $3\\text{ cm}$. Biết chu kì $T = 0{,}1\\text{ s}$, độ cứng $k = 100\\text{ N/m}$, lấy $\\pi^2 = 10$. Xét tính **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Phần năng lượng đã tiêu hao sau $2$ chu kì dao động là $0{,}045\\text{ J}$.', correct: false },
      { text: 'b) Khối lượng vật nặng của con lắc lò xo là $0{,}5\\text{ kg}$.', correct: false },
      { text: 'c) Sau $2$ chu kì, tần số dao động của con lắc vẫn là $10\\text{ Hz}$.', correct: true },
      { text: 'd) Cơ năng của con lắc giảm dần do ma sát và chuyển hóa một phần thành nhiệt năng.', correct: true }
    ],
    steps: ['a) SAI: $\\Delta W = \\frac{1}{2}k(A_0^2 - A^2) = 50(0{,}05^2 - 0{,}03^2) = 0{,}08\\text{ J}$.', 'b) SAI: $T = 2\\pi\\sqrt{\\frac{m}{k}} \\Rightarrow m = \\frac{kT^2}{4\\pi^2} = \\frac{100\\cdot 0{,}01}{40} = 0{,}025\\text{ kg}$.', 'c) ĐÚNG: Tần số xấp xỉ không đổi $f = 1/T = 10\\text{ Hz}$.', 'd) ĐÚNG: Công lực cản làm cơ năng chuyển hóa thành nhiệt năng.'],
    trap: 'Đổi $5\\text{ cm}, 3\\text{ cm}$ sang mét và nhớ $A_0^2 - A^2 \\ne (A_0 - A)^2$!'
  },
  {
    id: 'P09', topic: 'oscillation', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 45,
    question: 'Một vật dao động điều hòa với tần số góc $\\omega = 10\\text{ rad/s}$. Khi qua vị trí có li độ $x = 3\\text{ cm}$ thì tốc độ của vật là $40\\text{ cm/s}$. Biên độ dao động của vật bằng bao nhiêu $\\text{cm}$?',
    answer: 5, unit: 'cm',
    steps: ['Hệ thức độc lập: $A = \\sqrt{x^2 + \\frac{v^2}{\\omega^2}}$.', 'Thay số: $A = \\sqrt{3^2 + \\frac{40^2}{10^2}} = \\sqrt{9 + 16} = 5\\text{ cm}$.'],
    trap: 'Đảm bảo $x$ và $v$ cùng đơn vị chiều dài (cm và cm/s).'
  },
  {
    id: 'P10', topic: 'oscillation', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Một pit-tông dao động điều hòa với phương trình $x = 4\\cos\\left(4\\pi t - \\frac{\\pi}{3}\\right)\\text{ (cm)}$. Tốc độ cực đại của pit-tông bằng bao nhiêu $\\text{cm/s}$? (Làm tròn đến hàng phần chục)',
    answer: 50.3, unit: 'cm/s',
    steps: ['Từ phương trình: $A = 4\\text{ cm}$, $\\omega = 4\\pi\\text{ rad/s}$.', 'Tốc độ cực đại: $v_{\\max} = \\omega A = 4\\cdot 4\\pi = 16\\pi \\approx 50{,}3\\text{ cm/s}$.'],
    trap: 'Tốc độ cực đại là giá trị dương $A\\omega$ (không lấy dấu âm).'
  },
  {
    id: 'P11', topic: 'oscillation', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 50,
    question: 'Một con lắc lò xo gồm vật nặng $m = 0{,}2\\text{ kg}$ dao động điều hòa với biên độ $A = 6\\text{ cm}$ và tần số góc $\\omega = 5\\text{ rad/s}$. Động năng của vật khi đi qua vị trí có li độ $x = 2\\text{ cm}$ bằng bao nhiêu $\\text{mJ}$?',
    answer: 8, unit: 'mJ',
    steps: ['$W_đ = \\frac{1}{2}m\\omega^2(A^2 - x^2)$.', 'Thay số SI: $W_đ = \\frac{1}{2}\\cdot 0{,}2\\cdot 25\\cdot (0{,}06^2 - 0{,}02^2) = 2{,}5\\cdot 0{,}0032 = 0{,}008\\text{ J} = 8\\text{ mJ}$.'],
    trap: 'Nhớ đổi $A, x$ sang mét và đổi kết quả từ $\\text{J}$ sang $\\text{mJ}$ ($\\times 1000$).'
  },

  // ================= CHỦ ĐỀ 2: SÓNG CƠ, ĐỒ THỊ & SÓNG ÂM (P12–P22) =================
  {
    id: 'P12', topic: 'waves', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Chọn phát biểu **SAI**. Quá trình truyền sóng cơ là quá trình:',
    options: [
      'lan truyền các phần tử vật chất từ vị trí này đến vị trí khác trong không gian.',
      'truyền pha dao động trong môi trường.',
      'lan truyền dao động cơ trong môi trường vật chất theo thời gian.',
      'truyền năng lượng trong môi trường.'
    ],
    correct: 0,
    steps: ['Khi sóng truyền qua, các phần tử vật chất chỉ dao động tại chỗ quanh VTCB, không bị cuốn đi theo sóng.'],
    trap: 'Sóng cơ truyền năng lượng và pha dao động, KHÔNG truyền vật chất.'
  },
  {
    id: 'P13', topic: 'waves', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Sóng dọc là sóng có các phần tử môi trường dao động theo phương:',
    options: ['vuông góc với phương truyền sóng.', 'trùng với phương truyền sóng.', 'thẳng đứng.', 'nằm ngang.'],
    correct: 1,
    steps: ['Định nghĩa: Sóng dọc có phương dao động của phần tử trùng với phương truyền sóng (VD: sóng âm trong không khí).'],
    trap: 'Đừng nhầm với sóng ngang (phương dao động vuông góc phương truyền sóng).'
  },
  {
    id: 'P14', topic: 'waves', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Khi thực hành đo tần số của sóng âm bằng dao động kí điện tử, bộ phận nào có chức năng chuyển đổi sóng âm thành tín hiệu điện?',
    options: ['Microphone (micro).', 'Bộ nguồn.', 'Loa phát âm thanh.', 'Hộp cộng hưởng.'],
    correct: 0,
    steps: ['Micro thu sóng âm từ âm thoa và chuyển thành tín hiệu điện đưa vào dao động kí điện tử.'],
    trap: 'Âm thoa dùng để tạo ra sóng âm có tần số chuẩn, còn micro để chuyển đổi sang tín hiệu điện.'
  },
  {
    id: 'P15', topic: 'waves', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 40,
    question: 'Trong thí nghiệm đo tần số sóng âm bằng dao động kí điện tử, khoảng cách theo phương ngang giữa hai đỉnh liên tiếp của đồ thị tín hiệu chiếm $4$ ô. Biết mỗi ô tương ứng với $0{,}5\\text{ ms}$. Tần số của sóng âm này là:',
    options: ['$500\\text{ Hz}$.', '$1\\,000\\text{ Hz}$.', '$250\\text{ Hz}$.', '$2\\,000\\text{ Hz}$.'],
    correct: 0,
    steps: ['Chu kì tín hiệu: $T = 4\\cdot 0{,}5\\text{ ms} = 2\\text{ ms} = 2\\cdot 10^{-3}\\text{ s}$.', 'Tần số sóng âm: $f = \\frac{1}{T} = \\frac{1}{2\\cdot 10^{-3}} = 500\\text{ Hz}$.'],
    trap: 'Nhớ đổi $\\text{ms}$ sang giây ($\\times 10^{-3}$) trước khi nghịch đảo.'
  },
  {
    id: 'P16', topic: 'waves', category: 'theory', type: 'mcq', difficulty: 'Thông hiểu', time: 30,
    question: 'Trong y học, thiết bị siêu âm khảo sát cấu trúc bên trong cơ thể người sử dụng sóng thuộc loại:',
    options: ['sóng hạ âm.', 'âm nghe được.', 'sóng siêu âm.', 'sóng điện từ.'],
    correct: 2,
    steps: ['Máy siêu âm y học dùng sóng âm có tần số $f > 20\\,000\\text{ Hz}$ (sóng siêu âm) phản xạ tại mặt phân cách các mô.'],
    trap: 'Siêu âm là sóng cơ (sóng dọc), hoàn toàn KHÔNG phải sóng điện từ!'
  },
  {
    id: 'P17', topic: 'waves', category: 'formula', type: 'mcq', difficulty: 'Vận dụng', time: 55,
    question: 'Thực hiện thí nghiệm đo tốc độ truyền âm trong không khí với tần số $f = (600 \\pm 1)\\text{ Hz}$, thu được bước sóng $\\lambda = (57{,}2 \\pm 0{,}5)\\text{ cm}$. Kết quả đúng của tốc độ truyền âm là:',
    options: ['$v = (343{,}2 \\pm 0{,}5)\\text{ m/s}$.', '$v = (340{,}3 \\pm 0{,}5)\\text{ m/s}$.', '$v = (340{,}3 \\pm 3{,}6)\\text{ m/s}$.', '$v = (343{,}2 \\pm 3{,}6)\\text{ m/s}$.'],
    correct: 3,
    steps: ['Giá trị trung bình: $\\bar{v} = 0{,}572\\cdot 600 = 343{,}2\\text{ m/s}$.', 'Sai số tỉ đối: $\\frac{\\Delta v}{343{,}2} = \\frac{0{,}5}{57{,}2} + \\frac{1}{600} \\approx 0{,}0104 \\Rightarrow \\Delta v \\approx 3{,}6\\text{ m/s}$.'],
    trap: 'Phải cộng hai sai số tỉ đối rồi mới nhân lại với $\\bar{v}$.'
  },
  {
    id: 'P18', topic: 'waves', category: 'theory', type: 'tf4', difficulty: 'Nền tảng', time: 45,
    question: 'Xét các phát biểu về sóng cơ và sóng âm trong tự nhiên. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Sóng âm không thể truyền được trong chân không.', correct: true },
      { text: 'b) Tai người bình thường có thể nghe được sóng âm có tần số từ $16\\text{ Hz}$ đến $20\\,000\\text{ Hz}$.', correct: true },
      { text: 'c) Khi sóng cơ truyền từ không khí vào nước, tần số sóng bị giảm đi.', correct: false },
      { text: 'd) Khi sóng truyền qua mặt hồ, chiếc phao nhỏ bị sóng đẩy trôi dần ra xa nguồn sóng.', correct: false }
    ],
    steps: ['a) ĐÚNG: Sóng cơ cần môi trường vật chất đàn hồi.', 'b) ĐÚNG: Đây là dải âm nghe được.', 'c) SAI: Tần số của sóng luôn không đổi khi truyền qua các môi trường khác nhau.', 'd) SAI: Phao chỉ dao động lên xuống tại chỗ quanh VTCB.'],
    trap: 'Sóng nước không cuốn trôi vật thể (dòng chảy mới cuốn trôi).'
  },
  {
    id: 'P19', topic: 'waves', category: 'formula', type: 'tf4', difficulty: 'Thông hiểu', time: 55,
    question: 'Một sóng cơ truyền dọc theo trục $Ox$ có phương trình $u = 4\\cos(20\\pi t - 0{,}5\\pi x)$ (trong đó $u$ tính bằng $\\text{cm}$, $x$ tính bằng $\\text{m}$, $t$ tính bằng $\\text{s}$). Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Tần số của sóng cơ này bằng $10\\text{ Hz}$.', correct: true },
      { text: 'b) Bước sóng của sóng bằng $4\\text{ m}$.', correct: true },
      { text: 'c) Tốc độ truyền sóng dọc theo trục $Ox$ là $20\\text{ m/s}$.', correct: false },
      { text: 'd) Độ lệch pha giữa hai điểm trên trục $Ox$ cách nhau $1\\text{ m}$ bằng $\\frac{\\pi}{2}\\text{ rad}$.', correct: true }
    ],
    steps: ['a) ĐÚNG: $f = \\frac{20\\pi}{2\\pi} = 10\\text{ Hz}$.', 'b) ĐÚNG: $\\frac{2\\pi x}{\\lambda} = 0{,}5\\pi x \\Rightarrow \\lambda = 4\\text{ m}$.', 'c) SAI: $v = \\lambda f = 4\\cdot 10 = 40\\text{ m/s}$.', 'd) ĐÚNG: $\\Delta\\varphi = \\frac{2\\pi\\cdot 1}{4} = \\frac{\\pi}{2}\\text{ rad}$.'],
    trap: 'Chú ý $x$ tính bằng mét nên $\\lambda$ tính theo mét.'
  },
  {
    id: 'P20', topic: 'waves', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 45,
    question: 'Một sóng cơ có phương trình dao động tại một điểm là $u = 4\\cos(20\\pi t - \\pi)$ ($u$ tính bằng $\\text{mm}$, $t$ tính bằng $\\text{s}$). Biết tốc độ truyền sóng là $60\\text{ cm/s}$. Bước sóng bằng bao nhiêu $\\text{cm}$?',
    answer: 6, unit: 'cm',
    steps: ['Tần số góc $\\omega = 20\\pi \\Rightarrow T = \\frac{2\\pi}{20\\pi} = 0{,}1\\text{ s}$.', 'Bước sóng: $\\lambda = vT = 60\\cdot 0{,}1 = 6\\text{ cm}$.'],
    trap: 'Biên độ $4\\text{ mm}$ không dùng để tính bước sóng.'
  },
  {
    id: 'P21', topic: 'waves', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Một cánh hoa nổi trên mặt hồ nhô lên vị trí cao nhất $10$ lần trong $36\\text{ s}$. Biết khoảng cách giữa hai đỉnh sóng liên tiếp là $1{,}2\\text{ m}$. Tốc độ truyền sóng trên mặt hồ bằng bao nhiêu $\\text{m/s}$?',
    answer: 0.3, unit: 'm/s',
    steps: ['$10$ lần nhô lên cao nhất ứng với $9$ chu kì: $9T = 36\\text{ s} \\Rightarrow T = 4\\text{ s}$.', 'Tốc độ truyền sóng: $v = \\frac{\\lambda}{T} = \\frac{1{,}2}{4} = 0{,}3\\text{ m/s}$.'],
    trap: 'Không chia $36$ cho $10$ — phải chia cho $10 - 1 = 9$!'
  },
  {
    id: 'P22', topic: 'waves', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 50,
    question: 'Một sóng cơ truyền trên sợi dây rất dài có phương trình $u = 10\\cos(2\\pi t - 0{,}01\\pi x)$ (trong đó $u, x$ tính bằng $\\text{cm}$, $t$ tính bằng $\\text{s}$). Tốc độ truyền sóng trên dây bằng bao nhiêu $\\text{cm/s}$?',
    answer: 200, unit: 'cm/s',
    steps: ['Từ $\\frac{2\\pi x}{\\lambda} = 0{,}01\\pi x \\Rightarrow \\lambda = 200\\text{ cm}$.', 'Chu kì $T = \\frac{2\\pi}{2\\pi} = 1\\text{ s} \\Rightarrow v = \\frac{\\lambda}{T} = 200\\text{ cm/s}$.'],
    trap: 'Kiểm tra kỹ đơn vị $x$ (cm) và đơn vị cần điền (cm/s).'
  },

  // ================= CHỦ ĐỀ 3: SÓNG ĐIỆN TỪ & ỨNG DỤNG (P23–P33) =================
  {
    id: 'P23', topic: 'em', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Phát biểu nào sau đây là **ĐÚNG** khi nói về sóng điện từ?',
    options: [
      'Sóng điện từ là sóng ngang và không truyền được trong chân không.',
      'Sóng điện từ là sóng dọc và truyền được trong chân không.',
      'Sóng điện từ là sóng ngang và truyền được trong chân không.',
      'Sóng điện từ là sóng dọc và không truyền được trong chân không.'
    ],
    correct: 2,
    steps: ['Sóng điện từ luôn là sóng ngang ($\\vec{E} \\perp \\vec{v},\\ \\vec{B} \\perp \\vec{v}$) và truyền được trong chân không với tốc độ $c = 3\\cdot 10^8\\text{ m/s}$.'],
    trap: 'Khác sóng cơ: sóng điện từ không cần môi trường vật chất để truyền.'
  },
  {
    id: 'P24', topic: 'em', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Trong chân không, ánh sáng nhìn thấy có bước sóng nằm trong khoảng:',
    options: ['từ $380\\text{ nm}$ đến $760\\text{ nm}$.', 'từ $380\\text{ pm}$ đến $760\\text{ pm}$.', 'từ $380\\text{ }\\mu\\text{m}$ đến $760\\text{ }\\mu\\text{m}$.', 'từ $380\\text{ mm}$ đến $760\\text{ mm}$.'],
    correct: 0,
    steps: ['Ánh sáng khả kiến có bước sóng từ $0{,}38\\text{ }\\mu\\text{m} = 380\\text{ nm}$ (tím) đến $0{,}76\\text{ }\\mu\\text{m} = 760\\text{ nm}$ (đỏ).'],
    trap: 'Cẩn thận tiền tố: $\\text{nm}$ ($10^{-9}\\text{ m}$), đừng nhầm $\\text{pm}$ hay $\\mu\\text{m}$!'
  },
  {
    id: 'P25', topic: 'em', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 35,
    question: 'Sóng điện từ có bước sóng nào dưới đây trong chân không thuộc vùng **tia hồng ngoại**?',
    options: ['$7\\cdot 10^{-2}\\text{ m}$.', '$7\\cdot 10^{-6}\\text{ m}$.', '$7\\cdot 10^{-9}\\text{ m}$.', '$7\\cdot 10^{-12}\\text{ m}$.'],
    correct: 1,
    steps: ['Tia hồng ngoại có bước sóng từ $0{,}76\\text{ }\\mu\\text{m}$ ($7{,}6\\cdot 10^{-7}\\text{ m}$) đến $1\\text{ mm}$ ($10^{-3}\\text{ m}$).', 'Do đó $7\\cdot 10^{-6}\\text{ m} = 7\\text{ }\\mu\\text{m}$ thuộc tia hồng ngoại.'],
    trap: '$7\\cdot 10^{-2}\\text{ m}$ là sóng vô tuyến; $7\\cdot 10^{-9}\\text{ m}$ là tia UV/X; $7\\cdot 10^{-12}\\text{ m}$ là tia gamma.'
  },
  {
    id: 'P26', topic: 'em', category: 'theory', type: 'mcq', difficulty: 'Thông hiểu', time: 35,
    question: 'Các loại chìa khóa điều khiển từ xa của ô tô, xe máy và cửa cuốn thường sử dụng loại bức xạ nào?',
    options: ['Sóng vô tuyến.', 'Tia hồng ngoại.', 'Tia tử ngoại.', 'Ánh sáng nhìn thấy.'],
    correct: 0,
    steps: ['Chìa khóa ô tô/cửa cuốn dùng sóng vô tuyến để truyền tín hiệu xuyên qua vật cản nhỏ mà không cần hướng thẳng vào đầu thu.'],
    trap: 'Remote tivi/điều hòa dùng **tia hồng ngoại**, còn chìa khóa ô tô/cửa cuốn dùng **sóng vô tuyến**.'
  },
  {
    id: 'P27', topic: 'em', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 40,
    question: 'Ngày nay sóng WiFi có tần số $5\\text{ GHz}$ được sử dụng rộng rãi. Biết tốc độ sóng điện từ trong không khí là $3\\cdot 10^8\\text{ m/s}$. Bước sóng của sóng WiFi này bằng:',
    options: ['$0{,}8\\text{ m}$.', '$6\\text{ cm}$.', '$8\\text{ m}$.', '$0{,}125\\text{ m}$.'],
    correct: 1,
    steps: ['Đổi $f = 5\\text{ GHz} = 5\\cdot 10^9\\text{ Hz}$.', 'Bước sóng: $\\lambda = \\frac{c}{f} = \\frac{3\\cdot 10^8}{5\\cdot 10^9} = 0{,}06\\text{ m} = 6\\text{ cm}$.'],
    trap: 'Đổi chuẩn: $1\\text{ GHz} = 10^9\\text{ Hz}$ (Giga = tỉ).'
  },
  {
    id: 'P28', topic: 'em', category: 'theory', type: 'mcq', difficulty: 'Vận dụng', time: 40,
    question: 'Trong chân không, các bức xạ được sắp xếp theo thứ tự **bước sóng tăng dần** là:',
    options: [
      'tia hồng ngoại, ánh sáng tím, tia tử ngoại, tia X.',
      'tia hồng ngoại, ánh sáng tím, tia X, tia tử ngoại.',
      'ánh sáng tím, tia hồng ngoại, tia tử ngoại, tia X.',
      'tia X, tia tử ngoại, ánh sáng tím, tia hồng ngoại.'
    ],
    correct: 3,
    steps: ['Bước sóng tăng dần: gamma $\\to$ tia X $\\to$ tử ngoại $\\to$ tím $\\dots$ đỏ $\\to$ hồng ngoại $\\to$ vô tuyến.'],
    trap: 'Kiểm tra kỹ chiều **tăng dần** hay **giảm dần**, và bước sóng hay tần số!'
  },
  {
    id: 'P29', topic: 'em', category: 'theory', type: 'tf4', difficulty: 'Nền tảng', time: 45,
    question: 'Xét các ứng dụng thực tế của sóng điện từ. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Sóng vô tuyến được sử dụng trong truyền thanh và truyền hình để truyền thông tin đi xa.', correct: true },
      { text: 'b) Tia hồng ngoại được sử dụng trong điều khiển từ xa của tivi, điều hòa.', correct: true },
      { text: 'c) Tia tử ngoại được sử dụng trong chụp ảnh X-quang để quan sát xương bên trong cơ thể.', correct: false },
      { text: 'd) Tia gamma được sử dụng trong y học để tiêu diệt tế bào ung thư trong xạ trị.', correct: true }
    ],
    steps: ['a) ĐÚNG.', 'b) ĐÚNG.', 'c) SAI: Chụp ảnh X-quang dùng tia X (có khả năng đâm xuyên mạnh), không dùng tia tử ngoại.', 'd) ĐÚNG: Tia gamma có năng lượng và khả năng ion hóa cao.'],
    trap: 'Tia tử ngoại chỉ tác dụng bề mặt/phát quang, không đâm xuyên chụp xương được.'
  },
  {
    id: 'P30', topic: 'em', category: 'formula', type: 'tf4', difficulty: 'Thông hiểu', time: 55,
    question: 'Dùng sóng vô tuyến ngắn ($c = 3\\cdot 10^8\\text{ m/s}$, $f = 10^7\\text{ Hz}$) phát từ Trái Đất tới Mặt Trăng và thu tín hiệu phản xạ sau $2{,}5\\text{ s}$. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Sóng vô tuyến được sử dụng là sóng dọc.', correct: false },
      { text: 'b) Sóng vô tuyến này có bước sóng lớn hơn bước sóng tia hồng ngoại.', correct: true },
      { text: 'c) Bước sóng của sóng vô tuyến này là $3\\text{ m}$.', correct: false },
      { text: 'd) Khoảng cách từ Trái Đất đến Mặt Trăng trong lần đo là $7{,}5\\cdot 10^5\\text{ km}$.', correct: false }
    ],
    steps: ['a) SAI: Sóng vô tuyến là sóng điện từ $\\Rightarrow$ sóng ngang.', 'b) ĐÚNG: Sóng vô tuyến luôn có bước sóng lớn hơn tia hồng ngoại.', 'c) SAI: $\\lambda = \\frac{3\\cdot 10^8}{10^7} = 30\\text{ m}$.', 'd) SAI: $d = \\frac{1}{2}c\\Delta t = 0{,}5\\cdot 3\\cdot 10^8\\cdot 2{,}5 = 3{,}75\\cdot 10^8\\text{ m} = 3{,}75\\cdot 10^5\\text{ km}$.'],
    trap: 'Quên chia đôi ở ý d) sẽ dính ngay con số $7{,}5\\cdot 10^5\\text{ km}$!'
  },
  {
    id: 'P31', topic: 'em', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 40,
    question: 'Một sóng điện từ có tần số $1{,}5\\cdot 10^{10}\\text{ Hz}$, truyền trong chân không với tốc độ $3\\cdot 10^8\\text{ m/s}$. Bước sóng của sóng này bằng bao nhiêu mét?',
    answer: 0.02, unit: 'm',
    steps: ['$\\lambda = \\frac{c}{f} = \\frac{3\\cdot 10^8}{1{,}5\\cdot 10^{10}} = 0{,}02\\text{ m}$.'],
    trap: 'Kiểm tra số mũ: $10^8 / 10^{10} = 10^{-2}$.'
  },
  {
    id: 'P32', topic: 'em', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Phát sóng vô tuyến ($c = 3\\cdot 10^8\\text{ m/s}$) từ Trái Đất tới Mặt Trăng, sau $2{,}66\\text{ s}$ thu được tín hiệu phản xạ. Khoảng cách Trái Đất – Mặt Trăng bằng $x\\cdot 10^8\\text{ m}$. Giá trị của $x$ bằng bao nhiêu?',
    answer: 3.99, unit: '×10⁸ m',
    steps: ['Khoảng cách: $d = \\frac{1}{2}c\\Delta t = \\frac{1}{2}\\cdot 3\\cdot 10^8\\cdot 2{,}66 = 3{,}99\\cdot 10^8\\text{ m} \\Rightarrow x = 3{,}99$.'],
    trap: 'Nhớ hệ số $\\frac{1}{2}$ vì sóng đi từ Trái Đất đến Mặt Trăng rồi quay lại.'
  },
  {
    id: 'P33', topic: 'em', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 50,
    question: 'Một nguồn phát sóng vô tuyến đẳng hướng có công suất $P = 40\\text{ kW}$. Cường độ sóng tại điểm cách nguồn $20\\text{ km}$ bằng $x\\cdot 10^{-6}\\text{ W/m}^2$. Tìm $x$ (làm tròn đến chữ số hàng phần trăm).',
    answer: 7.96, unit: '×10⁻⁶',
    steps: ['Đổi $P = 40\\,000\\text{ W}$; $r = 20\\,000\\text{ m}$.', '$I = \\frac{P}{4\\pi r^2} = \\frac{40\\,000}{4\\pi\\cdot 20\\,000^2} \\approx 7{,}96\\cdot 10^{-6}\\text{ W/m}^2 \\Rightarrow x = 7{,}96$.'],
    trap: 'Đừng quên đổi kW $\\to$ W và km $\\to$ m.'
  },

  // ================= CHỦ ĐỀ 4: GIAO THOA SÓNG CƠ (P34–P44) =================
  {
    id: 'P34', topic: 'interf_mech', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Để tạo thành các vân giao thoa ổn định trên mặt nước thì hai nguồn sóng phải là hai nguồn kết hợp. Hai nguồn kết hợp **không nhất thiết** phải có:',
    options: ['cùng biên độ.', 'cùng tần số.', 'cùng phương dao động.', 'độ lệch pha không đổi theo thời gian.'],
    correct: 0,
    steps: ['Điều kiện hai nguồn kết hợp gồm: cùng phương, cùng tần số, độ lệch pha không đổi theo thời gian. Không bắt buộc cùng biên độ.'],
    trap: 'Nhiều bạn lầm tưởng phải "cùng biên độ" mới giao thoa được.'
  },
  {
    id: 'P35', topic: 'interf_mech', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Hai nguồn kết hợp $S_1, S_2$ trên mặt nước dao động **ngược pha** theo phương thẳng đứng. Tại trung điểm $M$ của đoạn $S_1S_2$, phần tử nước sẽ:',
    options: ['dao động với biên độ bằng nửa cực đại.', 'dao động với biên độ cực tiểu.', 'dao động với biên độ cực đại.', 'có biên độ tăng dần theo thời gian.'],
    correct: 1,
    steps: ['Tại trung điểm $M$ có $d_1 = d_2$, vì hai nguồn ngược pha nên hai sóng truyền tới $M$ ngược pha nhau $\\Rightarrow$ biên độ cực tiểu.'],
    trap: 'Đọc thật kỹ đề: hai nguồn **cùng pha** hay **ngược pha**!'
  },
  {
    id: 'P36', topic: 'interf_mech', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Hai nguồn $S_1, S_2$ trên mặt nước dao động cùng phương trình $u = a\\cos(40\\pi t)$, tốc độ truyền sóng $80\\text{ cm/s}$. Khoảng cách ngắn nhất giữa hai phần tử cực tiểu trên đoạn $S_1S_2$ bằng:',
    options: ['$4\\text{ cm}$.', '$6\\text{ cm}$.', '$2\\text{ cm}$.', '$1\\text{ cm}$.'],
    correct: 2,
    steps: ['$f = \\frac{40\\pi}{2\\pi} = 20\\text{ Hz} \\Rightarrow \\lambda = \\frac{v}{f} = \\frac{80}{20} = 4\\text{ cm}$.', 'Khoảng cách giữa hai cực tiểu liên tiếp trên đoạn nối hai nguồn là $\\frac{\\lambda}{2} = 2\\text{ cm}$.'],
    trap: 'Đừng nhầm với khoảng cách giữa cực đại và cực tiểu liên tiếp ($\\lambda/4 = 1\\text{ cm}$).'
  },
  {
    id: 'P37', topic: 'interf_mech', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Trong đoạn nối hai nguồn kết hợp đồng bộ tần số $40\\text{ Hz}$, khoảng cách giữa một cực đại và một cực tiểu gần nhau nhất là $0{,}75\\text{ cm}$. Tốc độ truyền sóng bằng:',
    options: ['$2{,}4\\text{ m/s}$.', '$1{,}2\\text{ m/s}$.', '$0{,}3\\text{ m/s}$.', '$0{,}6\\text{ m/s}$.'],
    correct: 1,
    steps: ['Khoảng cách cực đại – cực tiểu liên tiếp là $\\frac{\\lambda}{4} = 0{,}75\\text{ cm} \\Rightarrow \\lambda = 3\\text{ cm}$.', 'Tốc độ truyền sóng: $v = \\lambda f = 3\\cdot 40 = 120\\text{ cm/s} = 1{,}2\\text{ m/s}$.'],
    trap: 'Cẩn thận nhân $4$ (không phải nhân $2$) và đổi cm/s sang m/s.'
  },
  {
    id: 'P38', topic: 'interf_mech', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ cách nhau $18\\text{ cm}$, bước sóng $\\lambda = 3{,}5\\text{ cm}$. Số điểm dao động với biên độ cực đại trên đoạn $AB$ là:',
    options: ['$9$.', '$10$.', '$12$.', '$11$.'],
    correct: 3,
    steps: ['Áp dụng $N_{\\text{CĐ}} = 2\\left[\\frac{AB}{\\lambda}\\right] + 1 = 2\\left[\\frac{18}{3{,}5}\\right] + 1 = 2\\cdot 5 + 1 = 11$ điểm.'],
    trap: 'Lấy phần nguyên của $5{,}14$ là $5$, không làm tròn lên.'
  },
  {
    id: 'P39', topic: 'interf_mech', category: 'formula', type: 'mcq', difficulty: 'Vận dụng', time: 50,
    question: 'Hai nguồn đồng bộ $S_1, S_2$ cách nhau $10\\text{ cm}$, tần số $50\\text{ Hz}$, tốc độ sóng $75\\text{ cm/s}$. Số điểm dao động với biên độ **cực tiểu** trên đoạn $S_1S_2$ là:',
    options: ['$12$.', '$13$.', '$14$.', '$15$.'],
    correct: 2,
    steps: ['Bước sóng: $\\lambda = \\frac{75}{50} = 1{,}5\\text{ cm}$.', '$N_{\\text{CT}} = 2\\left[\\frac{10}{1{,}5} + 0{,}5\\right] = 2\\cdot [7{,}17] = 2\\cdot 7 = 14$ điểm cực tiểu.'],
    trap: 'Nhớ cộng $+0{,}5$ trước khi lấy phần nguyên đối với vân cực tiểu.'
  },
  {
    id: 'P40', topic: 'interf_mech', category: 'formula', type: 'tf4', difficulty: 'Thông hiểu', time: 60,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ cách nhau $16\\text{ cm}$ dao động với $f = 5\\text{ Hz}$. Điểm $C$ là cực tiểu có $AC = 17{,}2\\text{ cm}$, $BC = 13{,}6\\text{ cm}$; giữa $C$ và trung trực của $AB$ có **một dãy cực đại khác**. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Tại điểm $C$, hai sóng từ nguồn truyền đến ngược pha nhau.', correct: true },
      { text: 'b) Điểm $C$ thuộc vân cực tiểu thứ nhất tính từ đường trung trực.', correct: false },
      { text: 'c) Tốc độ truyền sóng trên mặt nước là $9\\text{ cm/s}$.', correct: false },
      { text: 'd) Có $13$ điểm dao động với biên độ cực đại trên đoạn $AB$.', correct: true }
    ],
    steps: ['a) ĐÚNG: Cực tiểu là nơi hai sóng ngược pha.', 'b) SAI: Giữa $C$ và trung trực có 1 cực đại $\\Rightarrow C$ là cực tiểu thứ 2.', 'c) SAI: $1{,}5\\lambda = 17{,}2 - 13{,}6 = 3{,}6 \\Rightarrow \\lambda = 2{,}4\\text{ cm} \\Rightarrow v = 2{,}4\\cdot 5 = 12\\text{ cm/s}$.', 'd) ĐÚNG: $N_{\\text{CĐ}} = 2[16/2{,}4] + 1 = 2\\cdot 6 + 1 = 13$.'],
    trap: 'Kiểm tra chính xác thứ tự cực tiểu thứ 2 ($1{,}5\\lambda$).'
  },
  {
    id: 'P41', topic: 'interf_mech', category: 'formula', type: 'tf4', difficulty: 'Vận dụng', time: 60,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ cách nhau $15\\text{ cm}$ dao động với $f = 10\\text{ Hz}$. Điểm $M$ là cực đại có $MA = 14{,}5\\text{ cm}$, $MB = 17{,}5\\text{ cm}$; giữa $M$ và trung trực của $AB$ còn **hai dãy cực đại khác**. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Tại điểm $M$, hai sóng từ nguồn truyền đến ngược pha nhau.', correct: false },
      { text: 'b) Điểm $M$ thuộc vân cực đại bậc $2$ tính từ trung trực.', correct: false },
      { text: 'c) Tốc độ truyền sóng trên mặt nước là $20\\text{ cm/s}$.', correct: false },
      { text: 'd) Có $30$ điểm dao động với biên độ cực tiểu trên đoạn $AB$.', correct: true }
    ],
    steps: ['a) SAI: $M$ cực đại nên hai sóng cùng pha.', 'b) SAI: Giữa $M$ và trung trực có 2 cực đại $\\Rightarrow M$ là cực đại bậc $3$.', 'c) SAI: $3\\lambda = 17{,}5 - 14{,}5 = 3 \\Rightarrow \\lambda = 1\\text{ cm} \\Rightarrow v = 1\\cdot 10 = 10\\text{ cm/s}$.', 'd) ĐÚNG: $-15 \\le (k+0{,}5)\\cdot 1 \\le 15 \\Leftrightarrow -15{,}5 \\le k \\le 14{,}5 \\Rightarrow 30$ điểm cực tiểu.'],
    trap: 'Cẩn thận khi chia $AB/\\lambda = 15$ nguyên — nhớ đếm đầy đủ cả hai phía từ $-15$ đến $14$!'
  },
  {
    id: 'P42', topic: 'interf_mech', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 40,
    question: 'Hai nguồn đồng bộ $S_1, S_2$ trên mặt nước có tần số $20\\text{ Hz}$ và tốc độ truyền sóng $80\\text{ cm/s}$. Khoảng cách giữa hai điểm cực đại liên tiếp trên đoạn $S_1S_2$ bằng bao nhiêu $\\text{cm}$?',
    answer: 2, unit: 'cm',
    steps: ['$\\lambda = \\frac{80}{20} = 4\\text{ cm}$.', 'Khoảng cách 2 cực đại liên tiếp trên $S_1S_2$: $d = \\frac{\\lambda}{2} = 2\\text{ cm}$.'],
    trap: 'Không quên chia đôi bước sóng $\\lambda$.'
  },
  {
    id: 'P43', topic: 'interf_mech', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ dao động với $f = 13\\text{ Hz}$. Điểm $M$ cách $A, B$ lần lượt $19\\text{ cm}$ và $23\\text{ cm}$ là cực đại; giữa $M$ và trung trực có $1$ dãy cực đại khác. Tốc độ truyền sóng bằng bao nhiêu $\\text{cm/s}$?',
    answer: 26, unit: 'cm/s',
    steps: ['$M$ là cực đại bậc $2$: $2\\lambda = 23 - 19 = 4\\text{ cm} \\Rightarrow \\lambda = 2\\text{ cm}$.', 'Tốc độ truyền sóng: $v = \\lambda f = 2\\cdot 13 = 26\\text{ cm/s}$.'],
    trap: 'Giữa $M$ và trung trực có $1$ cực đại khác $\\Rightarrow M$ bậc $2$, không phải bậc $1$.'
  },
  {
    id: 'P44', topic: 'interf_mech', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 65,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ cách nhau $25\\text{ cm}$, tần số $30\\text{ Hz}$, tốc độ sóng $60\\text{ cm/s}$. Xét hình vuông $AMNB$ trên mặt nước. Có bao nhiêu điểm dao động với biên độ **cực đại** trên cạnh $AM$?',
    answer: 7, unit: 'điểm',
    steps: ['Bước sóng: $\\lambda = \\frac{60}{30} = 2\\text{ cm}$.', 'Tại $A$: $\\Delta d_A = -25\\text{ cm}$. Tại $M$: $\\Delta d_M = 25 - 25\\sqrt{2} \\approx -10{,}36\\text{ cm}$.', 'Cực đại trên $AM$: $-25 \\le 2k \\le -10{,}36 \\Leftrightarrow -12{,}5 \\le k \\le -5{,}18 \\Rightarrow k \\in \\{-12; \\dots; -6\\}$ ($7$ điểm).'],
    trap: 'Chỉ đếm các số nguyên âm trong đoạn $[-12{,}5; -5{,}18]$, tức từ $-12$ đến $-6$.'
  },

  // ================= CHỦ ĐỀ 5: GIAO THOA ÁNH SÁNG YOUNG (P45–P55) =================
  {
    id: 'P45', topic: 'young', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Trong thí nghiệm giao thoa ánh sáng Young, dựa vào kết quả đo $a, D, i$, ta xác định được đại lượng nào sau đây?',
    options: ['Bước sóng của ánh sáng.', 'Tốc độ truyền ánh sáng trong chân không.', 'Tần số của ánh sáng.', 'Cường độ ánh sáng tại nguồn.'],
    correct: 0,
    steps: ['Từ $i = \\frac{\\lambda D}{a}$, đo được $a, D, i$ sẽ xác định trực tiếp bước sóng ánh sáng $\\lambda = \\frac{ai}{D}$.'],
    trap: 'Muốn tìm tần số cần biết thêm tốc độ ánh sáng $c$.'
  },
  {
    id: 'P46', topic: 'young', category: 'formula', type: 'mcq', difficulty: 'Nền tảng', time: 35,
    question: 'Trong giao thoa Young với ánh sáng đơn sắc, nếu tăng khoảng cách từ hai khe đến màn quan sát $D$ lên $2$ lần (giữ nguyên $a, \\lambda$) thì khoảng vân $i$:',
    options: ['không đổi.', 'giảm đi $2$ lần.', 'tăng lên $2$ lần.', 'tăng lên $4$ lần.'],
    correct: 2,
    steps: ['Vì $i = \\frac{\\lambda D}{a}$ tỉ lệ thuận với $D$, nên tăng $D$ lên $2$ lần thì $i$ tăng $2$ lần.'],
    trap: 'Khoảng vân tỉ lệ thuận với $D, \\lambda$ và tỉ lệ nghịch với $a$.'
  },
  {
    id: 'P47', topic: 'young', category: 'formula', type: 'mcq', difficulty: 'Nền tảng', time: 35,
    question: 'Trong thí nghiệm Young có khoảng vân $i$, vân tối thứ $3$ tính từ vân sáng trung tâm xuất hiện cách vân trung tâm một đoạn:',
    options: ['$0{,}5i$.', '$i$.', '$2i$.', '$2{,}5i$.'],
    correct: 3,
    steps: ['Vị trí vân tối thứ $n$: $x_t = (n - 0{,}5)i$. Với $n = 3 \\Rightarrow x_{t3} = 2{,}5i$.'],
    trap: 'Cẩn thận bẫy $3i$ (vân sáng bậc 3) hoặc $3{,}5i$ (vân tối thứ 4)!'
  },
  {
    id: 'P48', topic: 'young', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Trong thí nghiệm Young có $a = 3\\text{ mm}$, bước sóng $\\lambda = 0{,}6\\text{ }\\mu\\text{m}$, khoảng vân đo được là $0{,}4\\text{ mm}$. Khoảng cách từ hai khe đến màn $D$ bằng:',
    options: ['$1\\text{ m}$.', '$3\\text{ m}$.', '$2\\text{ m}$.', '$4\\text{ m}$.'],
    correct: 2,
    steps: ['Từ $i = \\frac{\\lambda D}{a} \\Rightarrow D = \\frac{ai}{\\lambda} = \\frac{3\\cdot 0{,}4}{0{,}6} = 2\\text{ m}$.'],
    trap: 'Chuẩn hóa đơn vị $a, i$ (mm), $\\lambda$ ($\\mu$m) $\\Rightarrow D$ ra thẳng mét!'
  },
  {
    id: 'P49', topic: 'young', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Giao thoa Young có $a = 0{,}5\\text{ mm}$, $D = 0{,}8\\text{ m}$. Khoảng cách giữa hai vân sáng bậc $3$ ở **hai phía** vân trung tâm bằng $5{,}4\\text{ mm}$. Bước sóng ánh sáng bằng:',
    options: ['$0{,}45\\text{ }\\mu\\text{m}$.', '$0{,}5625\\text{ }\\mu\\text{m}$.', '$0{,}60\\text{ }\\mu\\text{m}$.', '$0{,}72\\text{ }\\mu\\text{m}$.'],
    correct: 1,
    steps: ['Hai vân sáng bậc $3$ ở hai phía cách nhau $6i = 5{,}4\\text{ mm} \\Rightarrow i = 0{,}9\\text{ mm}$.', 'Bước sóng: $\\lambda = \\frac{ai}{D} = \\frac{0{,}5\\cdot 0{,}9}{0{,}8} = 0{,}5625\\text{ }\\mu\\text{m}$.'],
    trap: 'Hai phía cộng lại: $3i + 3i = 6i$ (không phải $3i$).'
  },
  {
    id: 'P50', topic: 'young', category: 'formula', type: 'mcq', difficulty: 'Vận dụng', time: 50,
    question: 'Trong thí nghiệm Young có $a = 1\\text{ mm}$, $D = 2\\text{ m}$, khoảng vân $i = 0{,}8\\text{ mm}$. Cho $c = 3\\cdot 10^8\\text{ m/s}$. Tần số của ánh sáng đơn sắc dùng trong thí nghiệm là:',
    options: ['$5{,}5\\cdot 10^{14}\\text{ Hz}$.', '$4{,}5\\cdot 10^{14}\\text{ Hz}$.', '$7{,}5\\cdot 10^{14}\\text{ Hz}$.', '$6{,}5\\cdot 10^{14}\\text{ Hz}$.'],
    correct: 2,
    steps: ['Bước sóng: $\\lambda = \\frac{ai}{D} = \\frac{1\\cdot 0{,}8}{2} = 0{,}4\\text{ }\\mu\\text{m} = 4\\cdot 10^{-7}\\text{ m}$.', 'Tần số: $f = \\frac{c}{\\lambda} = \\frac{3\\cdot 10^8}{4\\cdot 10^{-7}} = 7{,}5\\cdot 10^{14}\\text{ Hz}$.'],
    trap: 'Nhớ đổi $\\mu\\text{m} \\to 10^{-6}\\text{ m}$ khi tính tần số $f = c/\\lambda$.'
  },
  {
    id: 'P51', topic: 'young', category: 'formula', type: 'tf4', difficulty: 'Thông hiểu', time: 55,
    question: 'Trong thí nghiệm Young có $\\lambda = 0{,}6\\text{ }\\mu\\text{m}$, $a = 1\\text{ mm}$, $D = 2\\text{ m}$. Hiệu đường đi của ánh sáng từ hai khe tới $M$ và $N$ lần lượt là $2{,}4\\text{ }\\mu\\text{m}$ và $4{,}5\\text{ }\\mu\\text{m}$. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Khoảng vân trên màn quan sát có giá trị là $1{,}2\\text{ mm}$.', correct: true },
      { text: 'b) $M$ thuộc vân sáng bậc $4$ tính từ vân trung tâm.', correct: true },
      { text: 'c) Tại điểm $N$, sóng ánh sáng từ hai khe truyền đến ngược pha nhau.', correct: true },
      { text: 'd) Khoảng cách từ chính giữa vân sáng thứ nhất đến chính giữa vân sáng thứ $5$ liên tiếp là $4{,}8\\text{ mm}$.', correct: true }
    ],
    steps: ['a) ĐÚNG: $i = \\frac{0{,}6\\cdot 2}{1} = 1{,}2\\text{ mm}$.', 'b) ĐÚNG: $2{,}4/0{,}6 = 4$ (vân sáng bậc 4).', 'c) ĐÚNG: $4{,}5/0{,}6 = 7{,}5$ (vân tối thứ 8 $\\Rightarrow$ ngược pha).', 'd) ĐÚNG: $4i = 4\\cdot 1{,}2 = 4{,}8\\text{ mm}$.'],
    trap: 'Đừng ngại chọn cả 4 ý đều ĐÚNG khi mọi phép tính đều khớp chuẩn!'
  },
  {
    id: 'P52', topic: 'young', category: 'formula', type: 'tf4', difficulty: 'Vận dụng', time: 60,
    question: 'Thí nghiệm Young có $a = 0{,}25\\text{ mm}$, $D = 1\\text{ m}$, chiếu đồng thời $\\lambda_1 = 0{,}5\\text{ }\\mu\\text{m}$ và $\\lambda_2$. Khi đó vân sáng bậc $7$ của $\\lambda_1$ trùng vân sáng bậc $5$ của $\\lambda_2$. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Tại vị trí trùng nhau, sóng ánh sáng của hai bức xạ đã giao thoa với nhau.', correct: false },
      { text: 'b) Hệ vân giao thoa của bức xạ $\\lambda_1$ có khoảng vân bằng $2\\text{ mm}$.', correct: true },
      { text: 'c) Bước sóng $\\lambda_2$ có giá trị là $0{,}7\\text{ }\\mu\\text{m}$.', correct: true },
      { text: 'd) Khoảng cách ngắn nhất giữa hai vân sáng cùng màu với vân trung tâm là $10\\text{ mm}$.', correct: false }
    ],
    steps: ['a) SAI: Hai bức xạ khác tần số nên KHÔNG giao thoa với nhau.', 'b) ĐÚNG: $i_1 = \\frac{0{,}5\\cdot 1}{0{,}25} = 2\\text{ mm}$.', 'c) ĐÚNG: $7\\lambda_1 = 5\\lambda_2 \\Rightarrow \\lambda_2 = \\frac{7\\cdot 0{,}5}{5} = 0{,}7\\text{ }\\mu\\text{m}$.', 'd) SAI: $7/5$ đã tối giản nên $i_{\\text{trùng}} = 7i_1 = 7\\cdot 2 = 14\\text{ mm}$ (không phải $10\\text{ mm}$).'],
    trap: 'Kiểm tra kỹ ý d): lấy $7\\cdot i_1 = 14\\text{ mm}$, đừng lấy $5\\cdot i_1 = 10\\text{ mm}$!'
  },
  {
    id: 'P53', topic: 'young', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 40,
    question: 'Thí nghiệm Young có $\\lambda = 0{,}6\\text{ }\\mu\\text{m}$, $a = 1\\text{ mm}$, $D = 1\\text{ m}$. Khoảng cách giữa hai vân sáng liên tiếp trên màn bằng bao nhiêu $\\text{mm}$?',
    answer: 0.6, unit: 'mm',
    steps: ['$i = \\frac{\\lambda D}{a} = \\frac{0{,}6\\cdot 1}{1} = 0{,}6\\text{ mm}$.'],
    trap: 'Khoảng cách 2 vân sáng liên tiếp chính là khoảng vân $i$.'
  },
  {
    id: 'P54', topic: 'young', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Thí nghiệm Young có $a = 0{,}15\\text{ mm}$, $D = 1{,}5\\text{ m}$. Khoảng cách giữa $7$ vân sáng liên tiếp trên màn là $36\\text{ mm}$. Bước sóng ánh sáng bằng bao nhiêu $\\mu\\text{m}$?',
    answer: 0.6, unit: 'µm',
    steps: ['$7$ vân sáng liên tiếp gồm $6$ khoảng vân: $6i = 36\\text{ mm} \\Rightarrow i = 6\\text{ mm}$.', 'Bước sóng: $\\lambda = \\frac{ai}{D} = \\frac{0{,}15\\cdot 6}{1{,}5} = 0{,}6\\text{ }\\mu\\text{m}$.'],
    trap: 'Không chia $36$ cho $7$ — phải chia cho $7 - 1 = 6$!'
  },
  {
    id: 'P55', topic: 'young', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 45,
    question: 'Thí nghiệm Young có $a = 0{,}3\\text{ mm}$, $D = 1{,}5\\text{ m}$. Khoảng cách từ vân sáng bậc $2$ đến vân sáng bậc $8$ ở **cùng một phía** vân trung tâm là $18\\text{ mm}$. Bước sóng ánh sáng bằng bao nhiêu $\\mu\\text{m}$?',
    answer: 0.6, unit: 'µm',
    steps: ['Cùng một phía: $8i - 2i = 6i = 18\\text{ mm} \\Rightarrow i = 3\\text{ mm}$.', 'Bước sóng: $\\lambda = \\frac{ai}{D} = \\frac{0{,}3\\cdot 3}{1{,}5} = 0{,}6\\text{ }\\mu\\text{m}$.'],
    trap: 'Cùng phía trừ nhau ($8 - 2 = 6$), khác phía mới cộng nhau.'
  },

  // ================= CHỦ ĐỀ 6: SÓNG DỪNG & SÓNG PHẢN XẠ (P56–P66) =================
  {
    id: 'P56', topic: 'standing', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Trên một sợi dây đang có sóng dừng với bước sóng $\\lambda$. Khoảng cách giữa một nút sóng và một bụng sóng liên tiếp bằng:',
    options: ['$\\lambda$.', '$0{,}5\\lambda$.', '$0{,}25\\lambda$.', '$2\\lambda$.'],
    correct: 2,
    steps: ['Khoảng cách giữa 2 nút liên tiếp là $\\lambda/2$; bụng nằm chính giữa nên cách nút $\\lambda/4 = 0{,}25\\lambda$.'],
    trap: 'Đọc kỹ: nút–bụng ($0{,}25\\lambda$) khác nút–nút ($0{,}5\\lambda$).'
  },
  {
    id: 'P57', topic: 'standing', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 30,
    question: 'Trên một sợi dây có **hai đầu cố định** xuất hiện sóng dừng với $3$ bụng sóng. Số nút sóng trên dây (kể cả hai đầu) là:',
    options: ['$2$.', '$3$.', '$4$.', '$6$.'],
    correct: 2,
    steps: ['Với dây 2 đầu cố định: số nút = số bụng $+ 1 = 3 + 1 = 4$ nút.'],
    trap: 'Với dây 1 đầu cố định – 1 đầu tự do thì số nút = số bụng.'
  },
  {
    id: 'P58', topic: 'standing', category: 'theory', type: 'mcq', difficulty: 'Nền tảng', time: 35,
    question: 'Chọn phát biểu **SAI** về sự phản xạ sóng:',
    options: [
      'Sóng phản xạ có cùng tần số và bước sóng với sóng tới.',
      'Khi phản xạ tại đầu cố định, sóng phản xạ ngược pha với sóng tới.',
      'Tại đầu phản xạ cố định hình thành một bụng sóng.',
      'Khi phản xạ tại đầu tự do, sóng phản xạ cùng pha với sóng tới.'
    ],
    correct: 2,
    steps: ['Tại đầu cố định, sóng phản xạ ngược pha sóng tới nên triệt tiêu tạo thành **nút sóng**, không phải bụng sóng.'],
    trap: 'Đầu cố định = nút sóng; đầu tự do = bụng sóng.'
  },
  {
    id: 'P59', topic: 'standing', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 40,
    question: 'Một sợi dây dài $1{,}5\\text{ m}$ có **hai đầu cố định** đang có sóng dừng với $4$ bụng sóng. Bước sóng của sóng truyền trên dây bằng:',
    options: ['$1{,}5\\text{ m}$.', '$0{,}75\\text{ m}$.', '$0{,}5\\text{ m}$.', '$0{,}6\\text{ m}$.'],
    correct: 1,
    steps: ['Hai đầu cố định: $L = k\\frac{\\lambda}{2} \\Rightarrow 1{,}5 = 4\\cdot \\frac{\\lambda}{2} \\Rightarrow \\lambda = 0{,}75\\text{ m}$.'],
    trap: 'Mỗi bụng sóng ứng với nửa bước sóng $\\lambda/2$, không phải cả bước sóng $\\lambda$.'
  },
  {
    id: 'P60', topic: 'standing', category: 'formula', type: 'mcq', difficulty: 'Thông hiểu', time: 45,
    question: 'Trong thí nghiệm ống cộng hưởng chứa nước với âm thoa $f = 680\\text{ Hz}$, hai chiều dài cột không khí liên tiếp cho âm nghe to nhất là $12{,}5\\text{ cm}$ và $37{,}5\\text{ cm}$. Tốc độ truyền âm trong không khí là:',
    options: ['$170\\text{ m/s}$.', '$255\\text{ m/s}$.', '$340\\text{ m/s}$.', '$680\\text{ m/s}$.'],
    correct: 2,
    steps: ['$\\frac{\\lambda}{2} = L_2 - L_1 = 37{,}5 - 12{,}5 = 25\\text{ cm} \\Rightarrow \\lambda = 50\\text{ cm} = 0{,}5\\text{ m}$.', 'Tốc độ âm: $v = \\lambda f = 0{,}5\\cdot 680 = 340\\text{ m/s}$.'],
    trap: 'Phải nhân đôi $L_2 - L_1$ để ra bước sóng $\\lambda$.'
  },
  {
    id: 'P61', topic: 'standing', category: 'formula', type: 'mcq', difficulty: 'Vận dụng', time: 50,
    question: 'Trên sợi dây căng giữa **hai đầu cố định**, hai giá trị tần số liên tiếp (gần nhau nhất) tạo được sóng dừng là $525\\text{ Hz}$ và $600\\text{ Hz}$. Tần số nhỏ nhất có thể tạo sóng dừng trên dây là:',
    options: ['$37{,}5\\text{ Hz}$.', '$75\\text{ Hz}$.', '$150\\text{ Hz}$.', '$225\\text{ Hz}$.'],
    correct: 1,
    steps: ['Với hai đầu cố định: $f_k = k f_{\\min} \\Rightarrow f_{\\min} = f_{k+1} - f_k = 600 - 525 = 75\\text{ Hz}$.', 'Kiểm tra: $525 = 7\\cdot 75$; $600 = 8\\cdot 75$.'],
    trap: 'Chỉ chia đôi $(f_2 - f_1)/2$ khi dây có **1 đầu tự do**!'
  },
  {
    id: 'P62', topic: 'standing', category: 'theory', type: 'tf4', difficulty: 'Nền tảng', time: 45,
    question: 'Xét sự phản xạ sóng và điều kiện sóng dừng trên sợi dây. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Khi phản xạ tại đầu cố định, sóng phản xạ ngược pha với sóng tới tại điểm phản xạ.', correct: true },
      { text: 'b) Khi phản xạ tại đầu tự do, sóng phản xạ cùng pha với sóng tới tại điểm phản xạ.', correct: true },
      { text: 'c) Khoảng cách giữa hai nút sóng liên tiếp trên dây bằng nửa bước sóng.', correct: true },
      { text: 'd) Điều kiện sóng dừng trên dây $1$ đầu cố định – $1$ đầu tự do là $L = k\\frac{\\lambda}{2}$.', correct: false }
    ],
    steps: ['a) ĐÚNG.', 'b) ĐÚNG.', 'c) ĐÚNG.', 'd) SAI: Dây 1 đầu cố định – 1 đầu tự do có điều kiện $L = (2k+1)\\frac{\\lambda}{4}$ (số lẻ lần $\\lambda/4$).'],
    trap: 'Nhớ phân biệt rõ công thức 2 đầu cố định và 1 đầu tự do.'
  },
  {
    id: 'P63', topic: 'standing', category: 'formula', type: 'tf4', difficulty: 'Vận dụng', time: 55,
    question: 'Một sợi dây dài $L = 1{,}2\\text{ m}$ có **hai đầu cố định** đang có sóng dừng ổn định với tần số nguồn $f = 100\\text{ Hz}$ và đếm được $3$ bụng sóng. Chọn **ĐÚNG / SAI**:',
    statements: [
      { text: 'a) Trên dây có tất cả $4$ nút sóng (kể cả hai đầu dây).', correct: true },
      { text: 'b) Bước sóng của sóng truyền trên dây là $0{,}8\\text{ m}$.', correct: true },
      { text: 'c) Tốc độ truyền sóng trên sợi dây bằng $40\\text{ m/s}$.', correct: false },
      { text: 'd) Nếu giữ nguyên tốc độ sóng và giảm tần số nguồn xuống $50\\text{ Hz}$ thì trên dây xuất hiện $1$ bụng sóng.', correct: false }
    ],
    steps: ['a) ĐÚNG: $3$ bụng $\\Rightarrow 3 + 1 = 4$ nút.', 'b) ĐÚNG: $1{,}2 = 3\\frac{\\lambda}{2} \\Rightarrow \\lambda = 0{,}8\\text{ m}$.', 'c) SAI: $v = \\lambda f = 0{,}8\\cdot 100 = 80\\text{ m/s}$.', 'd) SAI: $f_{\\min} = \\frac{v}{2L} = \\frac{80}{2{,}4} \\approx 33{,}3\\text{ Hz}$; $50\\text{ Hz}$ không phải bội nguyên của $f_{\\min}$ nên không tạo sóng dừng!'],
    trap: 'Tần số $50\\text{ Hz}$ bằng một nửa $100\\text{ Hz}$ nên $k = 1{,}5$ (không nguyên $\\Rightarrow$ mất sóng dừng!).'
  },
  {
    id: 'P64', topic: 'standing', category: 'formula', type: 'input', difficulty: 'Nền tảng', time: 40,
    question: 'Một sợi dây dài $1{,}2\\text{ m}$ hai đầu cố định đang có sóng dừng với $3$ bụng sóng. Biết tần số nguồn là $100\\text{ Hz}$. Tốc độ truyền sóng trên dây bằng bao nhiêu $\\text{m/s}$?',
    answer: 80, unit: 'm/s',
    steps: ['$L = 3\\frac{\\lambda}{2} \\Rightarrow \\lambda = \\frac{2\\cdot 1{,}2}{3} = 0{,}8\\text{ m}$.', '$v = \\lambda f = 0{,}8\\cdot 100 = 80\\text{ m/s}$.'],
    trap: 'Đừng quên nhân $2$ khi rút $\\lambda$ từ $L = 3\\lambda/2$.'
  },
  {
    id: 'P65', topic: 'standing', category: 'formula', type: 'input', difficulty: 'Thông hiểu', time: 45,
    question: 'Trong thí nghiệm đo tốc độ truyền âm bằng ống trụ chứa nước với âm thoa $f = 680\\text{ Hz}$, hai vị trí liên tiếp nghe âm to nhất ứng với chiều dài cột không khí $L_1 = 12{,}0\\text{ cm}$ và $L_2 = 37{,}0\\text{ cm}$. Tốc độ truyền âm bằng bao nhiêu $\\text{m/s}$?',
    answer: 340, unit: 'm/s',
    steps: ['$L_2 - L_1 = \\frac{\\lambda}{2} = 25\\text{ cm} \\Rightarrow \\lambda = 0{,}5\\text{ m}$.', '$v = 2(L_2 - L_1)f = 2\\cdot 0{,}25\\cdot 680 = 340\\text{ m/s}$.'],
    trap: 'Nhớ đổi $L_1, L_2$ từ cm sang m!'
  },
  {
    id: 'P66', topic: 'standing', category: 'formula', type: 'input', difficulty: 'Vận dụng', time: 45,
    question: 'Khi khảo sát sóng dừng của một sóng âm có tần số $2\\,500\\text{ Hz}$, người ta thấy giữa hai nút sóng cách nhau $21\\text{ cm}$ có $3$ vị trí bụng sóng. Tốc độ truyền âm bằng bao nhiêu $\\text{m/s}$?',
    answer: 350, unit: 'm/s',
    steps: ['Giữa 2 nút có $3$ bụng sóng: $3\\frac{\\lambda}{2} = 21\\text{ cm} \\Rightarrow \\lambda = 14\\text{ cm} = 0{,}14\\text{ m}$.', 'Tốc độ truyền âm: $v = \\lambda f = 0{,}14\\cdot 2500 = 350\\text{ m/s}$.'],
    trap: 'Đổi $\\lambda = 14\\text{ cm} = 0{,}14\\text{ m}$ để ra đơn vị m/s.'
  }
];
