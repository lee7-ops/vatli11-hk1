// Ngân hàng 64 câu hỏi Vật Lí 11 HK1 - Mức độ SIÊU KHÓ & CỰC HẠN (Vận dụng biến đổi & Lý thuyết bẫy sâu)
// Biên soạn bám sát 7 đề ôn tập cuối HK1 + Chủ đề 8 (Sóng điện từ) + Chủ đề 9 (Giao thoa) + Chủ đề 10 (Sóng dừng)

window.TOPICS = [
  { id: 'oscillation', name: 'Dao động & Năng lượng', icon: '⚡', color: '#ff3355' },
  { id: 'waves', name: 'Sóng cơ, Đồ thị & Sóng âm', icon: '🌊', color: '#1368ce' },
  { id: 'em', name: 'Sóng điện từ & Ứng dụng', icon: '📡', color: '#0ea5e9' },
  { id: 'interf_mech', name: 'Giao thoa sóng cơ', icon: '🎯', color: '#d89e00' },
  { id: 'young', name: 'Giao thoa ánh sáng Young', icon: '🌈', color: '#864cbf' },
  { id: 'standing', name: 'Sóng dừng & Sóng phản xạ', icon: '🎸', color: '#26890c' }
];

window.SVG_DIAGRAMS = {
  wd_graph: `
    <svg viewBox="0 0 420 200" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wdGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff3366" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ff3366" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <!-- Grid -->
      <g stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4">
        <line x1="55" y1="40" x2="380" y2="40"/>
        <line x1="55" y1="100" x2="380" y2="100"/>
        <line x1="155" y1="30" x2="155" y2="160"/>
        <line x1="255" y1="30" x2="255" y2="160"/>
        <line x1="355" y1="30" x2="355" y2="160"/>
      </g>
      <!-- Axes -->
      <line x1="55" y1="160" x2="395" y2="160" stroke="#e2e8f0" stroke-width="2"/>
      <polygon points="395,156 405,160 395,164" fill="#e2e8f0"/>
      <line x1="55" y1="168" x2="55" y2="20" stroke="#e2e8f0" stroke-width="2"/>
      <polygon points="51,22 55,12 59,22" fill="#e2e8f0"/>
      <!-- Curve: 0 -> 90 -> 0 -> 90 (sin^2) -->
      <path d="M 55 160 C 95 160, 115 40, 155 40 C 195 40, 215 160, 255 160 C 295 160, 315 40, 355 40 L 355 160 Z" fill="url(#wdGrad)"/>
      <path d="M 55 160 C 95 160, 115 40, 155 40 C 195 40, 215 160, 255 160 C 295 160, 315 40, 355 40" fill="none" stroke="#ff4d79" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Dots -->
      <circle cx="155" cy="40" r="5" fill="#ffd166"/>
      <circle cx="255" cy="160" r="5" fill="#ffd166"/>
      <!-- Labels -->
      <text x="12" y="24" fill="#f8fafc" font-size="13" font-weight="700">Wđ (mJ)</text>
      <text x="26" y="45" fill="#ffd166" font-size="13" font-weight="700">90</text>
      <text x="38" y="176" fill="#cbd5e1" font-size="13">O</text>
      <text x="142" y="180" fill="#ffd166" font-size="13" font-weight="700">0,15</text>
      <text x="242" y="180" fill="#ffd166" font-size="13" font-weight="700">0,30</text>
      <text x="342" y="180" fill="#cbd5e1" font-size="13">0,45</text>
      <text x="385" y="182" fill="#f8fafc" font-size="13" font-weight="700">t (s)</text>
    </svg>
  `,
  wave_dir: `
    <svg viewBox="0 0 440 200" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Axis -->
      <line x1="35" y1="100" x2="410" y2="100" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="410,96 420,100 410,104" fill="#94a3b8"/>
      <line x1="45" y1="180" x2="45" y2="20" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="41,22 45,12 49,22" fill="#94a3b8"/>
      <!-- Sine wave: one full wavelength from x=45 to x=365 (L=320, peak at 125, zero at 205, trough at 285, zero at 365) -->
      <path d="M 45 100 C 75 20, 95 20, 125 20 C 155 20, 175 100, 205 100 C 235 100, 255 180, 285 180 C 315 180, 335 100, 365 100 C 380 60, 392 40, 405 30" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Point M on right slope of crest (x=175, y≈62) with UP arrow -->
      <circle cx="170" cy="54" r="6" fill="#ff3366" stroke="#fff" stroke-width="2"/>
      <line x1="170" y1="45" x2="170" y2="16" stroke="#ff3366" stroke-width="3"/>
      <polygon points="164,22 170,10 176,22" fill="#ff3366"/>
      <text x="182" y="38" fill="#ff6b8b" font-size="14" font-weight="800">M (đi lên)</text>
      <!-- Point N on rising slope from trough (x=330, y≈146) -->
      <circle cx="330" cy="146" r="6" fill="#fbbf24" stroke="#fff" stroke-width="2"/>
      <text x="342" y="156" fill="#fbbf24" font-size="15" font-weight="800">N (?)</text>
      <!-- Labels -->
      <text x="20" y="24" fill="#f8fafc" font-size="14" font-weight="700">u</text>
      <text x="28" y="116" fill="#cbd5e1" font-size="13">O</text>
      <text x="408" y="122" fill="#f8fafc" font-size="14" font-weight="700">x</text>
      <text x="115" y="118" fill="#94a3b8" font-size="11">λ/4</text>
      <text x="196" y="118" fill="#94a3b8" font-size="11">λ/2</text>
      <text x="272" y="118" fill="#94a3b8" font-size="11">3λ/4</text>
      <text x="360" y="118" fill="#94a3b8" font-size="11">λ</text>
    </svg>
  `,
  two_waves: `
    <svg viewBox="0 0 440 205" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Vertical Grid every 10 cm (x=40 to 400 -> 360px = 60cm => 6px/cm) -->
      <g stroke="rgba(255,255,255,0.12)" stroke-dasharray="3 3">
        <line x1="100" y1="20" x2="100" y2="175"/>
        <line x1="160" y1="20" x2="160" y2="175"/>
        <line x1="220" y1="20" x2="220" y2="175"/>
        <line x1="280" y1="20" x2="280" y2="175"/>
        <line x1="340" y1="20" x2="340" y2="175"/>
        <line x1="400" y1="20" x2="400" y2="175"/>
      </g>
      <line x1="35" y1="100" x2="420" y2="100" stroke="#e2e8f0" stroke-width="2"/>
      <line x1="40" y1="180" x2="40" y2="18" stroke="#e2e8f0" stroke-width="2"/>
      <!-- Wave a: 3 wavelengths in 360px => 120px each (20cm), amplitude 62 -->
      <path d="M 40 100 Q 70 15, 100 100 T 160 100 T 220 100 T 280 100 T 340 100 T 400 100" fill="none" stroke="#ff4d79" stroke-width="3"/>
      <!-- Wave b: 2.5 wavelengths in 360px => 144px each (24cm), half=72px, amplitude 40 -->
      <path d="M 40 100 Q 76 45, 112 100 T 184 100 T 256 100 T 328 100 T 400 100" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="7 4"/>
      <!-- Legend -->
      <rect x="260" y="10" width="150" height="44" rx="8" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.15)"/>
      <line x1="272" y1="25" x2="298" y2="25" stroke="#ff4d79" stroke-width="3"/>
      <text x="305" y="29" fill="#ff8fa3" font-size="12" font-weight="700">Sóng a (3 bước)</text>
      <line x1="272" y1="43" x2="298" y2="43" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5 3"/>
      <text x="305" y="47" fill="#7dd3fc" font-size="12" font-weight="700">Sóng b (2,5 bước)</text>
      <!-- Axis labels -->
      <text x="34" y="192" fill="#cbd5e1" font-size="12">0</text>
      <text x="150" y="192" fill="#cbd5e1" font-size="12">20</text>
      <text x="270" y="192" fill="#cbd5e1" font-size="12">40</text>
      <text x="385" y="192" fill="#ffd166" font-size="12" font-weight="700">60 cm</text>
    </svg>
  `,
  ship_echo: `
    <svg viewBox="0 0 440 170" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Water -->
      <rect x="10" y="128" width="420" height="32" rx="6" fill="rgba(56,189,248,0.22)"/>
      <line x1="10" y1="128" x2="430" y2="128" stroke="#38bdf8" stroke-width="2"/>
      <!-- Island -->
      <path d="M 15 128 Q 40 92 78 128 Z" fill="#475569"/>
      <circle cx="46" cy="88" r="6" fill="#ffd166"/>
      <line x1="46" y1="94" x2="46" y2="110" stroke="#ffd166" stroke-width="2.5"/>
      <text x="20" y="150" fill="#e2e8f0" font-size="12" font-weight="700">Đảo (Người)</text>
      <!-- Ship -->
      <polygon points="225,128 295,128 285,112 235,112" fill="#f43f5e"/>
      <rect x="248" y="96" width="24" height="16" fill="#f8fafc"/>
      <rect x="256" y="84" width="8" height="12" fill="#fbbf24"/>
      <text x="242" y="150" fill="#fda4af" font-size="12" font-weight="700">Tàu (x = ?)</text>
      <!-- Cliff -->
      <polygon points="360,128 380,35 425,35 425,128" fill="#64748b"/>
      <text x="366" y="150" fill="#e2e8f0" font-size="12" font-weight="700">Vách núi</text>
      <!-- Dimension 2550 m -->
      <line x1="46" y1="42" x2="375" y2="42" stroke="#ffd166" stroke-width="1.8" stroke-dasharray="5 4"/>
      <polygon points="46,42 54,38 54,46" fill="#ffd166"/>
      <polygon points="375,42 367,38 367,46" fill="#ffd166"/>
      <rect x="172" y="29" width="86" height="24" rx="6" fill="#1e293b"/>
      <text x="183" y="45" fill="#ffd166" font-size="13" font-weight="800">2 550 m</text>
      <!-- Sound rays -->
      <path d="M 240 100 L 70 100" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M 285 95 L 368 78 L 70 84" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
    </svg>
  `,
  standing_4: `
    <svg viewBox="0 0 440 165" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Dimension 48 cm -->
      <line x1="40" y1="26" x2="400" y2="26" stroke="#ffd166" stroke-width="2"/>
      <polygon points="40,26 48,22 48,30" fill="#ffd166"/>
      <polygon points="400,26 392,22 392,30" fill="#ffd166"/>
      <rect x="170" y="13" width="100" height="24" rx="6" fill="#1e293b"/>
      <text x="183" y="29" fill="#ffd166" font-size="13" font-weight="800">d = 48 cm</text>
      <!-- Equilibrium line -->
      <line x1="30" y1="100" x2="410" y2="100" stroke="rgba(255,255,255,0.22)" stroke-dasharray="4 4"/>
      <!-- 4 loops (90px each: 40->130->220->310->400) -->
      <path d="M 40 100 Q 85 45, 130 100 T 220 100 T 310 100 T 400 100" fill="none" stroke="#4ade80" stroke-width="3.2"/>
      <path d="M 40 100 Q 85 155, 130 100 T 220 100 T 310 100 T 400 100" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="6 4" opacity="0.8"/>
      <!-- Nodes -->
      <circle cx="40" cy="100" r="6" fill="#ff3366" stroke="#fff" stroke-width="2"/>
      <circle cx="130" cy="100" r="5" fill="#e2e8f0"/>
      <circle cx="220" cy="100" r="5" fill="#e2e8f0"/>
      <circle cx="310" cy="100" r="5" fill="#e2e8f0"/>
      <circle cx="400" cy="100" r="6" fill="#ff3366" stroke="#fff" stroke-width="2"/>
      <text x="26" y="132" fill="#ff8fa3" font-size="12" font-weight="700">Nút 1</text>
      <text x="380" y="132" fill="#ff8fa3" font-size="12" font-weight="700">Nút 5</text>
      <text x="164" y="156" fill="#86efac" font-size="12" font-weight="700">4 bụng sóng liên tiếp</text>
    </svg>
  `,
  satellite_geo: `
    <svg viewBox="0 0 420 220" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Earth -->
      <circle cx="150" cy="128" r="64" fill="rgba(14,165,233,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="150" cy="128" r="4" fill="#f8fafc"/>
      <text x="136" y="148" fill="#e2e8f0" font-size="12" font-weight="700">O</text>
      <!-- Vertical line O - D - A -->
      <line x1="150" y1="128" x2="150" y2="22" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <!-- Station D -->
      <circle cx="150" cy="64" r="5" fill="#4ade80" stroke="#fff" stroke-width="1.5"/>
      <text x="160" y="69" fill="#86efac" font-size="12" font-weight="700">D (Đài phát)</text>
      <!-- Satellite A -->
      <polygon points="150,14 160,24 150,34 140,24" fill="#ffd166" stroke="#fff" stroke-width="1.5"/>
      <line x1="126" y1="24" x2="174" y2="24" stroke="#ffd166" stroke-width="2.5"/>
      <text x="180" y="28" fill="#ffd166" font-size="12" font-weight="800">A (Vệ tinh địa tĩnh)</text>
      <!-- Tangent B: OB=64, OA=106 -> cos(theta)=64/106=0.604 -> sin=0.797 -> B=(150+51, 128-38.7)=(201, 89) -->
      <line x1="150" y1="128" x2="201" y2="89" stroke="#f472b6" stroke-width="2"/>
      <line x1="150" y1="24" x2="201" y2="89" stroke="#ff4d79" stroke-width="2.5"/>
      <!-- Right angle marker at B -->
      <circle cx="201" cy="89" r="5" fill="#ff4d79" stroke="#fff" stroke-width="1.5"/>
      <text x="211" y="94" fill="#ff8fa3" font-size="12" font-weight="700">B (Tiếp điểm)</text>
      <!-- Labels -->
      <text x="24" y="45" fill="#93c5fd" font-size="12" font-weight="700">AD = h = 36 600 km</text>
      <text x="24" y="68" fill="#f9a8d4" font-size="12" font-weight="700">OB = R = 6 400 km</text>
      <text x="24" y="91" fill="#ff8fa3" font-size="12" font-weight="700">AB = √(h² + 2Rh)</text>
      <text x="24" y="114" fill="#fde68a" font-size="12" font-weight="700">t_max = (h + AB) / c</text>
      <!-- Pointer to h -->
      <line x1="145" y1="44" x2="122" y2="44" stroke="#93c5fd" stroke-width="1.2" stroke-dasharray="3 2"/>
      <!-- Right side note -->
      <rect x="242" y="128" width="160" height="58" rx="10" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.16)"/>
      <text x="255" y="150" fill="#7dd3fc" font-size="11.5" font-weight="700">Góc OBA = 90°</text>
      <text x="255" y="168" fill="#e2e8f0" font-size="11.5">Tia tiếp tuyến có quãng</text>
      <text x="255" y="182" fill="#e2e8f0" font-size="11.5">đường về mặt đất xa nhất!</text>
    </svg>
  `,
  square_interf: `
    <svg viewBox="0 0 420 215" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Square ABCD: A=(120,175), B=(260,175), C=(260,35), D=(120,35) -->
      <rect x="120" y="35" width="140" height="140" fill="rgba(216,158,0,0.08)" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- Hyperbolas -->
      <g fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="1.4" stroke-dasharray="4 3">
        <line x1="190" y1="18" x2="190" y2="195"/>
        <path d="M 162 20 Q 176 105, 162 195"/>
        <path d="M 218 20 Q 204 105, 218 195"/>
        <path d="M 134 25 Q 158 105, 134 195"/>
        <path d="M 246 25 Q 222 105, 246 195"/>
      </g>
      <!-- Diagonal BD -->
      <line x1="120" y1="35" x2="260" y2="175" stroke="#ff4d79" stroke-width="3.5"/>
      <!-- Sources A, B -->
      <circle cx="120" cy="175" r="7" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="260" cy="175" r="7" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="120" cy="35" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
      <circle cx="260" cy="35" r="5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
      <!-- Labels -->
      <text x="98" y="192" fill="#ffd166" font-size="13" font-weight="800">A</text>
      <text x="270" y="192" fill="#ffd166" font-size="13" font-weight="800">B</text>
      <text x="98" y="34" fill="#7dd3fc" font-size="13" font-weight="800">D</text>
      <text x="270" y="34" fill="#7dd3fc" font-size="13" font-weight="800">C</text>
      <text x="166" y="197" fill="#e2e8f0" font-size="12" font-weight="700">AB = 10 cm</text>
      <text x="285" y="102" fill="#ff8fa3" font-size="12" font-weight="700">Xét trên BD:</text>
      <text x="285" y="122" fill="#e2e8f0" font-size="11.5">Δd_D = DA − DB</text>
      <text x="285" y="140" fill="#e2e8f0" font-size="11.5">Δd_B = BA − BB</text>
    </svg>
  `,
  circle_interf: `
    <svg viewBox="0 0 430 195" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- AB line -->
      <line x1="35" y1="98" x2="315" y2="98" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Circle center O=(175,98), R=62 -->
      <circle cx="175" cy="98" r="62" fill="rgba(134,76,191,0.16)" stroke="#ffd166" stroke-width="2.5"/>
      <!-- Hyperbolas -->
      <g fill="none" stroke="#38bdf8" stroke-width="1.6">
        <line x1="175" y1="18" x2="175" y2="178"/>
        <path d="M 148 20 Q 160 98, 148 176"/>
        <path d="M 202 20 Q 190 98, 202 176"/>
        <path d="M 102 28 Q 124 98, 102 168" stroke="#ff4d79" stroke-width="2"/>
        <path d="M 248 28 Q 226 98, 248 168" stroke="#ff4d79" stroke-width="2"/>
      </g>
      <!-- Points -->
      <circle cx="55" cy="98" r="7" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="295" cy="98" r="7" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="113" cy="98" r="5" fill="#ff4d79" stroke="#fff" stroke-width="1.5"/>
      <circle cx="237" cy="98" r="5" fill="#ff4d79" stroke="#fff" stroke-width="1.5"/>
      <circle cx="175" cy="98" r="4" fill="#fff"/>
      <!-- Labels -->
      <text x="44" y="122" fill="#ffd166" font-size="13" font-weight="800">A</text>
      <text x="291" y="122" fill="#ffd166" font-size="13" font-weight="800">B</text>
      <text x="95" y="118" fill="#ff8fa3" font-size="12" font-weight="800">M</text>
      <text x="242" y="118" fill="#ff8fa3" font-size="12" font-weight="800">N</text>
      <text x="179" y="114" fill="#fff" font-size="11" font-weight="700">O</text>
      <rect x="320" y="54" width="102" height="86" rx="10" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.16)"/>
      <text x="330" y="76" fill="#ffd166" font-size="11.5" font-weight="700">AB = 10 cm</text>
      <text x="330" y="95" fill="#7dd3fc" font-size="11.5" font-weight="700">R = 3 cm</text>
      <text x="330" y="114" fill="#ff8fa3" font-size="11">k = ±4 tiếp xúc</text>
      <text x="330" y="129" fill="#ff8fa3" font-size="11">tại M, N (1 điểm)</text>
    </svg>
  `,
  mn_cut_ab: `
    <svg viewBox="0 0 430 215" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- AB horizontal: A=(45,108), B=(295,108), L=250 (10px/cm) -->
      <!-- I at IA=16cm -> x=45+160=205, IB=90 -->
      <!-- MI = 12cm -> y = 108 ± 90 (scaled) -> M=(205,26), N=(205,190) -->
      <line x1="45" y1="108" x2="295" y2="108" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Triangle MAB and NAB -->
      <line x1="45" y1="108" x2="205" y2="26" stroke="#7dd3fc" stroke-width="2"/>
      <line x1="295" y1="108" x2="205" y2="26" stroke="#7dd3fc" stroke-width="2"/>
      <line x1="205" y1="26" x2="205" y2="190" stroke="#ff4d79" stroke-width="3" stroke-dasharray="6 3"/>
      <!-- Sample hyperbola crossing MI and NI -->
      <path d="M 226 16 Q 212 108, 226 200" fill="none" stroke="#4ade80" stroke-width="2"/>
      <!-- Points -->
      <circle cx="45" cy="108" r="6.5" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="295" cy="108" r="6.5" fill="#ffd166" stroke="#fff" stroke-width="2"/>
      <circle cx="205" cy="26" r="5.5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
      <circle cx="205" cy="190" r="5.5" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
      <circle cx="205" cy="108" r="4.5" fill="#ff4d79" stroke="#fff" stroke-width="1.5"/>
      <!-- Labels -->
      <text x="27" y="114" fill="#ffd166" font-size="13" font-weight="800">A</text>
      <text x="304" y="114" fill="#ffd166" font-size="13" font-weight="800">B</text>
      <text x="214" y="29" fill="#7dd3fc" font-size="13" font-weight="800">M</text>
      <text x="214" y="196" fill="#7dd3fc" font-size="13" font-weight="800">N</text>
      <text x="190" y="125" fill="#ff8fa3" font-size="12" font-weight="800">I</text>
      <text x="108" y="60" fill="#bae6fd" font-size="11.5" font-weight="700">20 cm</text>
      <text x="248" y="60" fill="#bae6fd" font-size="11.5" font-weight="700">15 cm</text>
      <rect x="318" y="42" width="104" height="90" rx="10" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.16)"/>
      <text x="326" y="64" fill="#ffd166" font-size="11.5" font-weight="700">AB = 25 cm</text>
      <text x="326" y="83" fill="#ff8fa3" font-size="11">Chia 2 đoạn:</text>
      <text x="326" y="100" fill="#e2e8f0" font-size="11">MI và NI đối</text>
      <text x="326" y="117" fill="#e2e8f0" font-size="11">xứng qua AB!</text>
    </svg>
  `,
  young_shift: `
    <svg viewBox="0 0 430 185" class="q-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Slits plane -->
      <line x1="75" y1="22" x2="75" y2="62" stroke="#cbd5e1" stroke-width="4"/>
      <line x1="75" y1="76" x2="75" y2="110" stroke="#cbd5e1" stroke-width="4"/>
      <line x1="75" y1="124" x2="75" y2="162" stroke="#cbd5e1" stroke-width="4"/>
      <text x="48" y="74" fill="#ffd166" font-size="12" font-weight="800">S₁</text>
      <text x="48" y="122" fill="#ffd166" font-size="12" font-weight="800">S₂</text>
      <text x="20" y="98" fill="#cbd5e1" font-size="11">a</text>
      <!-- Center axis -->
      <line x1="75" y1="93" x2="365" y2="93" stroke="rgba(255,255,255,0.35)" stroke-dasharray="4 4"/>
      <!-- Initial screen (dashed) at x=345 -->
      <line x1="345" y1="22" x2="345" y2="162" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="325" y="177" fill="#7dd3fc" font-size="11.5" font-weight="700">Màn D</text>
      <!-- Moved screen (solid) at x=255 -->
      <line x1="255" y1="22" x2="255" y2="162" stroke="#ff4d79" stroke-width="3.5"/>
      <text x="218" y="177" fill="#ff8fa3" font-size="11.5" font-weight="700">D − ΔD (lại gần)</text>
      <!-- Arrow ΔD -->
      <line x1="340" y1="138" x2="262" y2="138" stroke="#ffd166" stroke-width="2.5"/>
      <polygon points="268,133 257,138 268,143" fill="#ffd166"/>
      <text x="280" y="130" fill="#ffd166" font-size="11.5" font-weight="800">ΔD = 0,5 m</text>
      <!-- Point M level line -->
      <line x1="230" y1="45" x2="365" y2="45" stroke="rgba(74,222,128,0.6)" stroke-dasharray="3 3"/>
      <circle cx="345" cy="45" r="5" fill="#38bdf8"/>
      <circle cx="255" cy="45" r="5" fill="#ff4d79"/>
      <text x="354" y="49" fill="#86efac" font-size="11.5" font-weight="700">x_M = 4,5 mm</text>
      <text x="354" y="97" fill="#e2e8f0" font-size="12" font-weight="700">O</text>
      <!-- Note -->
      <text x="108" y="34" fill="#fde68a" font-size="11.5" font-weight="700">D giảm ⇒ i giảm ⇒ bậc tại M TĂNG!</text>
    </svg>
  `
};

window.QUESTIONS = [
  // ================= CHUYÊN ĐỀ 1: DAO ĐỘNG & NĂNG LƯỢNG (8 CÂU) =================
  {
    id: 'Q01',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Một cơ cấu dao động điều hòa có cơ năng $W = 240\\text{ mJ}$. Tại li độ $x_1 = 4\\text{ cm}$, động năng của cơ cấu là $200\\text{ mJ}$. Một cảm biến chỉ được phép hoạt động khi động năng **không vượt quá** $150\\text{ mJ}$. Độ lớn li độ nhỏ nhất để cảm biến hoạt động là:',
    options: ['$4{,}5\\text{ cm}$', '$6{,}0\\text{ cm}$', '$8{,}0\\text{ cm}$', '$9{,}0\\text{ cm}$'],
    correct: 1,
    hint: 'Đừng vội tìm $m$ hay $\\omega$! Hãy chuyển điều kiện $W_đ$ sang thế năng $W_t = W - W_đ$, rồi lập tỉ số $\\frac{W_t}{W_{t1}} = \\frac{x^2}{x_1^2}$.',
    steps: [
      'Tại $x_1 = 4\\text{ cm}$: thế năng là $W_{t1} = W - W_{đ1} = 240 - 200 = 40\\text{ mJ}$.',
      'Điều kiện hoạt động: $W_đ \\le 150\\text{ mJ} \\Leftrightarrow W_t = W - W_đ \\ge 240 - 150 = 90\\text{ mJ}$.',
      'Vì $W_t = \\frac{1}{2}m\\omega^2 x^2 \\propto x^2$, lập tỉ số khử ẩn $\\frac{1}{2}m\\omega^2$: $\\frac{x^2}{x_1^2} = \\frac{W_t}{W_{t1}} \\ge \\frac{90}{40} = \\frac{9}{4}$.',
      'Lấy căn hai vế: $|x| \\ge \\frac{3}{2}|x_1| = \\frac{3}{2}\\cdot 4 = 6{,}0\\text{ cm}$.'
    ],
    trap: 'Lỗi kinh điển: Lập tỉ số trực tiếp $\\frac{150}{200}$ với $x^2$ (nhầm $W_đ$ tỉ lệ thuận với $x^2$) hoặc quên khai căn bình phương $x^2$!'
  },
  {
    id: 'Q02',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 70,
    svg: 'wd_graph',
    question: 'Một con lắc lò xo có vật nặng khối lượng $m = 200\\text{ g}$ dao động điều hòa. Đồ thị động năng $W_đ$ theo thời gian $t$ được cho như hình vẽ. Lấy $\\pi^2 = 10$. Biên độ dao động của vật bằng:',
    options: ['$4{,}5\\text{ cm}$', '$9{,}0\\text{ cm}$', '$12{,}0\\text{ cm}$', '$18{,}0\\text{ cm}$'],
    correct: 1,
    hint: 'Nhớ chu kì biến thiên của động năng $T\' = \\frac{T}{2}$. Rút $A$ từ $W_{đ\\max} = \\frac{1}{2}m\\frac{4\\pi^2}{T^2}A^2$.',
    steps: [
      'Từ đồ thị: $W_{đ\\max} = W = 90\\text{ mJ} = 0{,}09\\text{ J}$.',
      'Một chu kì tuần hoàn của động năng (từ $0 \\to \\max \\to 0$) là $T\' = 0{,}30\\text{ s}$.',
      'Chu kì dao động điều hòa của vật: $T = 2T\' = 0{,}60\\text{ s} \\Rightarrow \\omega = \\frac{2\\pi}{0{,}6} = \\frac{10\\pi}{3}\\text{ rad/s}$.',
      'Biến đổi $W = \\frac{1}{2}m\\omega^2 A^2 \\Rightarrow A = \\sqrt{\\frac{2W}{m\\omega^2}} = \\sqrt{\\frac{2\\cdot 0{,}09}{0{,}2 \\cdot \\frac{100\\cdot 10}{9}}} = \\sqrt{0{,}0081} = 0{,}09\\text{ m} = 9{,}0\\text{ cm}$.'
    ],
    trap: 'Bẫy cực gắt: Đọc nhầm $T = 0{,}30\\text{ s}$ (quên nhân đôi chu kì động năng) sẽ ra ngay đáp án nhiễu $4{,}5\\text{ cm}$!'
  },
  {
    id: 'Q03',
    topic: 'oscillation',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 75,
    question: 'Một vật dao động điều hòa khi qua vị trí $x_1 = 6\\text{ cm}$ có tốc độ $v_1 = 16\\pi\\text{ cm/s}$; khi qua $x_2 = -8\\text{ cm}$ có tốc độ $v_2 = 12\\pi\\text{ cm/s}$. Quãng đường vật đi được trong khoảng thời gian $1{,}5\\text{ s}$ bằng bao nhiêu $\\text{cm}$?',
    answer: 60,
    unit: 'cm',
    hint: 'Khử biên độ $A$ từ 2 phương trình độc lập thời gian để tìm $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$, sau đó tính $T$, $A$ và quãng đường trong $\\frac{\\Delta t}{T}$ chu kì.',
    steps: [
      'Từ $A^2 = x_1^2 + \\frac{v_1^2}{\\omega^2} = x_2^2 + \\frac{v_2^2}{\\omega^2} \\Rightarrow \\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$.',
      'Thay số: $\\omega = \\sqrt{\\frac{(16\\pi)^2 - (12\\pi)^2}{(-8)^2 - 6^2}} = \\sqrt{\\frac{112\\pi^2}{28}} = 2\\pi\\text{ rad/s} \\Rightarrow T = \\frac{2\\pi}{\\omega} = 1\\text{ s}$.',
      'Tính biên độ: $A = \\sqrt{6^2 + \\left(\\frac{16\\pi}{2\\pi}\\right)^2} = \\sqrt{36 + 64} = 10\\text{ cm}$.',
      'Khoảng thời gian $\\Delta t = 1{,}5\\text{ s} = 1{,}5T$. Trong mỗi nửa chu kì vật luôn đi $2A$, nên $S = 3 \\cdot 2A = 6A = 60\\text{ cm}$.'
    ],
    trap: 'Lưu ý $x_2^2 - x_1^2$ ở mẫu ngược thứ tự với $v_1^2 - v_2^2$ ở tử. Nếu viết nhầm dấu sẽ bị căn số âm!'
  },
  {
    id: 'Q04',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Một chất điểm dao động điều hòa với biên độ $A$ và tốc độ cực đại $v_{\\max}$. Tại vị trí có động năng bằng $3$ lần thế năng, tốc độ của chất điểm có độ lớn bằng:',
    options: ['$\\frac{1}{2}v_{\\max}$', '$\\frac{\\sqrt{3}}{2}v_{\\max}$', '$\\frac{\\sqrt{2}}{2}v_{\\max}$', '$\\frac{3}{4}v_{\\max}$'],
    correct: 1,
    hint: 'Biến đổi $W = W_đ + W_t$ theo $W_đ$, sau đó dùng tỉ số $\\frac{W_đ}{W} = \\left(\\frac{v}{v_{\\max}}\\right)^2$.',
    steps: [
      'Theo đề bài: $W_đ = 3W_t \\Rightarrow W_t = \\frac{1}{3}W_đ$.',
      'Cơ năng toàn phần: $W = W_đ + W_t = W_đ + \\frac{1}{3}W_đ = \\frac{4}{3}W_đ \\Rightarrow \\frac{W_đ}{W} = \\frac{3}{4}$.',
      'Mà $\\frac{W_đ}{W} = \\frac{\\frac{1}{2}mv^2}{\\frac{1}{2}mv_{\\max}^2} = \\frac{v^2}{v_{\\max}^2} = \\frac{3}{4}$.',
      'Suy ra $|v| = \\frac{\\sqrt{3}}{2}v_{\\max}$.'
    ],
    trap: 'Bẫy phản xạ: Học sinh nhớ vẹt "$W_đ = 3W_t \\Rightarrow |x| = A/2$" rồi khoanh nhầm $|v| = v_{\\max}/2$!'
  },
  {
    id: 'Q05',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 50,
    question: 'Một con lắc lò xo nằm ngang dao động tắt dần. Sau $2$ chu kì đầu tiên, biên độ dao động giảm $20\\%$ so với biên độ ban đầu $A_0$. Phần trăm cơ năng của con lắc **đã bị tiêu hao** sau $2$ chu kì đó là:',
    options: ['$20\\%$', '$36\\%$', '$40\\%$', '$64\\%$'],
    correct: 1,
    hint: 'Biên độ còn lại $A = 0{,}8A_0$. Cơ năng tỉ lệ với bình phương biên độ ($W \\propto A^2$). Đề hỏi phần **đã tiêu hao**!',
    steps: [
      'Sau 2 chu kì, biên độ giảm $20\\%$ nên biên độ còn lại là $A = (1 - 0{,}2)A_0 = 0{,}8A_0$.',
      'Tỉ số cơ năng còn lại so với ban đầu: $\\frac{W}{W_0} = \\left(\\frac{A}{A_0}\\right)^2 = 0{,}8^2 = 0{,}64 = 64\\%$.',
      'Phần trăm cơ năng đã bị tiêu hao chuyển thành nhiệt: $\\frac{\\Delta W}{W_0} = 1 - \\frac{W}{W_0} = 1 - 0{,}64 = 36\\%$.'
    ],
    trap: 'Bẫy kép: $64\\%$ là phần năng lượng CÒN LẠI; còn $40\\%$ là lỗi lấy $2 \\times 20\\%$ (chỉ đúng xấp xỉ khi độ giảm rất nhỏ $\\ll 1\\%$).'
  },
  {
    id: 'Q06',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một con lắc lò xo $(m, k)$ chịu tác dụng của ngoại lực cưỡng bức $F = F_0\\cos(10\\pi t)\\text{ (N)}$ thì xảy ra cộng hưởng. Nếu tăng khối lượng vật lên $4$ lần và giảm độ cứng lò xo đi một nửa thì để **tiếp tục cộng hưởng**, chu kì của ngoại lực cưỡng bức phải có giá trị là:',
    options: ['$0{,}2\\sqrt{2}\\text{ s}$', '$0{,}4\\sqrt{2}\\text{ s}$', '$0{,}4\\text{ s}$', '$1{,}6\\text{ s}$'],
    correct: 1,
    hint: 'Điều kiện cộng hưởng: $T_{ngl} = T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$. Lập tỉ số $\\frac{T_0\'}{T_0}$ khi $m\' = 4m$ và $k\' = k/2$.',
    steps: [
      'Ban đầu có cộng hưởng nên $T_0 = T_{ngl} = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{10\\pi} = 0{,}2\\text{ s}$.',
      'Ta có $T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$. Khi $m\' = 4m$ và $k\' = \\frac{k}{2}$:',
      '$\\frac{T_0\'}{T_0} = \\sqrt{\\frac{m\'}{m}\\cdot\\frac{k}{k\'}} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}$.',
      'Vậy chu kì ngoại lực mới phải là $T_{ngl}\' = T_0\' = 2\\sqrt{2} \\cdot 0{,}2 = 0{,}4\\sqrt{2}\\text{ s}$.'
    ],
    trap: 'Rất nhiều bạn chia nhầm $4/2 = 2$ thay vì $4 / (1/2) = 8$, dẫn đến đáp án nhiễu $0{,}2\\sqrt{2}\\text{ s}$!'
  },
  {
    id: 'Q07',
    topic: 'oscillation',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Một con lắc lò xo có tần số riêng $f_0 = 5\\text{ Hz}$ chịu tác dụng của ngoại lực cưỡng bức $F = F_0\\cos(12\\pi t)\\text{ (N)}$. Xét tính **ĐÚNG / SAI** của 4 nhận định sau về dao động tắt dần và cưỡng bức:',
    statements: [
      { text: 'a) Khi dao động ổn định, tần số dao động của con lắc bằng $6\\text{ Hz}$.', correct: true },
      { text: 'b) Trong dao động tắt dần, cả động năng và thế năng của vật đều giảm liên tục theo thời gian.', correct: false },
      { text: 'c) Nếu đổi tần số ngoại lực từ $6\\text{ Hz}$ thành $4{,}5\\text{ Hz}$ (giữ nguyên $F_0$) thì biên độ dao động cưỡng bức tăng lên.', correct: true },
      { text: 'd) Nếu đột ngột ngừng tác dụng ngoại lực trong môi trường có lực cản nhỏ, vật lập tức đứng yên tại vị trí cân bằng.', correct: false }
    ],
    hint: 'Nhớ $f = \\omega/(2\\pi)$, biên độ cưỡng bức càng lớn khi $|f - f_0|$ càng nhỏ, và phân biệt cơ năng vs động năng/thế năng trong dao động tắt dần.',
    steps: [
      'a) ĐÚNG: $f = \\frac{\\omega}{2\\pi} = \\frac{12\\pi}{2\\pi} = 6\\text{ Hz}$. Dao động cưỡng bức ổn định có tần số bằng tần số ngoại lực.',
      'b) SAI: Trong dao động tắt dần, động năng và thế năng vẫn luân phiên chuyển hóa cho nhau (tăng giảm xen kẽ), chỉ có CƠ NĂNG toàn phần giảm dần.',
      'c) ĐÚNG: Độ lệch tần số ban đầu $|6 - 5| = 1\\text{ Hz}$; lúc sau $|4{,}5 - 5| = 0{,}5\\text{ Hz}$ (gần $f_0$ hơn) nên biên độ tăng lên.',
      'd) SAI: Khi ngừng ngoại lực, hệ chuyển sang dao động tự do tắt dần chứ không đứng yên ngay lập tức.'
    ],
    trap: 'Ý b) là bẫy kinh điển của đề thi cuối kì: "động năng và thế năng giảm liên tục" là SAI — chỉ biên độ và cơ năng giảm dần!'
  },
  {
    id: 'Q08',
    topic: 'oscillation',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Phát biểu nào sau đây là **ĐÚNG** khi nói về một chất điểm dao động điều hòa trên trục $Ox$?',
    options: [
      'Cơ năng của vật biến thiên tuần hoàn theo thời gian với chu kì bằng một nửa chu kì dao động.',
      'Vận tốc và gia tốc luôn ngược pha nhau, nên khi vận tốc cực đại thì gia tốc cực tiểu.',
      'Khi vật đi từ vị trí cân bằng ra biên âm, gia tốc có giá trị dương và độ lớn tăng dần, còn vận tốc có giá trị âm và độ lớn giảm dần.',
      'Tại vị trí động năng bằng thế năng, độ lớn gia tốc của vật bằng một nửa gia tốc cực đại.'
    ],
    correct: 2,
    hint: 'Xét dấu của $x$, $v$ và $a = -\\omega^2 x$ khi vật đi từ $x = 0$ sang $x = -A$.',
    steps: [
      'Phương án A SAI: Cơ năng được bảo toàn (hằng số), chỉ động năng và thế năng biến thiên tuần hoàn với chu kì $T/2$.',
      'Phương án B SAI: Gia tốc luôn sớm pha $\\pi/2$ (vuông pha) so với vận tốc; khi $|v|$ cực đại thì $a = 0$.',
      'Phương án C ĐÚNG: Từ VTCB ra biên âm thì $x < 0 \\Rightarrow a = -\\omega^2 x > 0$ và $|x|$ tăng nên $|a|$ tăng dần; đi theo chiều âm nên $v < 0$ và ra biên nên tốc độ $|v|$ giảm dần về $0$.',
      'Phương án D SAI: Khi $W_đ = W_t \\Rightarrow |x| = \\frac{A}{\\sqrt{2}} \\Rightarrow |a| = \\frac{a_{\\max}}{\\sqrt{2}}$.'
    ],
    trap: 'Nhiều bạn nhầm "đi ra biên âm thì gia tốc âm" — thực tế lực kéo về và gia tốc luôn hướng về VTCB nên ở nửa âm ($x < 0$), gia tốc mang dấu DƯƠNG!'
  },

  // ================= CHUYÊN ĐỀ 2: SÓNG CƠ, ĐỒ THỊ & SÓNG ÂM (8 CÂU) =================
  {
    id: 'Q09',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 70,
    question: 'Nguồn sóng $S$ dao động điều hòa với tần số $f = 50\\text{ Hz}$. Hai điểm $A$ và $B$ trên cùng một phương truyền sóng, cách nhau $15\\text{ cm}$, luôn dao động **ngược pha** nhau. Biết tốc độ truyền sóng nằm trong khoảng $2{,}5\\text{ m/s} < v < 3{,}5\\text{ m/s}$. Bước sóng của sóng này bằng:',
    options: ['$5{,}0\\text{ cm}$', '$6{,}0\\text{ cm}$', '$7{,}5\\text{ cm}$', '$10{,}0\\text{ cm}$'],
    correct: 1,
    hint: 'Ngược pha: $d = (2k+1)\\frac{\\lambda}{2} = (2k+1)\\frac{v}{2f}$. Rút $v$ theo $k$, kẹp vào $(2{,}5; 3{,}5)$ để tìm số nguyên $k$, rồi tính $\\lambda$.',
    steps: [
      'Hai điểm ngược pha cách nhau $d = 0{,}15\\text{ m}$ thỏa mãn: $d = (2k+1)\\frac{\\lambda}{2} = (2k+1)\\frac{v}{2f}$.',
      'Rút tốc độ: $v = \\frac{2fd}{2k+1} = \\frac{2\\cdot 50\\cdot 0{,}15}{2k+1} = \\frac{15}{2k+1}\\text{ (m/s)}$.',
      'Kẹp khoảng: $2{,}5 < \\frac{15}{2k+1} < 3{,}5 \\Leftrightarrow 4{,}28 < 2k+1 < 6$.',
      'Vì $2k+1$ là số nguyên lẻ nên $2k+1 = 5 \\Rightarrow v = 3\\text{ m/s} \\Rightarrow \\lambda = \\frac{v}{f} = \\frac{3}{50} = 0{,}06\\text{ m} = 6{,}0\\text{ cm}$.'
    ],
    trap: 'Chú ý đổi $d = 15\\text{ cm} = 0{,}15\\text{ m}$ trước khi kẹp với $v$ (m/s), và nhớ đề hỏi BƯỚC SÓNG $\\lambda$ chứ không dừng ở $v$!'
  },
  {
    id: 'Q10',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 50,
    svg: 'wave_dir',
    question: 'Hình vẽ biểu diễn hình dạng một sóng ngang đang truyền dọc theo trục $Ox$ tại một thời điểm $t$. Biết tại thời điểm đó phần tử tại $M$ đang chuyển động **đi lên** (theo chiều dương $Ou$). Chiều truyền sóng và chiều chuyển động của điểm $N$ lúc đó là:',
    options: [
      'Sóng truyền theo chiều dương $Ox$, điểm $N$ đi lên.',
      'Sóng truyền theo chiều dương $Ox$, điểm $N$ đi xuống.',
      'Sóng truyền theo chiều âm $Ox$, điểm $N$ đi lên.',
      'Sóng truyền theo chiều âm $Ox$, điểm $N$ đi xuống.'
    ],
    correct: 1,
    hint: 'Mẹo đồ thị: Hãy tưởng tượng dịch toàn bộ đường sóng đi một đoạn nhỏ theo chiều truyền sóng! Ở vị trí nào đường mới nằm cao hơn đường cũ thì điểm đó đang ĐI LÊN.',
    steps: [
      'Thử dịch đường sóng sang PHẢI (chiều dương $+Ox$) một chút $\\Delta x > 0$:',
      'Tại hoành độ của $M$ (sườn phải của đỉnh sóng), đường sóng mới nằm CAO hơn đường cũ $\\Rightarrow M$ đi lên (khớp giả thiết!).',
      'Do đó sóng đang truyền theo chiều dương $Ox$ (từ trái sang phải).',
      'Cũng với đường sóng dịch sang phải đó, tại hoành độ của $N$ (sườn đi lên từ đáy), đường sóng mới nằm THẤP hơn đường cũ $\\Rightarrow N$ đang đi xuống.'
    ],
    trap: 'Đừng bao giờ nhớ máy móc "sườn đi lên thì điểm đi lên" mà không xét chiều truyền sóng! Luôn dùng phép dịch đồ thị (tức quy tắc sườn trước/sau).'
  },
  {
    id: 'Q11',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    svg: 'two_waves',
    question: 'Hai sóng $a$ và $b$ cùng truyền trong một môi trường đồng tính với tốc độ $v = 1{,}2\\text{ m/s}$. Hình vẽ biểu diễn đồ thị li độ của hai sóng theo vị trí tại cùng một thời điểm trên đoạn dài $60\\text{ cm}$. Hiệu tần số $|f_a - f_b|$ của hai sóng bằng:',
    options: ['$0{,}5\\text{ Hz}$', '$1{,}0\\text{ Hz}$', '$1{,}2\\text{ Hz}$', '$2{,}0\\text{ Hz}$'],
    correct: 1,
    hint: 'Đếm số bước sóng của mỗi đường trên $60\\text{ cm}$ để rút $\\lambda_a, \\lambda_b$, rồi dùng $f = v/\\lambda$ (nhớ đổi cm sang m).',
    steps: [
      'Trên đoạn $60\\text{ cm}$, sóng $a$ thực hiện đúng $3$ bước sóng $\\Rightarrow \\lambda_a = \\frac{60}{3} = 20\\text{ cm} = 0{,}20\\text{ m}$.',
      'Sóng $b$ thực hiện đúng $2{,}5$ bước sóng $\\Rightarrow \\lambda_b = \\frac{60}{2{,}5} = 24\\text{ cm} = 0{,}24\\text{ m}$.',
      'Vì cùng truyền trong một môi trường nên cùng tốc độ $v = 1{,}2\\text{ m/s}$:',
      '$f_a = \\frac{1{,}2}{0{,}20} = 6\\text{ Hz}$; $f_b = \\frac{1{,}2}{0{,}24} = 5\\text{ Hz} \\Rightarrow |f_a - f_b| = 1{,}0\\text{ Hz}$.'
    ],
    trap: 'Cẩn thận khi đếm sóng $b$: trên $60\\text{ cm}$ có $5$ nửa bước sóng tức $2{,}5\\lambda_b$, không phải $2\\lambda_b$!'
  },
  {
    id: 'Q12',
    topic: 'waves',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 70,
    svg: 'ship_echo',
    question: 'Một người đứng trên bờ đảo cách một vách núi thẳng đứng $2\\,550\\text{ m}$. Giữa đảo và vách núi có một chiếc tàu neo đậu. Khi tàu hú còi một lần, người trên đảo nghe được hai tiếng còi cách nhau $5\\text{ s}$. Biết tốc độ truyền âm trong không khí là $340\\text{ m/s}$. Khoảng cách từ tàu đến **đảo** bằng bao nhiêu mét?',
    answer: 1700,
    unit: 'm',
    hint: 'Gọi $x$ là khoảng cách từ tàu đến đảo. Lập quãng đường âm truyền trực tiếp $s_1 = x$ và âm phản xạ $s_2 = 2(L - x) + x$, rồi giải $\\frac{s_2 - s_1}{v} = \\Delta t$.',
    steps: [
      'Gọi $x\\text{ (m)}$ là khoảng cách từ tàu đến đảo $\\Rightarrow$ khoảng cách từ tàu đến vách núi là $L - x = 2550 - x$.',
      'Quãng đường âm truyền trực tiếp: $s_1 = x$. Quãng đường âm phản xạ từ vách núi về đảo: $s_2 = 2(L - x) + x = 2L - x$.',
      'Hiệu thời gian: $\\Delta t = \\frac{s_2 - s_1}{v} = \\frac{2(L - x)}{v} = 5\\text{ s}$.',
      'Suy ra $L - x = \\frac{340 \\cdot 5}{2} = 850\\text{ m} \\Rightarrow x = 2550 - 850 = 1700\\text{ m}$.'
    ],
    trap: 'Cực dễ sập bẫy điền $850\\text{ m}$ — đó là khoảng cách từ tàu đến VÁCH NÚI, còn đề hỏi khoảng cách đến ĐẢO!'
  },
  {
    id: 'Q13',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Một sóng cơ truyền dọc theo trục $Ox$ có phương trình $u = 5\\cos(20\\pi t - 0{,}5\\pi x)$ (trong đó $u$ tính bằng $\\text{cm}$, $x$ tính bằng $\\text{m}$, $t$ tính bằng $\\text{s}$). Tỉ số giữa **tốc độ truyền sóng** $v$ và **tốc độ dao động cực đại** $v_{\\max}$ của phần tử môi trường bằng:',
    options: ['$\\frac{40}{\\pi}$', '$\\frac{2}{5\\pi}$', '$\\frac{4}{\\pi}$', '$\\frac{20}{\\pi}$'],
    correct: 0,
    hint: 'So sánh cực kỹ đơn vị của $u$ (cm) và $x$ (m)! Rút $\\lambda$ từ $\\frac{2\\pi x}{\\lambda} = 0{,}5\\pi x$, tính $v = \\frac{\\omega\\lambda}{2\\pi}$ và $v_{\\max} = \\omega A$.',
    steps: [
      'Đồng nhất pha theo $x$: $\\frac{2\\pi x}{\\lambda} = 0{,}5\\pi x \\Rightarrow \\lambda = 4\\text{ m}$ (vì $x$ tính bằng m).',
      'Tốc độ truyền sóng: $v = \\frac{\\omega \\lambda}{2\\pi} = \\frac{20\\pi \\cdot 4}{2\\pi} = 40\\text{ m/s}$.',
      'Tốc độ dao động cực đại của phần tử: đổi $A = 5\\text{ cm} = 0{,}05\\text{ m} \\Rightarrow v_{\\max} = \\omega A = 20\\pi \\cdot 0{,}05 = \\pi\\text{ m/s}$.',
      'Lập tỉ số: $\\frac{v}{v_{\\max}} = \\frac{40}{\\pi}$ (hoặc biến đổi gọn $\\frac{v}{v_{\\max}} = \\frac{\\lambda}{2\\pi A} = \\frac{4}{2\\pi \\cdot 0{,}05} = \\frac{40}{\\pi}$).'
    ],
    trap: 'Bẫy lệch đơn vị ($u$ tính bằng cm, $x$ tính bằng m): nếu quên đổi $A = 5\\text{ cm} \\to 0{,}05\\text{ m}$ sẽ ra ngay đáp án nhiễu $\\frac{2}{5\\pi}$!'
  },
  {
    id: 'Q14',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một nguồn điểm phát sóng đẳng hướng trong môi trường không hấp thụ. Tại điểm $A$ cách nguồn $2\\text{ m}$, cường độ sóng là $18\\text{ W/m}^2$. Đặt một tấm thu diện tích $0{,}5\\text{ m}^2$ vuông góc phương truyền sóng tại điểm $B$ cách nguồn $6\\text{ m}$. Năng lượng sóng tấm thu hấp thụ hoàn toàn trong $1\\text{ phút}$ là:',
    options: ['$10\\text{ J}$', '$60\\text{ J}$', '$180\\text{ J}$', '$540\\text{ J}$'],
    correct: 1,
    hint: 'Khử công suất $P$ bằng tỉ số $I \\propto \\frac{1}{r^2}$ để tìm $I_B$, sau đó dùng $E = I_B \\cdot S \\cdot t$ (đổi phút sang giây).',
    steps: [
      'Cường độ sóng cầu $I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$.',
      'Lập tỉ số: $\\frac{I_B}{I_A} = \\left(\\frac{r_A}{r_B}\\right)^2 = \\left(\\frac{2}{6}\\right)^2 = \\frac{1}{9} \\Rightarrow I_B = \\frac{18}{9} = 2\\text{ W/m}^2$.',
      'Năng lượng sóng truyền tới tấm thu trong $t = 1\\text{ phút} = 60\\text{ s}$:',
      '$E = I_B \\cdot S \\cdot t = 2 \\cdot 0{,}5 \\cdot 60 = 60\\text{ J}$.'
    ],
    trap: 'Hai cái bẫy cùng lúc: chia cho $3$ thay vì $3^2 = 9$ (ra $180\\text{ J}$) hoặc quên đổi $1\\text{ phút} = 60\\text{ s}$!'
  },
  {
    id: 'Q15',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Trong thí nghiệm đo tốc độ truyền âm trong không khí, học sinh đo được tần số $f = (500 \\pm 2)\\text{ Hz}$ và bước sóng $\\lambda = (68{,}0 \\pm 0{,}4)\\text{ cm}$. Kết quả viết đúng của tốc độ truyền âm $v$ là:',
    options: [
      '$v = (340{,}0 \\pm 2{,}0)\\text{ m/s}$',
      '$v = (340{,}0 \\pm 3{,}4)\\text{ m/s}$',
      '$v = (340{,}0 \\pm 0{,}8)\\text{ m/s}$',
      '$v = (340{,}0 \\pm 2{,}4)\\text{ m/s}$'
    ],
    correct: 1,
    hint: 'Với tích $v = \\lambda f$, sai số tỉ đối bằng TỔNG các sai số tỉ đối: $\\frac{\\Delta v}{\\bar{v}} = \\frac{\\Delta \\lambda}{\\bar{\\lambda}} + \\frac{\\Delta f}{\\bar{f}}$.',
    steps: [
      'Giá trị trung bình: $\\bar{v} = \\bar{\\lambda}\\cdot \\bar{f} = 0{,}680 \\cdot 500 = 340{,}0\\text{ m/s}$.',
      'Sai số tỉ đối của phép đo gián tiếp: $\\frac{\\Delta v}{\\bar{v}} = \\frac{\\Delta \\lambda}{\\bar{\\lambda}} + \\frac{\\Delta f}{\\bar{f}} = \\frac{0{,}4}{68{,}0} + \\frac{2}{500} \\approx 0{,}00588 + 0{,}004 = 0{,}00988$.',
      'Sai số tuyệt đối: $\\Delta v = 340{,}0 \\cdot 0{,}00988 \\approx 3{,}36 \\approx 3{,}4\\text{ m/s}$.',
      'Viết kết quả: $v = (340{,}0 \\pm 3{,}4)\\text{ m/s}$.'
    ],
    trap: 'Cấm tuyệt đối lấy $\\Delta v = \\Delta\\lambda\\cdot \\Delta f$ ($0{,}8$) hoặc quên thành phần sai số của $f$ ($2{,}0$)! Phải cộng sai số tỉ đối!'
  },
  {
    id: 'Q16',
    topic: 'waves',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Nhận định nào sau đây là **SAI** khi nói về sóng cơ và thí nghiệm đo sóng âm?',
    options: [
      'Khi sóng âm truyền từ không khí vào nước, tần số sóng không đổi nhưng tốc độ truyền sóng và bước sóng đều tăng.',
      'Trên dao động kí điện tử, nếu giảm độ chia thời gian mỗi ô (ms/ô) xuống 2 lần thì số ô giữa hai đỉnh liên tiếp của tín hiệu âm sẽ tăng lên 2 lần.',
      'Quá trình truyền sóng cơ là quá trình truyền năng lượng và pha dao động; tốc độ truyền sóng luôn bằng tốc độ dao động cực đại của phần tử môi trường.',
      'Khi sóng nước truyền qua, miếng xốp nổi trên mặt nước chỉ dao động lên xuống tại chỗ quanh vị trí cân bằng.'
    ],
    correct: 2,
    hint: 'Phân biệt tốc độ truyền sóng $v = \\lambda f$ (phụ thuộc bản chất môi trường) và tốc độ dao động phần tử $v_{\\max} = \\omega A$ (phụ thuộc biên độ).',
    steps: [
      'A ĐÚNG: Sóng âm truyền trong chất lỏng nhanh hơn trong chất khí; $f$ không đổi nên $\\lambda = v/f$ tăng.',
      'B ĐÚNG: Chu kì $T = N\\cdot \\tau$ không đổi; giảm $\\tau$ đi 2 lần thì số ô $N$ tăng gấp đôi.',
      'C SAI: Tốc độ truyền sóng $v = \\lambda f$ là hằng số phụ thuộc môi trường, hoàn toàn KHÁC tốc độ dao động cực đại $v_{\\max} = \\omega A$ của phần tử.',
      'D ĐÚNG: Sóng cơ không kéo phần tử vật chất trôi theo phương truyền sóng.'
    ],
    trap: 'Ý B hay làm học sinh hoang mang vì suy luận tỉ lệ nghịch trên màn dao động kí, nhưng thực tế ý C mới sai bản chất trầm trọng!'
  },

  // ================= CHUYÊN ĐỀ 3: GIAO THOA SÓNG CƠ (8 CÂU) =================
  {
    id: 'Q17',
    topic: 'interf_mech',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 80,
    question: 'Trong thí nghiệm giao thoa mặt nước, hai nguồn kết hợp cùng pha $A, B$ cách nhau $12\\text{ cm}$. Điểm $M$ cách $A, B$ lần lượt $35\\text{ cm}$ và $26\\text{ cm}$ dao động với biên độ cực đại. Biết giữa $M$ và đường trung trực của $AB$ có **$2$ dãy cực đại khác**. Trên đoạn thẳng $MA$ (không tính nguồn $A$) có bao nhiêu điểm dao động với biên độ **cực tiểu**?',
    answer: 7,
    unit: 'điểm',
    hint: 'Bước 1: Xác định bậc $k$ của $M \\Rightarrow \\lambda$. Bước 2: Kẹp hiệu đường đi $PA - PB$ từ nguồn $A$ ($-AB$) đến $M$ ($MA - MB$) cho điều kiện cực tiểu $(k+0{,}5)\\lambda$.',
    steps: [
      'Giữa $M$ và đường trung trực có $2$ cực đại khác (bậc 1 và bậc 2) $\\Rightarrow M$ thuộc cực đại bậc $3$.',
      'Tìm bước sóng: $MA - MB = 3\\lambda \\Leftrightarrow 35 - 26 = 3\\lambda \\Rightarrow \\lambda = 3\\text{ cm}$.',
      'Xét điểm $P$ chạy từ $A$ (không tính $A$) đến $M$: hiệu $PA - PB$ tăng liên tục từ $-AB = -12\\text{ cm}$ đến $MA - MB = 9\\text{ cm}$.',
      'Điều kiện cực tiểu: $-12 < (k + 0{,}5)\\cdot 3 \\le 9 \\Leftrightarrow -4 < k + 0{,}5 \\le 3 \\Leftrightarrow -4{,}5 < k \\le 2{,}5$.',
      'Chọn $k \\in \\mathbb{Z}$: $k \\in \\{-4; -3; -2; -1; 0; 1; 2\\} \\Rightarrow$ có tất cả $7$ điểm cực tiểu.'
    ],
    trap: 'Hay sai ở 2 chỗ: tưởng giữa $M$ và trung trực có 2 cực đại thì $M$ là bậc 2 (sai, phải là bậc 3!) hoặc quên dấu âm $-AB$ tại đầu $A$!'
  },
  {
    id: 'Q18',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Hai nguồn sóng kết hợp cùng pha $A$ và $B$ dao động với tần số $f = 20\\text{ Hz}$. Điểm $C$ trên mặt nước cách $A, B$ lần lượt là $38\\text{ cm}$ và $50\\text{ cm}$ là một điểm đứng yên. Giữa $C$ và đường trung trực của $AB$ có đúng **$2$ vân cực đại**. Tốc độ truyền sóng trên mặt nước là:',
    options: ['$80\\text{ cm/s}$', '$96\\text{ cm/s}$', '$120\\text{ cm/s}$', '$160\\text{ cm/s}$'],
    correct: 1,
    hint: 'Vẽ thứ tự từ trung trực ($0$): CĐ0 $\\to$ CT1 ($0{,}5\\lambda$) $\\to$ CĐ1 ($1\\lambda$) $\\to$ CT2 ($1{,}5\\lambda$) $\\to$ CĐ2 ($2\\lambda$) $\\to$ CT3 ($2{,}5\\lambda$).',
    steps: [
      'Giữa $C$ và đường trung trực (CĐ0) có đúng $2$ vân cực đại (CĐ1 và CĐ2), mà $C$ là cực tiểu $\\Rightarrow C$ là cực tiểu thứ 3.',
      'Hiệu đường đi tại cực tiểu thứ 3: $CB - CA = 2{,}5\\lambda$.',
      'Thay số: $50 - 38 = 2{,}5\\lambda \\Rightarrow \\lambda = \\frac{12}{2{,}5} = 4{,}8\\text{ cm}$.',
      'Tốc độ truyền sóng: $v = \\lambda f = 4{,}8 \\cdot 20 = 96\\text{ cm/s}$.'
    ],
    trap: 'Lỗi cực phổ biến: lấy $k = 2$ rồi thay nhầm vào $(k - 0{,}5)\\lambda = 1{,}5\\lambda$ (ra $160\\text{ cm/s}$) — luôn vẽ sơ đồ xen kẽ CĐ/CT để không bao giờ nhầm!'
  },
  {
    id: 'Q19',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 65,
    question: 'Trong giao thoa sóng nước với hai nguồn cùng pha $A, B$ cách nhau $16\\text{ cm}$, tốc độ truyền sóng $v = 60\\text{ cm/s}$. Ban đầu tần số hai nguồn là $f_1 = 15\\text{ Hz}$, sau đó tăng lên $f_2 = 25\\text{ Hz}$. Số điểm dao động với biên độ cực đại nằm **trong khoảng giữa** $A$ và $B$ đã tăng thêm bao nhiêu điểm?',
    options: ['$4$ điểm', '$6$ điểm', '$8$ điểm', '$10$ điểm'],
    correct: 1,
    hint: 'Dùng bất đẳng thức chặt $-AB < k\\lambda < AB$ (vì nằm trong khoảng giữa $A, B$, không tính hai đầu nguồn!).',
    steps: [
      'Với $f_1 = 15\\text{ Hz}$: $\\lambda_1 = \\frac{60}{15} = 4\\text{ cm}$. Điều kiện: $-16 < 4k < 16 \\Leftrightarrow -4 < k < 4$.',
      'Vì dấu bất đẳng thức chặt nên $k \\in \\{-3; \\dots; 3\\} \\Rightarrow N_1 = 7$ điểm cực đại.',
      'Với $f_2 = 25\\text{ Hz}$: $\\lambda_2 = \\frac{60}{25} = 2{,}4\\text{ cm}$. Điều kiện: $-16 < 2{,}4k < 16 \\Leftrightarrow -6{,}67 < k < 6{,}67$.',
      'Suy ra $k \\in \\{-6; \\dots; 6\\} \\Rightarrow N_2 = 13$ điểm cực đại. Vậy số cực đại tăng thêm $13 - 7 = 6$ điểm.'
    ],
    trap: 'Nếu dùng công thức nhớ vẹt $2[AB/\\lambda] + 1$ mà quên kiểm tra $16/4 = 4$ nguyên (trùng vào 2 nguồn) sẽ tính nhầm $N_1 = 9$ và khoanh sai $4$ điểm!'
  },
  {
    id: 'Q20',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Hai nguồn kết hợp cùng pha $S_1, S_2$ tạo giao thoa trên mặt nước với chu kì $T = 0{,}05\\text{ s}$. Trên đoạn nối hai nguồn, khoảng cách giữa **cực đại bậc 2** và **cực tiểu thứ 4** nằm ở **hai phía khác nhau** so với đường trung trực là $16{,}5\\text{ cm}$. Tốc độ truyền sóng trên mặt nước là:',
    options: ['$1{,}0\\text{ m/s}$', '$1{,}2\\text{ m/s}$', '$1{,}5\\text{ m/s}$', '$2{,}4\\text{ m/s}$'],
    correct: 1,
    hint: 'Trên đoạn nối hai nguồn, khoảng cách hai cực đại liên tiếp là $\\frac{\\lambda}{2}$! Cực đại bậc $k$ cách trung điểm $k\\frac{\\lambda}{2}$, cực tiểu thứ $n$ cách trung điểm $(n - 0{,}5)\\frac{\\lambda}{2}$.',
    steps: [
      'Trên đoạn $S_1S_2$, cực đại bậc 2 cách trung điểm $O$ một đoạn $x_1 = 2\\cdot \\frac{\\lambda}{2} = \\lambda$.',
      'Cực tiểu thứ 4 (tính từ trung trực: $0{,}25\\lambda;\\ 0{,}75\\lambda;\\ 1{,}25\\lambda;\\ 1{,}75\\lambda$) cách $O$ một đoạn $x_2 = 3{,}5\\cdot \\frac{\\lambda}{2} = 1{,}75\\lambda$.',
      'Vì nằm khác phía so với trung trực: $d = x_1 + x_2 = 2{,}75\\lambda = 16{,}5\\text{ cm} \\Rightarrow \\lambda = 6\\text{ cm}$.',
      'Tốc độ truyền sóng: $v = \\frac{\\lambda}{T} = \\frac{6}{0{,}05} = 120\\text{ cm/s} = 1{,}2\\text{ m/s}$.'
    ],
    trap: 'Cực dễ nhân nhầm với $\\lambda$ thay vì $\\frac{\\lambda}{2}$ (tưởng giống giao thoa Young $x = ki$), dẫn đến kết quả sai giảm một nửa!'
  },
  {
    id: 'Q21',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Hai nguồn kết hợp cùng pha $A, B$ phát sóng trên mặt nước với tốc độ $v = 40\\text{ cm/s}$. Điểm $M$ cách $A$ và $B$ lần lượt là $12\\text{ cm}$ và $20\\text{ cm}$ dao động với biên độ **cực tiểu**. Biết tần số $f$ của hai nguồn thỏa mãn $18\\text{ Hz} < f < 24\\text{ Hz}$. Giá trị của $f$ là:',
    options: ['$20{,}0\\text{ Hz}$', '$21{,}5\\text{ Hz}$', '$22{,}5\\text{ Hz}$', '$23{,}0\\text{ Hz}$'],
    correct: 2,
    hint: 'Từ $d_2 - d_1 = (k + 0{,}5)\\frac{v}{f}$, rút $f$ theo $k$ rồi chặn trong $(18; 24)$ để tìm $k$ nguyên.',
    steps: [
      'Điều kiện cực tiểu tại $M$: $d_2 - d_1 = (k + 0{,}5)\\lambda = (k + 0{,}5)\\frac{v}{f}$.',
      'Rút $f$: $f = \\frac{(k + 0{,}5)v}{d_2 - d_1} = \\frac{(k + 0{,}5)\\cdot 40}{20 - 12} = 5(k + 0{,}5)$.',
      'Chặn khoảng: $18 < 5(k + 0{,}5) < 24 \\Leftrightarrow 3{,}6 < k + 0{,}5 < 4{,}8 \\Leftrightarrow 3{,}1 < k < 4{,}3$.',
      'Chọn $k = 4 \\Rightarrow f = 5 \\cdot (4 + 0{,}5) = 22{,}5\\text{ Hz}$.'
    ],
    trap: 'Nếu thay nhầm điều kiện cực đại $f = 5k$ sẽ chọn ra ngay bẫy $20{,}0\\text{ Hz}$!'
  },
  {
    id: 'Q22',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 75,
    question: 'Hai nguồn sóng kết hợp cùng pha $A, B$ trên mặt nước cách nhau $10\\text{ cm}$, bước sóng $\\lambda = 2\\text{ cm}$. Xét điểm $M$ nằm trên đường thẳng đi qua $A$ và vuông góc với $AB$. Để $M$ dao động với biên độ cực đại và **xa $A$ nhất**, khoảng cách $MA$ bằng:',
    options: ['$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$', '$26\\text{ cm}$'],
    correct: 2,
    hint: 'Khi $MA$ càng lớn thì hiệu $MB - MA$ càng nhỏ (tiến về 0). Vậy cực đại xa $A$ nhất ứng với $k = 1$, rồi dùng định lí Pitago $MB^2 = MA^2 + AB^2$!',
    steps: [
      'Vì $M$ nằm trên đường vuông góc với $AB$ tại $A$, ta có $MB = \\sqrt{MA^2 + AB^2} > MA$.',
      'Ta có $MB - MA = \\frac{AB^2}{MB + MA}$. Để $MA$ LỚN NHẤT thì $MB - MA$ phải NHỎ NHẤT (nhưng dương) $\\Rightarrow M$ thuộc cực đại bậc $k = 1$.',
      'Do đó: $MB - MA = \\lambda = 2\\text{ cm} \\Rightarrow MB = MA + 2$.',
      'Áp dụng định lí Pitago: $(MA + 2)^2 = MA^2 + 10^2 \\Leftrightarrow 4MA + 4 = 100 \\Rightarrow MA = 24\\text{ cm}$.'
    ],
    trap: 'Nhiều bạn chọn $k$ lớn nhất thay vì $k = 1$ (nhầm xa nhất với gần nhất!), hoặc tính ra $MB = 26\\text{ cm}$ rồi khoanh nhầm!'
  },
  {
    id: 'Q23',
    topic: 'interf_mech',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Trong thí nghiệm giao thoa mặt nước với hai nguồn kết hợp $S_1, S_2$ dao động cùng pha, cùng biên độ (bỏ qua sự suy giảm biên độ). Xét tính **ĐÚNG / SAI** của 4 nhận định sau:',
    statements: [
      { text: 'a) Hai điểm bất kì nằm trên cùng một vân cực đại giao thoa luôn dao động cùng pha với nhau.', correct: false },
      { text: 'b) Tại mọi điểm đứng yên trong vùng giao thoa, hai sóng thành phần truyền tới dao động ngược pha nhau.', correct: true },
      { text: 'c) Trên đoạn nối hai nguồn, khoảng cách giữa một cực đại và một cực tiểu liên tiếp bằng $\\frac{\\lambda}{4}$.', correct: true },
      { text: 'd) Chỉ cần hai nguồn dao động cùng tần số và cùng biên độ thì chắc chắn xảy ra giao thoa ổn định.', correct: false }
    ],
    hint: 'Chú ý công thức pha của sóng tổng hợp phụ thuộc vào TỔNG $(d_1 + d_2)$, còn biên độ phụ thuộc HIỆU $(d_2 - d_1)$!',
    steps: [
      'a) SAI: Trên cùng một vân cực đại, hiệu $d_2 - d_1$ không đổi nhưng tổng $d_1 + d_2$ thay đổi nên pha dao động thay đổi; hai điểm trên cùng vân cực đại vẫn có thể dao động khác pha (thậm chí ngược pha).',
      'b) ĐÚNG: Hai sóng cùng biên độ gặp nhau ngược pha sẽ triệt tiêu nhau tạo điểm đứng yên.',
      'c) ĐÚNG: Khoảng cách giữa hai cực đại liên tiếp là $\\lambda/2$, cực tiểu nằm chính giữa nên cách cực đại $\\lambda/4$.',
      'd) SAI: Thiếu điều kiện cốt lõi của hai nguồn kết hợp là "cùng phương dao động và độ lệch pha không đổi theo thời gian" (không cần cùng biên độ!).'
    ],
    trap: 'Ý a) là câu bẫy huyền thoại: "cùng vân cực đại" $\\neq$ "cùng pha"! Rất nhiều bạn dính bẫy này!'
  },
  {
    id: 'Q24',
    topic: 'interf_mech',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Trong giao thoa sóng mặt nước với hai nguồn kết hợp $S_1, S_2$ cùng pha, cùng biên độ $a$, phát biểu nào sau đây **KHÔNG ĐÚNG**?',
    options: [
      'Các điểm cực đại giao thoa nằm trên đường trung trực của $S_1S_2$ và các nhánh hypebol có hai tiêu điểm là $S_1, S_2$.',
      'Biên độ dao động tại các điểm cực đại giao thoa bằng $2a$.',
      'Mọi điểm nằm trên đường trung trực của $S_1S_2$ đều dao động cùng pha với nhau và cùng pha với hai nguồn.',
      'Nếu đảo pha một trong hai nguồn đi $\\pi$ (hai nguồn ngược pha) thì đường trung trực của $S_1S_2$ trở thành vân cực tiểu.'
    ],
    correct: 2,
    hint: 'Xét pha dao động của một điểm trên trung trực cách hai nguồn cùng một đoạn $d$: $\\varphi_M = \\varphi_0 - \\frac{2\\pi d}{\\lambda}$.',
    steps: [
      'A ĐÚNG: Quỹ tích các điểm có $|d_2 - d_1| = k\\lambda$ là các đường hypebol (và đường trung trực khi $k = 0$).',
      'B ĐÚNG: Tại cực đại, hai sóng cùng pha nên $A_{\\max} = a + a = 2a$.',
      'C SAI: Điểm trên trung trực cách nguồn đoạn $d$ có pha trễ hơn nguồn lượng $\\frac{2\\pi d}{\\lambda}$. Khi $d$ thay đổi thì pha thay đổi — không hề cùng pha với nhau!',
      'D ĐÚNG: Khi hai nguồn ngược pha, tại mọi điểm trên trung trực ($d_1 = d_2$) hai sóng tới ngược pha nhau nên triệt tiêu.'
    ],
    trap: 'Đừng đánh đồng "cùng độ lệch pha bằng 0 giữa hai sóng thành phần" với "các điểm dao động cùng pha với nhau"!'
  },

  // ================= CHUYÊN ĐỀ 4: SÓNG DỪNG & NHẠC CỤ (8 CÂU) =================
  {
    id: 'Q25',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Khi khảo sát sóng dừng trên một sợi dây có **một đầu cố định, một đầu tự do**, người ta thay đổi tần số nguồn kích thích. Hai giá trị tần số liên tiếp (gần nhau nhất) tạo được sóng dừng trên dây là $150\\text{ Hz}$ và $210\\text{ Hz}$. Tần số **nhỏ nhất** có thể tạo sóng dừng trên sợi dây này là:',
    options: ['$15\\text{ Hz}$', '$30\\text{ Hz}$', '$60\\text{ Hz}$', '$75\\text{ Hz}$'],
    correct: 1,
    hint: 'Đọc thật kỹ điều kiện hai đầu dây! Với 1 đầu tự do: $f_k = (2k+1)f_{\\min}$, nên hiệu hai tần số liên tiếp bằng $2f_{\\min}$ chứ KHÔNG phải $f_{\\min}$!',
    steps: [
      'Dây 1 đầu cố định, 1 đầu tự do thỏa mãn: $L = (2k+1)\\frac{\\lambda}{4} = (2k+1)\\frac{v}{4f} \\Rightarrow f_k = (2k+1)\\frac{v}{4L}$.',
      'Đặt tần số nhỏ nhất (ứng với $k = 0$) là $f_{\\min} = \\frac{v}{4L}$, ta có $f_k = (2k+1)f_{\\min}$ (chỉ nhận các bội LẺ!).',
      'Hiệu hai tần số liên tiếp: $f_{k+1} - f_k = (2k+3)f_{\\min} - (2k+1)f_{\\min} = 2f_{\\min}$.',
      'Thay số: $2f_{\\min} = 210 - 150 = 60\\text{ Hz} \\Rightarrow f_{\\min} = 30\\text{ Hz}$ (kiểm tra: $150 = 5\\cdot 30$, $210 = 7\\cdot 30$).'
    ],
    trap: 'Cú lừa siêu kinh điển: Học sinh thuộc công thức hai đầu cố định $f_{\\min} = f_2 - f_1$ liền khoanh ngay $60\\text{ Hz}$ mà không thấy $150/60 = 2{,}5$!'
  },
  {
    id: 'Q26',
    topic: 'standing',
    category: 'formula',
    type: 'input',
    difficulty: 'Siêu khó',
    time: 65,
    question: 'Một sợi dây đàn hồi dài $1{,}35\\text{ m}$ có **một đầu cố định, một đầu tự do**. Khi sóng dừng ổn định trên dây với tần số nguồn $f = 100\\text{ Hz}$, người ta đếm được tất cả **$5$ nút sóng** (kể cả nút ở đầu cố định). Tốc độ truyền sóng trên dây bằng bao nhiêu $\\text{m/s}$?',
    answer: 60,
    unit: 'm/s',
    hint: 'Với 1 đầu cố định, 1 đầu tự do: số nút = $k + 1$ trong công thức $L = (2k+1)\\frac{\\lambda}{4}$. Xác định đúng $k$, rút $\\lambda$ rồi tính $v = \\lambda f$.',
    steps: [
      'Trên dây 1 đầu cố định, 1 đầu tự do, hình ảnh gồm $k$ bó nguyên và $1$ nửa bó ở đầu tự do $\\Rightarrow$ số nút là $k + 1$.',
      'Có $5$ nút sóng $\\Rightarrow k = 5 - 1 = 4$.',
      'Chiều dài dây: $L = (2k + 1)\\frac{\\lambda}{4} = 9\\frac{\\lambda}{4} \\Rightarrow \\lambda = \\frac{4L}{9} = \\frac{4 \\cdot 1{,}35}{9} = 0{,}6\\text{ m}$.',
      'Tốc độ truyền sóng trên dây: $v = \\lambda f = 0{,}6 \\cdot 100 = 60\\text{ m/s}$.'
    ],
    trap: 'Bẫy chí mạng: Thay thẳng $k = 5$ vào $2k+1 = 11$ (sai vì có 5 nút tức chỉ có 4 bó nguyên + nửa bó = 9 phần tư bước sóng!).'
  },
  {
    id: 'Q27',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 65,
    question: 'Một sợi dây dài $L = 1{,}2\\text{ m}$ căng giữa hai đầu cố định. Khi tần số kích thích là $f_1 = 60\\text{ Hz}$, trên dây có sóng dừng với $k$ bụng sóng. Khi tăng tần số thêm $45\\text{ Hz}$, trên dây có sóng dừng với $k + 3$ bụng sóng. Tốc độ truyền sóng trên dây là:',
    options: ['$24\\text{ m/s}$', '$36\\text{ m/s}$', '$48\\text{ m/s}$', '$72\\text{ m/s}$'],
    correct: 1,
    hint: 'Viết $f = k\\frac{v}{2L}$. Khi số bụng tăng thêm $\\Delta k = 3$ thì tần số tăng thêm $\\Delta f = \\Delta k \\cdot \\frac{v}{2L}$!',
    steps: [
      'Với hai đầu cố định: $L = k\\frac{v}{2f} \\Rightarrow f = k\\frac{v}{2L}$.',
      'Suy ra độ tăng tần số tỉ lệ với độ tăng số bụng: $\\Delta f = (k_2 - k_1)\\frac{v}{2L}$.',
      'Thay số: $45 = 3\\cdot \\frac{v}{2 \\cdot 1{,}2} \\Rightarrow 15 = \\frac{v}{2{,}4} \\Rightarrow v = 36\\text{ m/s}$.',
      '(Kiểm tra ngược: $f_1 = 60\\text{ Hz} \\to k = 4$ bụng; $f_2 = 105\\text{ Hz} \\to k = 7$ bụng. Khớp hoàn toàn!).'
    ],
    trap: 'Chú ý đọc kĩ "tăng thêm $45\\text{ Hz}$" (tức $f_2 = 105\\text{ Hz}$, $\\Delta f = 45\\text{ Hz}$), đừng nhầm $f_2 = 45\\text{ Hz}$!'
  },
  {
    id: 'Q28',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Trong thí nghiệm cộng hưởng âm bằng ống trụ dựng đứng chứa nước (miệng ống hở là bụng sóng, mặt nước là nút sóng), đặt âm thoa $f = 500\\text{ Hz}$ gần miệng ống. Hai chiều dài cột không khí liên tiếp cho âm nghe to nhất là $L_1 = 51\\text{ cm}$ và $L_2 = 85\\text{ cm}$. Chiều dài cột không khí **ngắn nhất** để nghe được âm to nhất là:',
    options: ['$8{,}5\\text{ cm}$', '$17{,}0\\text{ cm}$', '$25{,}5\\text{ cm}$', '$34{,}0\\text{ cm}$'],
    correct: 1,
    hint: 'Hai vị trí liên tiếp chênh nhau $\\frac{\\lambda}{2}$. Còn cột khí 1 đầu kín, 1 đầu hở có chiều dài cộng hưởng ngắn nhất là $\\frac{\\lambda}{4}$!',
    steps: [
      'Hai vị trí cộng hưởng liên tiếp chênh nhau đúng nửa bước sóng: $\\frac{\\lambda}{2} = L_2 - L_1 = 85 - 51 = 34\\text{ cm}$.',
      'Suy ra bước sóng âm: $\\lambda = 68\\text{ cm}$.',
      'Điều kiện cộng hưởng trong ống 1 đầu kín, 1 đầu hở: $L = (2k+1)\\frac{\\lambda}{4}$.',
      'Chiều dài ngắn nhất ứng với $k = 0$: $L_{\\min} = \\frac{\\lambda}{4} = \\frac{68}{4} = 17{,}0\\text{ cm}$ (khi đó $L_1 = 3L_{\\min}$, $L_2 = 5L_{\\min}$).'
    ],
    trap: 'Rất hay nhầm $L_{\\min} = L_2 - L_1 = 34\\text{ cm}$ (vì quên ống cộng hưởng là 1 đầu kín - 1 đầu hở nên $L_{\\min} = \\lambda/4$, bằng MỘT NỬA độ chênh lệch!).'
  },
  {
    id: 'Q29',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    svg: 'standing_4',
    question: 'Trên một sợi dây đàn hồi có sóng dừng ổn định. Khoảng cách giữa hai nút sóng (giữa chúng có $4$ bụng sóng như hình vẽ) là $48\\text{ cm}$. Biết khoảng thời gian giữa **hai lần liên tiếp sợi dây duỗi thẳng** là $0{,}02\\text{ s}$. Tốc độ truyền sóng trên dây bằng:',
    options: ['$3{,}0\\text{ m/s}$', '$6{,}0\\text{ m/s}$', '$12{,}0\\text{ m/s}$', '$24{,}0\\text{ m/s}$'],
    correct: 1,
    hint: 'Đếm số nửa bước sóng trong $48\\text{ cm}$, và nhớ trong MỘT chu kì sợi dây duỗi thẳng HAI lần (nên 2 lần liên tiếp cách nhau $\\frac{T}{2}$)!',
    steps: [
      'Giữa 2 nút có $4$ bụng sóng $\\Rightarrow d = 4\\cdot \\frac{\\lambda}{2} = 2\\lambda = 48\\text{ cm} \\Rightarrow \\lambda = 24\\text{ cm} = 0{,}24\\text{ m}$.',
      'Sợi dây duỗi thẳng khi mọi điểm đồng thời đi qua vị trí cân bằng — xảy ra đều đặn sau mỗi nửa chu kì.',
      'Do đó $\\frac{T}{2} = 0{,}02\\text{ s} \\Rightarrow T = 0{,}04\\text{ s}$.',
      'Tốc độ truyền sóng trên dây: $v = \\frac{\\lambda}{T} = \\frac{0{,}24}{0{,}04} = 6{,}0\\text{ m/s}$.'
    ],
    trap: 'Bẫy huyền thoại: Cho rằng thời gian giữa 2 lần dây duỗi thẳng bằng $T = 0{,}02\\text{ s}$ sẽ ra ngay đáp án nhiễu $12{,}0\\text{ m/s}$!'
  },
  {
    id: 'Q30',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Sóng dừng trên một sợi dây có bước sóng $\\lambda = 24\\text{ cm}$, biên độ dao động tại bụng sóng là $A_b = 6\\text{ cm}$. Một điểm $M$ trên dây cách nút sóng gần nó nhất một đoạn $2\\text{ cm}$. Biên độ dao động của phần tử dây tại $M$ bằng:',
    options: ['$3\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$3\\sqrt{3}\\text{ cm}$', '$2\\text{ cm}$'],
    correct: 0,
    hint: 'Điểm cách nút một đoạn $d$ có biên độ $A_M = A_b \\left|\\sin\\left(\\frac{2\\pi d}{\\lambda}\\right)\\right|$.',
    steps: [
      'Biên độ dao động của điểm $M$ cách nút sóng khoảng $d$ trong sóng dừng: $A_M = A_b \\left|\\sin\\left(\\frac{2\\pi d}{\\lambda}\\right)\\right|$.',
      'Thay $d = 2\\text{ cm},\\ \\lambda = 24\\text{ cm}$: $\\frac{2\\pi d}{\\lambda} = \\frac{4\\pi}{24} = \\frac{\\pi}{6}$.',
      'Suy ra $A_M = 6 \\cdot \\sin\\left(\\frac{\\pi}{6}\\right) = 6 \\cdot \\frac{1}{2} = 3\\text{ cm}$.'
    ],
    trap: 'Nhầm công thức cách nút ($\\sin$) với cách bụng ($\\cos$) sẽ chọn nhầm $3\\sqrt{3}\\text{ cm}$! Nhớ: tại nút $d=0 \\Rightarrow A=0 \\Rightarrow$ phải là hàm $\\sin$!'
  },
  {
    id: 'Q31',
    topic: 'standing',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Xét sự phản xạ sóng và hiện tượng sóng dừng trên các nhạc cụ (đàn guitar, ống sáo). Đánh giá tính **ĐÚNG / SAI** của 4 phát biểu sau:',
    statements: [
      { text: 'a) Khi phản xạ tại đầu cố định, sóng phản xạ luôn ngược pha với sóng tới tại điểm phản xạ nên đầu đó là nút sóng.', correct: true },
      { text: 'b) Trong ống sáo, sóng dừng được tạo thành do giao thoa của sóng ngang truyền dọc theo thành ống sáo.', correct: false },
      { text: 'c) Khi chỉ tăng lực căng của dây đàn guitar (giữ nguyên chiều dài), tần số âm cơ bản do dây phát ra sẽ tăng lên.', correct: true },
      { text: 'd) Các điểm nằm trên hai bó sóng liền kề nhau (ở hai phía của một nút sóng) luôn dao động cùng pha với nhau.', correct: false }
    ],
    hint: 'Nhớ bản chất sóng âm trong không khí (sóng dọc), ảnh hưởng của lực căng dây tới tốc độ sóng, và pha giữa các bó sóng liền kề.',
    steps: [
      'a) ĐÚNG: Đầu cố định gây phản xạ ngược pha $\\Rightarrow$ tổng hợp bằng 0 tạo nút sóng.',
      'b) SAI: Sóng dừng trong sáo hình thành trong CỘT KHÔNG KHÍ bên trong ống sáo, và sóng âm trong không khí là SÓNG DỌC.',
      'c) ĐÚNG: Tăng lực căng dây $\\Rightarrow$ tốc độ truyền sóng $v$ trên dây tăng $\\Rightarrow f_1 = \\frac{v}{2L}$ tăng lên (âm cao hơn).',
      'd) SAI: Mọi điểm trong CÙNG một bó dao động cùng pha; hai điểm thuộc hai bó LIỀN KỀ luôn dao động NGƯỢC PHA nhau.'
    ],
    trap: 'Ý b) hay đánh lừa người đọc lướt: ống sáo dao động bằng cột khí (sóng dọc), KHÔNG phải sóng ngang trên thành ống!'
  },
  {
    id: 'Q32',
    topic: 'standing',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Phát biểu nào sau đây là **ĐÚNG** về bản chất của sóng dừng trên một sợi dây đàn hồi?',
    options: [
      'Sóng dừng truyền năng lượng đi nhanh gấp đôi sóng chạy dọc theo sợi dây.',
      'Hai điểm bất kì (không phải nút) trên cùng một bó sóng luôn dao động cùng pha, còn ở hai bó sóng liền kề luôn dao động ngược pha.',
      'Khi sóng gặp đầu tự do, sóng phản xạ ngược pha với sóng tới tại điểm phản xạ.',
      'Độ lệch pha giữa hai điểm bất kì trên dây có sóng dừng luôn tính bằng $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$.'
    ],
    correct: 1,
    hint: 'Phân biệt rạch ròi tính chất của SÓNG CHẠY (lệch pha liên tục, truyền năng lượng) và SÓNG DỪNG (chỉ cùng pha hoặc ngược pha, không truyền năng lượng qua nút).',
    steps: [
      'A SAI: Trong sóng dừng, năng lượng không truyền qua các nút sóng mà chỉ chuyển hóa qua lại giữa động năng và thế năng trong từng bó.',
      'B ĐÚNG: Đây là đặc trưng pha nổi bật nhất của sóng dừng.',
      'C SAI: Phản xạ tại đầu tự do thì sóng phản xạ CÙNG PHA với sóng tới tại điểm phản xạ (tạo bụng sóng).',
      'D SAI: $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$ là của sóng chạy; trong sóng dừng hai điểm bất kì (trừ nút) chỉ lệch pha $0$ hoặc $\\pi$.'
    ],
    trap: 'Rất nhiều bạn bê nguyên công thức $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$ của sóng chạy áp sang sóng dừng và chọn sai ý D!'
  },

  // ================= CHUYÊN ĐỀ 5: SÓNG ĐIỆN TỪ & GIAO THOA YOUNG (8 CÂU) =================
  {
    id: 'Q33',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 70,
    question: 'Trong thí nghiệm Young với ánh sáng đơn sắc ($a$ không đổi). Khi khoảng cách hai khe tới màn là $D$ thì khoảng vân là $i_0 = 1{,}2\\text{ mm}$. Khi khoảng cách đó lần lượt là $(D - \\Delta D)$ và $(D + \\Delta D)$ thì khoảng vân tương ứng là $i$ và $3i$. Khi khoảng cách từ hai khe tới màn là $(D + 4\\Delta D)$ thì khoảng vân bằng:',
    options: ['$2{,}4\\text{ mm}$', '$3{,}0\\text{ mm}$', '$3{,}6\\text{ mm}$', '$4{,}8\\text{ mm}$'],
    correct: 2,
    hint: 'Vì $i = \\frac{\\lambda D}{a} \\propto D$, hãy lập tỉ số $\\frac{D + \\Delta D}{D - \\Delta D} = \\frac{3i}{i}$ để rút $\\Delta D$ theo $D$!',
    steps: [
      'Khoảng vân tỉ lệ thuận với khoảng cách $D$: $i = \\frac{\\lambda D}{a}$.',
      'Lập tỉ số hai trạng thái dịch màn: $\\frac{i_2}{i_1} = \\frac{D + \\Delta D}{D - \\Delta D} = \\frac{3i}{i} = 3$.',
      'Giải phương trình: $D + \\Delta D = 3D - 3\\Delta D \\Leftrightarrow 4\\Delta D = 2D \\Rightarrow \\Delta D = \\frac{D}{2}$.',
      'Khi $D_3 = D + 4\\Delta D = D + 4\\cdot \\frac{D}{2} = 3D \\Rightarrow i_3 = 3i_0 = 3 \\cdot 1{,}2 = 3{,}6\\text{ mm}$.'
    ],
    trap: 'Cẩn thận khi giải phương trình $D + \\Delta D = 3(D - \\Delta D)$ — đừng quên nhân $3$ vào $-\\Delta D$!'
  },
  {
    id: 'Q34',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 75,
    question: 'Trong thí nghiệm Young ($D, \\lambda$ không đổi). Ban đầu khoảng cách hai khe là $a$, tại điểm $P$ trên màn là **vân sáng bậc $5$**. Khi giảm hoặc tăng khoảng cách hai khe một lượng $\\Delta a$, tại $P$ lần lượt trở thành vân sáng bậc $k$ và bậc $3k$. Nếu **tăng** khoảng cách hai khe thêm một lượng $3\\Delta a$ so với ban đầu thì tại $P$ là:',
    options: [
      'Vân sáng bậc 12',
      'Vân tối thứ 12',
      'Vân tối thứ 13',
      'Vân sáng bậc 15'
    ],
    correct: 2,
    hint: 'Tại điểm cố định $P$: $x_P = k\\frac{\\lambda D}{a} \\Rightarrow k \\propto a$! Tìm $\\Delta a$ theo $a$, suy ra $k\'$, rồi cẩn thận đổi số bán nguyên sang thứ tự vân tối!',
    steps: [
      'Tại $P$ cố định: $x_P = k\\frac{\\lambda D}{a} \\Rightarrow k = \\frac{x_P}{\\lambda D}\\cdot a$ (bậc vân tỉ lệ thuận với $a$!).',
      'Khi $a$ giảm còn $a - \\Delta a$ thì bậc giảm ($k$); khi $a$ tăng thành $a + \\Delta a$ thì bậc tăng ($3k$).',
      'Lập tỉ số: $\\frac{a + \\Delta a}{a - \\Delta a} = \\frac{3k}{k} = 3 \\Rightarrow \\Delta a = 0{,}5a$.',
      'Tăng $a$ thêm $3\\Delta a$: $a\' = a + 3(0{,}5a) = 2{,}5a \\Rightarrow k\' = 2{,}5 \\cdot k_0 = 2{,}5 \\cdot 5 = 12{,}5$.',
      'Vì $k\' = 12{,}5 = 12 + 0{,}5$ (chú ý $0{,}5$ là tối thứ 1; $1{,}5$ là tối thứ 2; $\\dots$) nên tại $P$ là **vân tối thứ 13**!'
    ],
    trap: 'Siêu bẫy 2 tầng: (1) Nhầm $k$ tỉ lệ nghịch với $a$; (2) Tính ra $12{,}5$ rồi khoanh nhầm "Vân tối thứ 12" thay vì "Vân tối thứ 13"!'
  },
  {
    id: 'Q35',
    topic: 'young',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 85,
    question: 'Trong thí nghiệm Young ($a = 0{,}2\\text{ mm},\\ D = 1\\text{ m}$), chiếu đồng thời hai bức xạ đơn sắc $\\lambda_1 = 0{,}48\\text{ }\\mu\\text{m}$ và $\\lambda_2$. Trên đoạn $AB$ dài $L = 3{,}84\\text{ cm}$ đối xứng qua vân trung tâm, người ta đếm được tổng cộng **$25$ vân sáng**, trong đó có **$5$ vân sáng trùng nhau** của hai hệ vân và $2$ trong $5$ vân trùng này nằm ở hai đầu $A, B$. Bước sóng $\\lambda_2$ bằng bao nhiêu $\\mu\\text{m}$?',
    answer: 0.64,
    unit: 'µm',
    hint: 'Từ 2 đầu $A, B$ là vân trùng $\\Rightarrow$ cả 2 hệ vân đều cho vân sáng tại $A, B$! Tính $N_1 = \\frac{L}{i_1} + 1$, dùng $N = N_1 + N_2 - N_{\\text{trùng}}$ rút $N_2 \\Rightarrow i_2 \\Rightarrow \\lambda_2$.',
    steps: [
      'Khoảng vân của $\\lambda_1$: $i_1 = \\frac{\\lambda_1 D}{a} = \\frac{0{,}48 \\cdot 1}{0{,}2} = 2{,}4\\text{ mm}$.',
      'Vì hai đầu $A, B$ đều là vân trùng nên số vân sáng của $\\lambda_1$ trên $AB$ là: $N_1 = \\frac{L}{i_1} + 1 = \\frac{38{,}4}{2{,}4} + 1 = 17$ vân.',
      'Tổng số vân sáng quan sát được: $N = N_1 + N_2 - N_{\\text{trùng}} \\Rightarrow N_2 = 25 - 17 + 5 = 13$ vân sáng của $\\lambda_2$.',
      'Vì $A, B$ cũng là vân sáng của $\\lambda_2$ nên khoảng vân $i_2 = \\frac{L}{N_2 - 1} = \\frac{38{,}4}{12} = 3{,}2\\text{ mm}$.',
      'Bước sóng $\\lambda_2 = \\frac{a\\cdot i_2}{D} = \\frac{0{,}2 \\cdot 3{,}2}{1} = 0{,}64\\text{ }\\mu\\text{m}$.'
    ],
    trap: 'Bẫy cực nặng: (1) Quên cộng $+1$ khi đếm vân tính cả 2 đầu mút; (2) Dùng $N = N_1 + N_2 - 2N_{\\text{trùng}}$ (sai, mỗi chỗ trùng vẫn đếm là 1 vân sáng nên chỉ trừ $1\\cdot N_{\\text{trùng}}$!).'
  },
  {
    id: 'Q36',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 70,
    question: 'Trong thí nghiệm Young: $\\lambda = 0{,}5\\text{ }\\mu\\text{m},\\ a = 0{,}5\\text{ mm},\\ D = 1{,}6\\text{ m}$. Hai điểm $M$ và $N$ trên màn nằm ở **hai phía** vân sáng trung tâm, cách vân trung tâm lần lượt $5{,}5\\text{ mm}$ và $13{,}5\\text{ mm}$. Giữ nguyên $M, N$ và **tăng** khoảng cách từ hai khe đến màn thêm $40\\text{ cm}$. Khi đó trên đoạn $MN$ có bao nhiêu **vân tối**?',
    options: ['$9$ vân tối', '$10$ vân tối', '$11$ vân tối', '$12$ vân tối'],
    correct: 1,
    hint: 'Tính $i\'$ với $D\' = 1{,}6 + 0{,}4 = 2{,}0\\text{ m}$. Đặt $x_M = -5{,}5\\text{ mm},\\ x_N = +13{,}5\\text{ mm}$ rồi giải $-5{,}5 \\le (k + 0{,}5)i\' \\le 13{,}5$.',
    steps: [
      'Khi tăng $D$ thêm $40\\text{ cm} = 0{,}4\\text{ m}$: $D\' = 1{,}6 + 0{,}4 = 2{,}0\\text{ m}$.',
      'Khoảng vân mới: $i\' = \\frac{\\lambda D\'}{a} = \\frac{0{,}5 \\cdot 2{,}0}{0{,}5} = 2{,}0\\text{ mm}$.',
      'Chọn chiều dương về phía $N \\Rightarrow x_M = -5{,}5\\text{ mm},\\ x_N = +13{,}5\\text{ mm}$.',
      'Điều kiện vân tối trên $MN$: $-5{,}5 \\le (k + 0{,}5)\\cdot 2 \\le 13{,}5 \\Leftrightarrow -2{,}75 \\le k + 0{,}5 \\le 6{,}75 \\Leftrightarrow -3{,}25 \\le k \\le 6{,}25$.',
      'Vì $k \\in \\mathbb{Z}$ nên $k \\in \\{-3; -2; \\dots; 6\\} \\Rightarrow$ có $6 - (-3) + 1 = 10$ vân tối.'
    ],
    trap: 'Nếu đếm nhầm sang vân sáng ($k \\in [-2; 6]$) sẽ ra ngay đáp án nhiễu $9$! Nhớ kiểm tra kĩ chữ "vân tối" và dấu trừ của điểm $M$ khác phía!'
  },
  {
    id: 'Q37',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Trong thí nghiệm Young ($a = 0{,}4\\text{ mm},\\ D = 2\\text{ m}$), giữa hai điểm $P$ và $Q$ trên màn cách nhau $13{,}5\\text{ mm}$ chỉ có đúng **$5$ vân sáng**, trong đó tại $P$ là một trong $5$ vân sáng đó, còn tại $Q$ là một vân tối. Bước sóng của ánh sáng đơn sắc dùng trong thí nghiệm là:',
    options: ['$0{,}54\\text{ }\\mu\\text{m}$', '$0{,}60\\text{ }\\mu\\text{m}$', '$0{,}65\\text{ }\\mu\\text{m}$', '$0{,}72\\text{ }\\mu\\text{m}$'],
    correct: 1,
    hint: 'Từ vân sáng $P$ đến vân sáng thứ 5 là $4i$. Để tại $Q$ là vân tối mà không thêm vân sáng thứ 6, $Q$ phải cách vân sáng thứ 5 đúng $0{,}5i$!',
    steps: [
      'Tại $P$ là vân sáng thứ nhất; $4$ vân sáng còn lại nằm cách tiếp $P$ những khoảng $i, 2i, 3i, 4i$.',
      'Tại $Q$ là vân tối và giữa $P, Q$ không có thêm vân sáng thứ 6 $\\Rightarrow Q$ là vân tối kế tiếp ngay sau vân sáng thứ 5.',
      'Vậy $PQ = 4i + 0{,}5i = 4{,}5i = 13{,}5\\text{ mm} \\Rightarrow i = 3{,}0\\text{ mm}$.',
      'Bước sóng ánh sáng: $\\lambda = \\frac{ai}{D} = \\frac{0{,}4 \\cdot 3{,}0}{2} = 0{,}60\\text{ }\\mu\\text{m}$.'
    ],
    trap: 'Sai lầm phổ biến: chia $13{,}5$ cho $5$ (ra $i = 2{,}7\\text{ mm} \\to 0{,}54\\text{ }\\mu\\text{m}$) vì quên $5$ vân sáng chỉ có $4$ khoảng vân cộng thêm $0{,}5i$ tới vân tối $Q$!'
  },
  {
    id: 'Q38',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Trong thí nghiệm Young ($a = 1{,}5\\text{ mm},\\ D = 2\\text{ m}$), chiếu đồng thời hai bức xạ đơn sắc $\\lambda_1 = 0{,}45\\text{ }\\mu\\text{m}$ và $\\lambda_2 = 0{,}60\\text{ }\\mu\\text{m}$. Khoảng cách từ vân sáng trung tâm đến **vân sáng thứ hai** (không kể vân trung tâm) có màu giống vân sáng trung tâm là:',
    options: ['$2{,}4\\text{ mm}$', '$3{,}6\\text{ mm}$', '$4{,}8\\text{ mm}$', '$7{,}2\\text{ mm}$'],
    correct: 2,
    hint: 'Tìm vị trí trùng đầu tiên $i_{\\text{trùng}}$ từ $\\frac{k_1}{k_2} = \\frac{\\lambda_2}{\\lambda_1}$ tối giản, sau đó chú ý đề hỏi vân trùng **thứ hai**!',
    steps: [
      'Khoảng vân của $\\lambda_1$: $i_1 = \\frac{0{,}45 \\cdot 2}{1{,}5} = 0{,}6\\text{ mm}$.',
      'Điều kiện hai vân sáng trùng nhau: $k_1\\lambda_1 = k_2\\lambda_2 \\Rightarrow \\frac{k_1}{k_2} = \\frac{0{,}60}{0{,}45} = \\frac{4}{3}$ (phân số tối giản).',
      'Khoảng vân trùng (vân trùng thứ nhất cách vân trung tâm): $i_{\\text{trùng}} = 4i_1 = 4 \\cdot 0{,}6 = 2{,}4\\text{ mm}$.',
      'Vân sáng cùng màu thứ hai (không kể vân trung tâm) cách vân trung tâm: $x_2 = 2\\cdot i_{\\text{trùng}} = 4{,}8\\text{ mm}$.'
    ],
    trap: 'Cú lừa đọc lướt: $2{,}4\\text{ mm}$ là vân trùng THỨ NHẤT; đề hỏi vân trùng THỨ HAI nên phải nhân đôi!'
  },
  {
    id: 'Q39',
    topic: 'em',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một bức xạ điện từ có bước sóng trong chân không là $\\lambda_0 = 600\\text{ nm}$ (tốc độ $c = 3\\cdot 10^8\\text{ m/s}$). Khi truyền vào một khối thủy tinh, tốc độ của bức xạ này **giảm đi** $10^8\\text{ m/s}$ so với trong chân không. Bước sóng và tần số của bức xạ này trong thủy tinh lần lượt là:',
    options: [
      '$200\\text{ nm}$ và $5\\cdot 10^{14}\\text{ Hz}$',
      '$400\\text{ nm}$ và $5\\cdot 10^{14}\\text{ Hz}$',
      '$400\\text{ nm}$ và $3{,}33\\cdot 10^{14}\\text{ Hz}$',
      '$600\\text{ nm}$ và $3{,}33\\cdot 10^{14}\\text{ Hz}$'
    ],
    correct: 1,
    hint: 'Tần số sóng điện từ KHÔNG ĐỔI khi chuyển môi trường! Và đọc kĩ: tốc độ GIẢM ĐI $10^8$ tức còn $v = 3\\cdot 10^8 - 10^8 = 2\\cdot 10^8\\text{ m/s}$.',
    steps: [
      'Khi ánh sáng truyền từ chân không vào thủy tinh, tần số không đổi: $f = \\frac{c}{\\lambda_0} = \\frac{3\\cdot 10^8}{600\\cdot 10^{-9}} = 5\\cdot 10^{14}\\text{ Hz}$.',
      'Tốc độ trong thủy tinh giảm đi $10^8\\text{ m/s}$ nên: $v = 3\\cdot 10^8 - 10^8 = 2\\cdot 10^8\\text{ m/s}$.',
      'Do $f$ không đổi: $\\frac{\\lambda}{\\lambda_0} = \\frac{v}{c} \\Rightarrow \\lambda = \\frac{2\\cdot 10^8}{3\\cdot 10^8}\\cdot 600 = 400\\text{ nm}$.'
    ],
    trap: 'Hai cái bẫy cùng lúc: đọc nhầm "giảm đi $10^8$" thành "bằng $10^8$" (ra $200\\text{ nm}$) hoặc tính sai tần số đổi theo $v$!'
  },
  {
    id: 'Q40',
    topic: 'em',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Xét bản chất, thang sóng điện từ và ứng dụng thực tế. Đánh giá tính **ĐÚNG / SAI** của 4 nhận định sau:',
    statements: [
      { text: 'a) Trong quá trình truyền sóng điện từ, điện trường và từ trường luôn vuông góc với nhau và dao động vuông pha với nhau.', correct: false },
      { text: 'b) Thứ tự **tần số tăng dần** của thang sóng điện từ là: Sóng vô tuyến $\\to$ Hồng ngoại $\\to$ Ánh sáng nhìn thấy $\\to$ Tử ngoại $\\to$ Tia X $\\to$ Tia gamma.', correct: true },
      { text: 'c) Cả lò vi sóng và lò nướng điện thông thường đều làm nóng thức ăn nhờ sóng điện từ cực ngắn kích thích phân tử nước dao động.', correct: false },
      { text: 'd) Cơ thể người ($37^\\circ\\text{C}$) là nguồn phát tia hồng ngoại, còn hồ quang điện (trên $2000^\\circ\\text{C}$) là nguồn phát mạnh tia tử ngoại.', correct: true }
    ],
    hint: 'Phân biệt vuông GÓC vs cùng PHA của $\\vec{E}, \\vec{B}$; phân biệt cơ chế của lò vi sóng vs lò nướng thông thường!',
    steps: [
      'a) SAI: Điện trường $\\vec{E}$ và từ trường $\\vec{B}$ vuông góc về phương nhưng luôn dao động CÙNG PHA với nhau.',
      'b) ĐÚNG: Bước sóng giảm dần từ sóng vô tuyến đến tia gamma $\\Leftrightarrow$ tần số tăng dần theo đúng thứ tự đó.',
      'c) SAI: Chỉ lò vi sóng dùng sóng vi ba kích thích phân tử nước; lò nướng thông thường làm nóng bằng bức xạ nhiệt hồng ngoại, đối lưu và dẫn nhiệt.',
      'd) ĐÚNG: Mọi vật nóng hơn môi trường đều phát hồng ngoại; vật có nhiệt độ trên $2000^\\circ\\text{C}$ phát được tia tử ngoại.'
    ],
    trap: 'Cả ý a) ("vuông góc" dễ bị đánh tráo thành "vuông pha") lẫn ý c) ("lò nướng" vs "lò vi sóng") đều là bẫy siêu thâm xuất hiện trong đề thi thật!'
  },

  // ================= BỔ SUNG 24 CÂU SIÊU KHÓ & CỰC HẠN (Q41–Q64) =================
  {
    id: 'Q41',
    topic: 'oscillation',
    category: 'formula',
    type: 'input',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một con lắc lò xo có độ cứng $k = 100\\text{ N/m}$ dao động điều hòa với biên độ $A = 10\\text{ cm}$. Chọn mốc thế năng tại vị trí cân bằng. Khi vật **cách vị trí biên gần nhất** $2\\text{ cm}$, động năng của con lắc bằng bao nhiêu $\\text{mJ}$?',
    answer: 180,
    unit: 'mJ',
    hint: 'Đọc cực kĩ cụm từ "cách vị trí biên gần nhất"! Suy ra $|x| = A - 2\\text{ cm}$, rồi dùng $W_đ = \\frac{1}{2}k(A^2 - x^2)$.',
    steps: [
      'Khi vật cách vị trí biên gần nhất $2\\text{ cm}$ thì độ lớn li độ là: $|x| = A - 2 = 10 - 2 = 8\\text{ cm} = 0{,}08\\text{ m}$.',
      'Động năng của con lắc: $W_đ = W - W_t = \\frac{1}{2}k(A^2 - x^2)$.',
      'Thay số: $W_đ = \\frac{1}{2}\\cdot 100\\cdot (0{,}10^2 - 0{,}08^2) = 50\\cdot 0{,}0036 = 0{,}18\\text{ J} = 180\\text{ mJ}$.'
    ],
    trap: 'Bẫy đọc lướt siêu hiểm: Thay thẳng $x = 2\\text{ cm}$ sẽ tính ra $480\\text{ mJ}$ thay vì $180\\text{ mJ}$!'
  },
  {
    id: 'Q42',
    topic: 'oscillation',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Một con lắc lò xo nằm ngang có độ cứng $k = 100\\text{ N/m}$ dao động tắt dần từ biên độ ban đầu $A_0 = 6\\text{ cm}$. Khi phần cơ năng **đã chuyển hóa thành nhiệt lượng** bằng $0{,}135\\text{ J}$ thì tỉ số biên độ $\\frac{A}{A_0}$ bằng:',
    options: ['$0{,}25$', '$0{,}50$', '$0{,}75$', '$0{,}60$'],
    correct: 1,
    hint: 'Tính cơ năng ban đầu $W_0 = \\frac{1}{2}kA_0^2$, lấy $W = W_0 - Q$ rồi dùng $\\frac{A}{A_0} = \\sqrt{\\frac{W}{W_0}}$.',
    steps: [
      'Cơ năng ban đầu: $W_0 = \\frac{1}{2}kA_0^2 = \\frac{1}{2}\\cdot 100\\cdot 0{,}06^2 = 0{,}18\\text{ J}$.',
      'Cơ năng còn lại khi đã tiêu hao $Q = 0{,}135\\text{ J}$: $W = W_0 - Q = 0{,}18 - 0{,}135 = 0{,}045\\text{ J}$.',
      'Tỉ số cơ năng: $\\frac{W}{W_0} = \\frac{0{,}045}{0{,}18} = \\frac{1}{4}$.',
      'Vì $W \\propto A^2 \\Rightarrow \\frac{A}{A_0} = \\sqrt{\\frac{1}{4}} = 0{,}50$.'
    ],
    trap: 'Lỗi kinh điển: Quên lấy căn bậc hai khi chuyển từ tỉ số năng lượng ($1/4 = 0{,}25$) sang tỉ số biên độ ($0{,}50$)!'
  },
  {
    id: 'Q43',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một chiếc phao nổi trên mặt hồ nhô lên đỉnh cao nhất $10$ lần trong khoảng thời gian $18\\text{ s}$. Biết khoảng cách giữa $5$ gợn lồi liên tiếp trên mặt hồ là $6\\text{ m}$. Độ lệch pha dao động giữa hai điểm $M$ và $N$ trên cùng một phương truyền sóng cách nhau $2{,}25\\text{ m}$ bằng:',
    options: ['$2{,}5\\pi\\text{ rad}$', '$3\\pi\\text{ rad}$', '$3{,}6\\pi\\text{ rad}$', '$4\\pi\\text{ rad}$'],
    correct: 1,
    hint: '$10$ lần nhô lên là $9$ chu kì $T$; $5$ gợn lồi liên tiếp là $4$ bước sóng $\\lambda$. Sau đó thay vào $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$.',
    steps: [
      'Từ đỉnh thứ 1 đến đỉnh thứ 10 gồm $9$ chu kì: $9T = 18\\text{ s} \\Rightarrow T = 2\\text{ s}$.',
      'Khoảng cách giữa $5$ gợn lồi liên tiếp gồm $4$ bước sóng: $4\\lambda = 6\\text{ m} \\Rightarrow \\lambda = 1{,}5\\text{ m}$.',
      'Độ lệch pha giữa hai điểm $M, N$ cách nhau $d = 2{,}25\\text{ m}$: $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda} = \\frac{2\\pi\\cdot 2{,}25}{1{,}5} = 3\\pi\\text{ rad}$ (ngược pha).'
    ],
    trap: 'Đếm nhầm $10T = 18$ hoặc $5\\lambda = 6$ (lỗi khoảng trống $n - 1$) là sập bẫy ngay!'
  },
  {
    id: 'Q44',
    topic: 'waves',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Một sóng cơ truyền dọc theo một phương với tốc độ $v = 3{,}6\\text{ m/s}$ và tần số $f$. Hai điểm $M, N$ trên cùng phương truyền sóng cách nhau $18\\text{ cm}$ luôn dao động **vuông pha** nhau. Biết tần số thỏa mãn $60\\text{ Hz} < f < 72\\text{ Hz}$. Giá trị của $f$ bằng:',
    options: ['$62{,}5\\text{ Hz}$', '$65{,}0\\text{ Hz}$', '$67{,}5\\text{ Hz}$', '$70{,}0\\text{ Hz}$'],
    correct: 1,
    hint: 'Vuông pha: $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda} = (2k+1)\\frac{\\pi}{2} \\Rightarrow d = (2k+1)\\frac{v}{4f}$. Rút $f$ rồi chặn trong $(60; 72)$.',
    steps: [
      'Hai điểm vuông pha cách nhau $d = 0{,}18\\text{ m}$ thỏa mãn: $d = (2k+1)\\frac{\\lambda}{4} = (2k+1)\\frac{v}{4f}$.',
      'Rút tần số: $f = \\frac{(2k+1)v}{4d} = \\frac{(2k+1)\\cdot 3{,}6}{4\\cdot 0{,}18} = 5(2k+1)\\text{ (Hz)}$.',
      'Chặn khoảng: $60 < 5(2k+1) < 72 \\Leftrightarrow 12 < 2k+1 < 14{,}4$.',
      'Vì $2k+1$ là số nguyên lẻ nên $2k+1 = 13 \\Rightarrow f = 5\\cdot 13 = 65{,}0\\text{ Hz}$.'
    ],
    trap: 'Dùng nhầm điều kiện ngược pha $(2k+1)\\frac{\\lambda}{2}$ hoặc quên đổi $18\\text{ cm} = 0{,}18\\text{ m}$ sẽ ra đáp án nhiễu!'
  },
  {
    id: 'Q45',
    topic: 'em',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 70,
    question: 'Một trạm radar phát xung sóng điện từ đến một tàu thủy đang chạy thẳng ra xa trạm. Ở lần phát thứ nhất, thời gian từ lúc phát xung đến lúc thu tín hiệu phản xạ là $80\\text{ }\\mu\\text{s}$. Đúng **$1\\text{ phút}$ sau**, trạm phát xung lần hai thì thời gian phát – thu phản xạ là $88\\text{ }\\mu\\text{s}$. Cho $c = 3\\cdot 10^8\\text{ m/s}$. Tốc độ trung bình của tàu thủy bằng bao nhiêu $\\text{m/s}$?',
    answer: 20,
    unit: 'm/s',
    hint: 'Sóng radar đi rồi phản xạ về nên khoảng cách $d = \\frac{1}{2}c\\Delta t$! Tính $s = d_2 - d_1$ rồi chia cho $60\\text{ s}$.',
    steps: [
      'Khoảng cách từ trạm đến tàu ở lần phát 1: $d_1 = \\frac{1}{2}c\\Delta t_1 = \\frac{1}{2}\\cdot 3\\cdot 10^8\\cdot 80\\cdot 10^{-6} = 12\\,000\\text{ m}$.',
      'Khoảng cách ở lần phát 2: $d_2 = \\frac{1}{2}c\\Delta t_2 = \\frac{1}{2}\\cdot 3\\cdot 10^8\\cdot 88\\cdot 10^{-6} = 13\\,200\\text{ m}$.',
      'Quãng đường tàu đi được giữa hai lần phát sóng: $s = d_2 - d_1 = 1\\,200\\text{ m}$.',
      'Tốc độ trung bình của tàu trong $t = 1\\text{ phút} = 60\\text{ s}$: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{1200}{60} = 20\\text{ m/s}$.'
    ],
    trap: 'Siêu bẫy: Quên hệ số $\\frac{1}{2}$ (tính cả quãng đường đi + về) sẽ ra ngay kết quả sai gấp đôi $40\\text{ m/s}$!'
  },
  {
    id: 'Q46',
    topic: 'em',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 75,
    svg: 'satellite_geo',
    question: 'Một vệ tinh địa tĩnh ở độ cao $h = 36\\,600\\text{ km}$ nằm trên đường thẳng nối tâm Trái Đất (bán kính $R = 6\\,400\\text{ km}$) và đài phát hình $D$ trên mặt đất. Sóng truyền từ $D$ lên vệ tinh rồi vệ tinh phát lại tức thời về mặt đất với tốc độ $c = 3\\cdot 10^8\\text{ m/s}$. Khoảng thời gian **lớn nhất** kể từ lúc sóng phát đi đến khi một nơi trên mặt đất thu được tín hiệu gần nhất với:',
    options: ['$0{,}14\\text{ s}$', '$0{,}24\\text{ s}$', '$0{,}26\\text{ s}$', '$0{,}30\\text{ s}$'],
    correct: 2,
    hint: 'Tia phát lại về mặt đất đi xa nhất là tia tiếp tuyến $AB$ với Trái Đất ($OB \\perp AB$). Dùng Pitago: $AB = \\sqrt{(h + R)^2 - R^2} = \\sqrt{h^2 + 2Rh}$.',
    steps: [
      'Độ dài đường truyền từ đài phát $D$ lên vệ tinh $A$: $AD = h = 36\\,600\\text{ km}$.',
      'Quãng đường xa nhất từ vệ tinh $A$ về mặt đất là đoạn tiếp tuyến $AB$ (với $\\widehat{OBA} = 90^\\circ$):',
      '$AB = \\sqrt{(h + R)^2 - R^2} = \\sqrt{43\\,000^2 - 6\\,400^2} = \\sqrt{h^2 + 2Rh} \\approx 42\\,521\\text{ km}$.',
      'Thời gian lớn nhất: $t_{\\max} = \\frac{h + AB}{c} = \\frac{(36\\,600 + 42\\,521)\\cdot 10^3}{3\\cdot 10^8} \\approx 0{,}264\\text{ s} \\approx 0{,}26\\text{ s}$.'
    ],
    trap: 'Chú ý $0{,}24\\text{ s}$ là thời gian NHỎ NHẤT ($2h/c$ khi phản xạ ngược thẳng về đài $D$), đề bài hỏi thời gian LỚN NHẤT!'
  },
  {
    id: 'Q47',
    topic: 'em',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 50,
    question: 'Trong chân không, tia X có bước sóng $0{,}25\\text{ nm}$ và tia tử ngoại có bước sóng $0{,}3\\text{ }\\mu\\text{m}$. Khi cả hai tia này cùng truyền vào một môi trường trong suốt, tỉ số tần số $\\frac{f_X}{f_{\\text{UV}}}$ bằng:',
    options: ['$12$', '$120$', '$1\\,200$', '$12\\,000$'],
    correct: 2,
    hint: 'Tần số sóng điện từ không đổi khi chuyển môi trường! Lập tỉ số nghịch với bước sóng trong chân không (nhớ đổi cùng đơn vị $\\text{nm}$ hoặc $\\text{m}$).',
    steps: [
      'Khi sóng điện từ truyền từ chân không vào môi trường khác, tần số không đổi.',
      'Trong chân không: $f = \\frac{c}{\\lambda} \\Rightarrow \\frac{f_X}{f_{\\text{UV}}} = \\frac{\\lambda_{\\text{UV}}}{\\lambda_X}$.',
      'Đổi đơn vị: $\\lambda_{\\text{UV}} = 0{,}3\\text{ }\\mu\\text{m} = 300\\text{ nm}$, $\\lambda_X = 0{,}25\\text{ nm}$.',
      'Suy ra $\\frac{f_X}{f_{\\text{UV}}} = \\frac{300}{0{,}25} = 1\\,200$.'
    ],
    trap: 'Rất dễ nhầm hệ số đổi $\\mu\\text{m} \\leftrightarrow \\text{nm}$ (phải là $10^3 = 1000$, không phải $10^2$ hay $10^4$!).'
  },
  {
    id: 'Q48',
    topic: 'em',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 55,
    question: 'Một đài phát sóng vô tuyến AM phát đẳng hướng trong không gian (bỏ qua hấp thụ). Tại điểm cách đài $20\\text{ km}$, cường độ sóng đo được là $9\\cdot 10^{-6}\\text{ W/m}^2$. Một máy thu chỉ bắt rõ tín hiệu khi cường độ sóng **không nhỏ hơn** $10^{-6}\\text{ W/m}^2$. Bán kính vùng phủ sóng tối đa của đài là:',
    options: ['$40\\text{ km}$', '$60\\text{ km}$', '$90\\text{ km}$', '$180\\text{ km}$'],
    correct: 1,
    hint: 'Lập tỉ số $I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$ để khử công suất $P$ của đài phát.',
    steps: [
      'Vì sóng truyền đẳng hướng không hấp thụ nên $I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$.',
      'Điều kiện thu rõ: $I \\ge I_{\\min} \\Leftrightarrow \\left(\\frac{r_{\\max}}{r_1}\\right)^2 = \\frac{I_1}{I_{\\min}} = \\frac{9\\cdot 10^{-6}}{10^{-6}} = 9$.',
      'Lấy căn hai vế: $\\frac{r_{\\max}}{20} = 3 \\Rightarrow r_{\\max} = 60\\text{ km}$.'
    ],
    trap: 'Lỗi kinh điển: Chia thẳng $\\frac{9}{1}$ rồi nhân $20$ ra $180\\text{ km}$ (quên quy luật bình phương khoảng cách $r^2$!).'
  },
  {
    id: 'Q49',
    topic: 'em',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Một trạm không gian đo được cường độ bức xạ điện từ do một ngôi sao phát ra tại vị trí trạm là $I = 5\\cdot 10^{-3}\\text{ W/m}^2$. Biết công suất bức xạ trung bình của ngôi sao là $P = 2{,}5\\cdot 10^{25}\\text{ W}$ (phát đẳng hướng, bỏ qua hấp thụ). Khoảng cách từ ngôi sao đến trạm không gian xấp xỉ:',
    options: ['$1{,}4\\cdot 10^{13}\\text{ m}$', '$2{,}0\\cdot 10^{13}\\text{ m}$', '$4{,}0\\cdot 10^{13}\\text{ m}$', '$2{,}0\\cdot 10^{14}\\text{ m}$'],
    correct: 1,
    hint: 'Biến đổi trực tiếp từ $I = \\frac{P}{4\\pi R^2} \\Rightarrow R = \\sqrt{\\frac{P}{4\\pi I}}$. Cẩn thận số mũ lũy thừa 10!',
    steps: [
      'Từ công thức cường độ bức xạ đẳng hướng: $I = \\frac{P}{4\\pi R^2}$.',
      'Rút bán kính mặt cầu: $R = \\sqrt{\\frac{P}{4\\pi I}} = \\sqrt{\\frac{2{,}5\\cdot 10^{25}}{4\\pi \\cdot 5\\cdot 10^{-3}}}$.',
      'Rút gọn bên trong căn: $\\frac{2{,}5\\cdot 10^{25}}{20\\pi\\cdot 10^{-3}} \\approx 3{,}98\\cdot 10^{26}$.',
      'Lấy căn: $R \\approx 2{,}0\\cdot 10^{13}\\text{ m}$.'
    ],
    trap: 'Chú ý $10^{25} / 10^{-3} = 10^{28}$ (không phải $10^{22}$), và đừng quên chia cho $4\\pi$ trước khi khai căn!'
  },
  {
    id: 'Q50',
    topic: 'em',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 50,
    question: 'Phát biểu nào sau đây là **ĐÚNG** khi nói về sóng điện từ và ứng dụng trong đời sống?',
    options: [
      'Chìa khóa điều khiển từ xa của ô tô, cửa cuốn dùng tia hồng ngoại giống như điều khiển tivi.',
      'Dây tóc bóng đèn sợi đốt nóng tới $3\\,000^\\circ\\text{C}$ có phát tia tử ngoại nhưng không gây nguy hiểm vì lớp vỏ thủy tinh hấp thụ mạnh tia tử ngoại.',
      'Sóng UHF và sóng vi ba bị tầng điện li phản xạ mạnh nên được dùng để truyền phát thanh vòng quanh bề mặt Trái Đất.',
      'Trong chân không, tia gamma có bước sóng nhỏ nhất nên truyền với tốc độ lớn nhất.'
    ],
    correct: 1,
    hint: 'Phân biệt khóa ô tô/cửa cuốn (sóng vô tuyến) vs remote tivi (hồng ngoại); sóng bị tầng điện li phản xạ ($10\\text{ m} - 1000\\text{ m}$) vs xuyên tầng điện li (VHF/UHF/vi ba).',
    steps: [
      'A SAI: Điều khiển tivi dùng tia hồng ngoại, còn chìa khóa ô tô, xe máy, cửa cuốn dùng SÓNG VÔ TUYẾN (xuyên tường, không cần chĩa thẳng).',
      'B ĐÚNG: Vật trên $2\\,000^\\circ\\text{C}$ phát tia tử ngoại; thủy tinh và nước hấp thụ mạnh tia tử ngoại nên vỏ đèn sợi đốt đã chắn lại.',
      'C SAI: Sóng UHF và sóng vi ba KHÔNG bị tầng điện li phản xạ (xuyên qua tầng điện li để liên lạc vệ tinh).',
      'D SAI: Trong chân không, MỌI sóng điện từ đều truyền với cùng tốc độ $c = 3\\cdot 10^8\\text{ m/s}$.'
    ],
    trap: 'Đa số học sinh bị dính bẫy ở ý A (nghĩ mọi remote đều dùng tia hồng ngoại) và ý D (tưởng tần số cao hơn thì truyền nhanh hơn trong chân không)!'
  },
  {
    id: 'Q51',
    topic: 'em',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Xét tính chất vật lí và nguồn phát của các vùng sóng trong thang sóng điện từ. Đánh giá tính **ĐÚNG / SAI** của 4 nhận định sau:',
    statements: [
      { text: 'a) Sóng vô tuyến có bước sóng từ $10\\text{ m}$ đến $1\\,000\\text{ m}$ bị tầng điện li phản xạ nên truyền được thông tin đi rất xa vòng quanh Trái Đất.', correct: true },
      { text: 'b) Tia tử ngoại có bản chất là dòng các electron có động năng lớn phát ra từ vật có nhiệt độ trên $2\\,000^\\circ\\text{C}$.', correct: false },
      { text: 'c) Tia X phát ra khi chùm electron có động năng lớn đập vào kim loại nặng; tấm chì thường được dùng để chắn bảo vệ người khỏi tia X.', correct: true },
      { text: 'd) Chỉ những vật có nhiệt độ lớn hơn $0^\\circ\\text{C}$ mới phát ra tia hồng ngoại.', correct: false }
    ],
    hint: 'Phân biệt nguồn tạo tia X (dòng electron đập kim loại) với bản chất tia X/UV (sóng điện từ), và phân biệt $0^\\circ\\text{C}$ vs $0\\text{ K}$!',
    steps: [
      'a) ĐÚNG: Dải sóng từ $10\\text{ m}$ đến $1\\,000\\text{ m}$ ($300\\text{ kHz} - 30\\text{ MHz}$) bị tầng điện li phản xạ trước khi tới máy thu.',
      'b) SAI: Tia tử ngoại là SÓNG ĐIỆN TỪ (không mang điện tích), không phải dòng electron!',
      'c) ĐÚNG: Đó đúng là nguồn phát tia X và vật liệu che chắn chuẩn an toàn bức xạ.',
      'd) SAI: Mọi vật có nhiệt độ lớn hơn **$0\\text{ K}$** ($-273^\\circ\\text{C}$) đều phát ra tia hồng ngoại; vật nóng hơn môi trường thì phát ròng ra môi trường.'
    ],
    trap: 'Ý d) là bẫy cực thâm: thay đơn vị $0\\text{ K}$ thành $0^\\circ\\text{C}$!'
  },
  {
    id: 'Q52',
    topic: 'em',
    category: 'theory',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 45,
    question: 'Trong công nghiệp cơ khí, để kiểm tra các vết nứt **nằm sâu bên trong** vật đúc bằng kim loại và kiểm tra các vết nứt **trên bề mặt** chi tiết kim loại bằng phương pháp phát quang, người ta **lần lượt** dùng hai loại bức xạ nào?',
    options: [
      'Tia tử ngoại và tia X.',
      'Tia X và tia tử ngoại.',
      'Tia hồng ngoại và tia X.',
      'Tia X và tia hồng ngoại.'
    ],
    correct: 1,
    hint: 'Sâu bên trong $\\to$ cần đâm xuyên mạnh. Bề mặt bằng phát quang $\\to$ cần kích thích phát quang bề mặt (và đọc đúng thứ tự "lần lượt").',
    steps: [
      'Kiểm tra vết nứt/bọt khí **sâu bên trong** khối kim loại đúc dựa vào khả năng đâm xuyên mạnh của **tia X**.',
      'Kiểm tra vết nứt **trên bề mặt** kim loại (nhờ bôi chất lỏng phát quang rồi chiếu đèn) sử dụng khả năng kích thích phát quang của **tia tử ngoại**.',
      'Do đó thứ tự lần lượt là: **Tia X và tia tử ngoại**.'
    ],
    trap: 'Bẫy đọc đảo thứ tự: chọn nhầm A vì thấy nhắc "tia tử ngoại" quen thuộc hơn!'
  },
  {
    id: 'Q53',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 80,
    svg: 'mn_cut_ab',
    question: 'Trên mặt nước có hai nguồn sóng kết hợp cùng pha $A, B$ cách nhau $25\\text{ cm}$, bước sóng $\\lambda = 2\\text{ cm}$. Điểm $M$ trên mặt nước cách $A$ và $B$ lần lượt là $20\\text{ cm}$ và $15\\text{ cm}$; gọi $N$ là điểm đối xứng với $M$ qua $AB$. Số điểm dao động với biên độ **cực đại** và **cực tiểu** trên đoạn $MN$ lần lượt là:',
    options: ['$2$ và $3$', '$2$ và $4$', '$3$ và $3$', '$3$ và $4$'],
    correct: 0,
    hint: 'Đoạn $MN$ cắt $AB$ tại $I$ nên PHẢI chia 2 đoạn $MI$ và $NI$ để xét! Kiểm tra xem cực đại/cực tiểu có rơi đúng vào $M$ hay $I$ không để tránh đếm trùng!',
    steps: [
      'Kiểm tra: $MA^2 + MB^2 = 20^2 + 15^2 = 625 = AB^2 \\Rightarrow \\triangle MAB$ vuông tại $M$.',
      'Hạ đường cao $MI \\perp AB$: $IA = \\frac{MA^2}{AB} = \\frac{400}{25} = 16\\text{ cm}$; $IB = 9\\text{ cm}$.',
      'Xét đoạn $MI$: $\\Delta d_M = 20 - 15 = 5\\text{ cm}$, $\\Delta d_I = 16 - 9 = 7\\text{ cm}$.',
      'Cực đại trên $MI$: $5 \\le 2k \\le 7 \\Leftrightarrow 2{,}5 \\le k \\le 3{,}5 \\Rightarrow k = 3$ (1 điểm nằm trong $MI$, không trùng $M, I$) $\\Rightarrow$ trên $MN$ có $2$ điểm cực đại.',
      'Cực tiểu trên $MI$: $5 \\le (k + 0{,}5)\\cdot 2 \\le 7 \\Leftrightarrow 2 \\le k \\le 3 \\Rightarrow k = 2$ (trùng đúng $M$ và $N$) và $k = 3$ (trùng đúng $I$) $\\Rightarrow$ trên $MN$ chỉ có $3$ điểm cực tiểu ($M, I, N$).'
    ],
    trap: 'Siêu bẫy 2 tầng: (1) Không chia đôi đoạn $MN$ cắt $AB$; (2) Nhân đôi thẳng $2 \\times 2 = 4$ điểm cực tiểu mà quên $I$ chỉ được đếm 1 lần!'
  },
  {
    id: 'Q54',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 75,
    svg: 'circle_interf',
    question: 'Trong thí nghiệm giao thoa mặt nước, hai nguồn kết hợp cùng pha $A, B$ cách nhau $10\\text{ cm}$, tần số $f = 20\\text{ Hz}$, tốc độ sóng $v = 30\\text{ cm/s}$. Một đường tròn tâm $O$ (trung điểm $AB$) nằm trên mặt nước có bán kính $R = 3\\text{ cm}$. Tổng số điểm dao động với biên độ **cực đại** nằm trên đường tròn đó là:',
    options: ['$9$ điểm', '$14$ điểm', '$16$ điểm', '$18$ điểm'],
    correct: 2,
    hint: 'Tìm số vân cực đại cắt đường kính $MN \\subset AB$ ($x_M = -3, x_N = +3$). Vân nào đi qua đúng mút $M, N$ chỉ cắt đường tròn tại **1 điểm**; các vân còn lại cắt tại **2 điểm**!',
    steps: [
      'Bước sóng: $\\lambda = \\frac{v}{f} = \\frac{30}{20} = 1{,}5\\text{ cm}$.',
      'Gọi $M, N$ là giao điểm của đường tròn với $AB$: $\\Delta d_M = -2R = -6\\text{ cm}$, $\\Delta d_N = +2R = +6\\text{ cm}$.',
      'Số vân cực đại đi qua đoạn $MN$: $-6 \\le 1{,}5k \\le 6 \\Leftrightarrow -4 \\le k \\le 4 \\Rightarrow k \\in \\{-4; -3; \\dots; 4\\}$ ($9$ vân).',
      'Hai vân $k = -4$ và $k = 4$ tiếp xúc đường tròn tại đúng $M$ và $N$ (mỗi vân cho $1$ điểm). $7$ vân còn lại mỗi vân cắt tại $2$ điểm.',
      'Tổng cộng trên đường tròn có: $7\\cdot 2 + 2 = 16$ điểm cực đại.'
    ],
    trap: 'Nhân đôi vội $9 \\times 2 = 18$ điểm sẽ dính ngay bẫy ở hai vân biên $k = \\pm 4$ đi qua đúng $M, N$!'
  },
  {
    id: 'Q55',
    topic: 'interf_mech',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 75,
    svg: 'square_interf',
    question: 'Trên mặt nước có hai nguồn kết hợp cùng pha $A, B$ cách nhau $10\\text{ cm}$, dao động với tần số $f = 50\\text{ Hz}$ và tốc độ truyền sóng $v = 75\\text{ cm/s}$. Xét hình vuông $ABCD$ trên mặt nước. Trên đường chéo **$BD$** có bao nhiêu điểm dao động với biên độ **cực tiểu**?',
    answer: 10,
    unit: 'điểm',
    hint: 'Tính hiệu khoảng cách tại hai đầu $D$ ($DA - DB$) và $B$ ($BA - BB$), rồi giải $\\Delta d_D \\le (k + 0{,}5)\\lambda \\le \\Delta d_B$.',
    steps: [
      'Bước sóng: $\\lambda = \\frac{v}{f} = \\frac{75}{50} = 1{,}5\\text{ cm}$.',
      'Tại đỉnh $D$: $\\Delta d_D = DA - DB = 10 - 10\\sqrt{2} \\approx -4{,}14\\text{ cm}$.',
      'Tại đỉnh $B$: $\\Delta d_B = BA - BB = 10 - 0 = 10\\text{ cm}$.',
      'Điều kiện cực tiểu trên $BD$: $10 - 10\\sqrt{2} \\le (k + 0{,}5)\\cdot 1{,}5 \\le 10 \\Leftrightarrow -2{,}76 \\le k + 0{,}5 \\le 6{,}67 \\Leftrightarrow -3{,}26 \\le k \\le 6{,}17$.',
      'Chọn $k \\in \\mathbb{Z}$: $k \\in \\{-3; -2; \\dots; 5; 6\\} \\Rightarrow$ có tất cả $10$ điểm cực tiểu.'
    ],
    trap: 'Đừng quên $\\Delta d_B = BA - BB = +10$ (nhiều bạn ghi nhầm $0$) và chú ý dấu âm ở $\\Delta d_D = 10 - 10\\sqrt{2}$!'
  },
  {
    id: 'Q56',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Trên mặt nước, hai nguồn $S_1, S_2$ giống hệt nhau cách nhau $22\\text{ cm}$, dao động cùng pha với tần số $f = 16\\text{ Hz}$. Quan sát thấy hai điểm $S_1, S_2$ gần như đứng yên và ở giữa chúng có đúng **$11$ điểm** dao động với biên độ cực đại. Tốc độ truyền sóng trên mặt nước là:',
    options: ['$0{,}56\\text{ m/s}$', '$0{,}64\\text{ m/s}$', '$0{,}70\\text{ m/s}$', '$0{,}80\\text{ m/s}$'],
    correct: 1,
    hint: 'Từ cực đại 1 đến cực đại 11 là $10$ khoảng $\\frac{\\lambda}{2}$. Cộng thêm 2 đầu từ cực đại biên ra tới 2 điểm đứng yên $S_1, S_2$ là $2\\cdot \\frac{\\lambda}{4}$!',
    steps: [
      'Khoảng cách giữa $11$ điểm cực đại liên tiếp là $10\\cdot \\frac{\\lambda}{2} = 5\\lambda$.',
      'Từ cực đại ngoài cùng ra tới điểm đứng yên ($S_1$ và $S_2$) ở mỗi đầu là $\\frac{\\lambda}{4}$.',
      'Do đó: $S_1S_2 = 5\\lambda + 2\\cdot \\frac{\\lambda}{4} = 5{,}5\\lambda = 22\\text{ cm} \\Rightarrow \\lambda = 4\\text{ cm} = 0{,}04\\text{ m}$.',
      'Tốc độ truyền sóng: $v = \\lambda f = 0{,}04\\cdot 16 = 0{,}64\\text{ m/s}$.'
    ],
    trap: 'Lỗi cực dễ mắc: Lấy $S_1S_2 = 11\\cdot \\frac{\\lambda}{2}$ thì vô tình trùng số, nhưng nếu bài khác đếm $S_1, S_2$ là cực đại thì công thức hoàn toàn khác — luôn vẽ sơ đồ $CT - CĐ - CT$!'
  },
  {
    id: 'Q57',
    topic: 'interf_mech',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 70,
    question: 'Hai nguồn kết hợp cùng pha $S_1, S_2$ trên mặt nước dao động với tần số $f = 20\\text{ Hz}$. Hai điểm $M, N$ đều là cực đại giao thoa có $MS_1 = 14\\text{ cm},\\ MS_2 = 10\\text{ cm}$; $NS_1 = 22\\text{ cm},\\ NS_2 = 12\\text{ cm}$. Biết giữa $M$ và $N$ có **$2$ dãy cực đại khác** (đoạn $MN$ không cắt $S_1S_2$). Số điểm dao động với biên độ **cực tiểu** trên đoạn $MN$ là:',
    options: ['$2$ điểm', '$3$ điểm', '$4$ điểm', '$5$ điểm'],
    correct: 1,
    hint: 'Đặt $M$ bậc $k$ thì $N$ bậc $k + 3$ (do giữa chúng có 2 cực đại khác). Trừ 2 phương trình tìm $\\lambda$, rồi kẹp cực tiểu trong $[\\Delta d_M; \\Delta d_N]$.',
    steps: [
      'Hiệu khoảng cách tại $M$ và $N$: $\\Delta d_M = 14 - 10 = 4\\text{ cm}$; $\\Delta d_N = 22 - 12 = 10\\text{ cm}$.',
      'Vì $M, N$ đều là cực đại và giữa chúng có $2$ dãy cực đại khác nên: $\\Delta d_N - \\Delta d_M = 3\\lambda \\Leftrightarrow 10 - 4 = 3\\lambda \\Rightarrow \\lambda = 2\\text{ cm}$.',
      'Điều kiện cực tiểu trên đoạn $MN$: $4 \\le (m + 0{,}5)\\cdot 2 \\le 10 \\Leftrightarrow 2 \\le m + 0{,}5 \\le 5 \\Leftrightarrow 1{,}5 \\le m \\le 4{,}5$.',
      'Chọn $m \\in \\mathbb{Z}$: $m \\in \\{2; 3; 4\\} \\Rightarrow$ có $3$ điểm cực tiểu trên $MN$.'
    ],
    trap: 'Lưu ý: Giữa 2 cực đại có 2 cực đại khác nghĩa là chúng cách nhau **$3$ khoảng vân** ($3\\lambda$), không phải $2\\lambda$!'
  },
  {
    id: 'Q58',
    topic: 'young',
    category: 'formula',
    type: 'input',
    difficulty: 'Cực hạn',
    time: 75,
    svg: 'young_shift',
    question: 'Trong thí nghiệm Young với $a = 1{,}2\\text{ mm}$, tại điểm $M$ trên màn cách vân trung tâm $4{,}5\\text{ mm}$ ban đầu có **vân sáng bậc $5$**. Giữ cố định các điều kiện khác, di chuyển màn quan sát **lại gần** hai khe cho tới khi tại $M$ chuyển thành **vân tối lần thứ ba** thì khoảng dịch chuyển màn là $0{,}5\\text{ m}$. Bước sóng ánh sáng bằng bao nhiêu $\\mu\\text{m}$?',
    answer: 0.72,
    unit: 'µm',
    hint: 'Khi dịch màn lại gần ($D$ giảm $\\Rightarrow i$ giảm), bậc vân tại $M$ phải **TĂNG** dần: $5 \\to 5{,}5$ (tối lần 1) $\\to 6{,}5$ (tối lần 2) $\\to 7{,}5$ (tối lần 3)!',
    steps: [
      'Ban đầu tại $M$ là vân sáng bậc $5$: $x_M = 5\\frac{\\lambda D}{a}$.',
      'Khi dịch màn lại gần hai khe, $D$ giảm $\\Rightarrow i$ giảm $\\Rightarrow$ bậc vân tại $M$ tăng dần qua các vân tối: $5{,}5$ (lần 1) $\\to 6{,}5$ (lần 2) $\\to 7{,}5$ (lần 3).',
      'Vậy tại vị trí mới: $x_M = 7{,}5\\frac{\\lambda(D - 0{,}5)}{a} \\Rightarrow 7{,}5(D - 0{,}5) = 5D \\Rightarrow 2{,}5D = 3{,}75 \\Rightarrow D = 1{,}5\\text{ m}$.',
      'Thay lại tính bước sóng: $\\lambda = \\frac{a x_M}{5D} = \\frac{1{,}2\\cdot 4{,}5}{5\\cdot 1{,}5} = 0{,}72\\text{ }\\mu\\text{m}$.'
    ],
    trap: 'Siêu bẫy cực dễ sai: Lấy $k\' = 8{,}5$ (tưởng cộng thẳng $5 + 3{,}5$) hoặc giảm bậc thành $2{,}5$ khi $D$ giảm!'
  },
  {
    id: 'Q59',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Trong thí nghiệm Young, khoảng cách từ mặt phẳng chứa hai khe đến màn là $D = 90\\text{ cm}$, bước sóng ánh sáng là $\\lambda = 0{,}5\\text{ }\\mu\\text{m}$. Tại chân đường cao hạ từ mỗi khe $S_1, S_2$ tới màn quan sát đều có **vân tối thứ $3$** tính từ vân trung tâm. Khoảng cách giữa hai khe $a$ bằng:',
    options: ['$1{,}0\\text{ mm}$', '$1{,}2\\text{ mm}$', '$1{,}5\\text{ mm}$', '$2{,}25\\text{ mm}$'],
    correct: 2,
    hint: 'Khoảng cách giữa hai chân đường cao chính bằng khoảng cách giữa hai khe $a$! Vậy $a = 2 x_{t3} = 2\\cdot 2{,}5i = 5\\frac{\\lambda D}{a}$.',
    steps: [
      'Khoảng cách giữa chân đường cao hạ từ $S_1$ và $S_2$ xuống màn chính bằng khoảng cách hai khe $a$.',
      'Vân tối thứ $3$ cách vân trung tâm $x_{t3} = 2{,}5i$, nằm đối xứng hai phía nên: $a = 2\\cdot 2{,}5i = 5\\frac{\\lambda D}{a}$.',
      'Biến đổi: $a^2 = 5\\lambda D \\Rightarrow a = \\sqrt{5\\cdot 0{,}5\\cdot 10^{-6}\\cdot 0{,}9} = \\sqrt{2{,}25\\cdot 10^{-6}} = 1{,}5\\cdot 10^{-3}\\text{ m} = 1{,}5\\text{ mm}$.'
    ],
    trap: 'Nhầm vân tối thứ 3 cách trung tâm $3{,}5i$ (hoặc $3i$) sẽ ra ngay kết quả sai!'
  },
  {
    id: 'Q60',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Trong thí nghiệm Young với $a = 0{,}8\\text{ mm}$, khoảng vân đo được là $i = 1{,}2\\text{ mm}$. Nếu tịnh tiến màn quan sát lại gần mặt phẳng chứa hai khe một đoạn $25\\text{ cm}$ thì khoảng vân mới đo được là $i\' = 1{,}0\\text{ mm}$. Bước sóng ánh sáng dùng trong thí nghiệm là:',
    options: ['$0{,}48\\text{ }\\mu\\text{m}$', '$0{,}56\\text{ }\\mu\\text{m}$', '$0{,}64\\text{ }\\mu\\text{m}$', '$0{,}72\\text{ }\\mu\\text{m}$'],
    correct: 2,
    hint: 'Trừ vế theo vế hai phương trình $i = \\frac{\\lambda D}{a}$ và $i\' = \\frac{\\lambda(D - \\Delta D)}{a}$ để khử $D$!',
    steps: [
      'Ta có: $i = \\frac{\\lambda D}{a}$ và $i\' = \\frac{\\lambda(D - \\Delta D)}{a}$.',
      'Trừ vế theo vế khử $D$: $i - i\' = \\frac{\\lambda \\Delta D}{a} \\Rightarrow \\lambda = \\frac{a(i - i\')}{\\Delta D}$.',
      'Thay số (đổi $25\\text{ cm} = 0{,}25\\text{ m}$): $\\lambda = \\frac{0{,}8\\cdot 10^{-3}\\cdot (1{,}2 - 1{,}0)\\cdot 10^{-3}}{0{,}25} = 6{,}4\\cdot 10^{-7}\\text{ m} = 0{,}64\\text{ }\\mu\\text{m}$.'
    ],
    trap: 'Nhớ đổi $\\Delta D = 25\\text{ cm} = 0{,}25\\text{ m}$ cho đồng bộ đơn vị với công thức Young chuẩn!'
  },
  {
    id: 'Q61',
    topic: 'young',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Siêu khó',
    time: 60,
    question: 'Trong thí nghiệm Young ($a = 2\\text{ mm},\\ D = 2\\text{ m}$), ánh sáng đơn sắc dùng trong thí nghiệm có bước sóng nằm trong khoảng từ $400\\text{ nm}$ đến $760\\text{ nm}$. Tại vị trí cách vân sáng trung tâm $1{,}56\\text{ mm}$ là một vân sáng. Bước sóng của ánh sáng đó là:',
    options: ['$480\\text{ nm}$', '$520\\text{ nm}$', '$624\\text{ nm}$', '$720\\text{ nm}$'],
    correct: 1,
    hint: 'Từ $x = k\\frac{\\lambda D}{a}$, rút $\\lambda = \\frac{ax}{kD}$ rồi kẹp vào $(0{,}40; 0{,}76)\\text{ }\\mu\\text{m}$ để chọn số nguyên $k$.',
    steps: [
      'Tại vân sáng bậc $k$: $x = k\\frac{\\lambda D}{a} \\Rightarrow \\lambda = \\frac{ax}{kD} = \\frac{2\\cdot 10^{-3}\\cdot 1{,}56\\cdot 10^{-3}}{2\\cdot k} = \\frac{1{,}56\\cdot 10^{-6}}{k}\\text{ (m)}$.',
      'Kẹp khoảng nhìn thấy: $0{,}40 < \\frac{1{,}56}{k} < 0{,}76 \\Leftrightarrow 2{,}05 < k < 3{,}9$.',
      'Vì $k \\in \\mathbb{Z}$ nên $k = 3 \\Rightarrow \\lambda = \\frac{1{,}56}{3} = 0{,}52\\text{ }\\mu\\text{m} = 520\\text{ nm}$.'
    ],
    trap: 'Chú ý không chọn $k = 2$ (cho $780\\text{ nm}$ — vùng hồng ngoại) hay $k = 4$ (cho $390\\text{ nm}$ — ngoài khoảng $400 - 760\\text{ nm}$ của đề!).'
  },
  {
    id: 'Q62',
    topic: 'young',
    category: 'theory',
    type: 'tf4',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Xét các thao tác biến đổi thí nghiệm giao thoa ánh sáng với hai khe Young. Đánh giá tính **ĐÚNG / SAI** của 4 nhận định sau:',
    statements: [
      { text: 'a) Nếu che kín một trong hai khe $S_1$ hoặc $S_2$, hiện tượng giao thoa mất đi và mọi điểm trên màn có cường độ sáng nhỏ hơn cường độ vân sáng trước khi che.', correct: true },
      { text: 'b) Nếu dời nguồn sáng $S$ một đoạn nhỏ song song với mặt phẳng chứa hai khe thì hệ vân giao thoa tịnh tiến cùng chiều dời của $S$ và khoảng vân không đổi.', correct: false },
      { text: 'c) Khi chiếu đồng thời hai bức xạ $\\lambda_1 \\ne \\lambda_2$, tại các vị trí hai vân sáng trùng nhau, sóng ánh sáng của hai bức xạ đã giao thoa tăng cường với nhau.', correct: false },
      { text: 'd) Để một điểm $M$ trên màn đang là vân sáng bậc $1$ chuyển thành vân sáng bậc $3$ (giữ nguyên nguồn sáng và $D$), ta cần tăng khoảng cách giữa hai khe $a$ lên $3$ lần.', correct: true }
    ],
    hint: 'Nhớ chiều dịch hệ vân khi dời khe $S$ (giống đòn bẩy quang học: ngược chiều!) và điều kiện cùng tần số để giao thoa.',
    steps: [
      'a) ĐÚNG: Che 1 khe chỉ còn 1 chùm sáng chiếu lên màn nên mất giao thoa; cường độ sáng đều nhau bằng $1/4$ cường độ vân sáng cũ.',
      'b) SAI: Dời nguồn $S$ theo phương song song với hai khe thì hệ vân tịnh tiến **NGƯỢC CHIỀU** dời của $S$ (khoảng vân không đổi).',
      'c) SAI: Hai bức xạ có bước sóng khác nhau $\\Rightarrow$ khác tần số nên **KHÔNG** thể giao thoa với nhau, chúng chỉ chồng chập màu tại cùng vị trí!',
      'd) ĐÚNG: $x_M = k\\frac{\\lambda D}{a}$ không đổi; muốn $k$ tăng từ $1 \\to 3$ (gấp $3$) thì $a$ phải tăng gấp $3$ lần.'
    ],
    trap: 'Cả 3 ý b), c), d) đều là câu lý thuyết "hút máu" bậc nhất trong bộ đề Chủ đề 9!'
  },
  {
    id: 'Q63',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Trên một sợi dây đàn hồi có sóng dừng ổn định với bước sóng $\\lambda = 36\\text{ cm}$ và biên độ dao động tại bụng sóng là $A_b = 4\\text{ cm}$. Khoảng cách **ngắn nhất** giữa hai điểm trên dây có cùng biên độ $2\\sqrt{2}\\text{ cm}$ là:',
    options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$'],
    correct: 1,
    hint: 'Điểm có biên độ $A_b/\\sqrt{2}$ luôn cách nút gần nhất đoạn $\\lambda/8$ và cách bụng gần nhất đoạn $\\lambda/8$! Kiểm tra khoảng cách đối xứng qua nút hoặc qua bụng.',
    steps: [
      'So sánh biên độ: $A_M = 2\\sqrt{2} = \\frac{\\sqrt{2}}{2}A_b$.',
      'Từ $A_M = A_b\\left|\\sin\\left(\\frac{2\\pi d}{\\lambda}\\right)\\right| = \\frac{\\sqrt{2}}{2}A_b \\Rightarrow \\frac{2\\pi d}{\\lambda} = \\frac{\\pi}{4} \\Rightarrow d = \\frac{\\lambda}{8}$ (khoảng cách tới nút gần nhất).',
      'Hai điểm gần nhau nhất có cùng biên độ $A_b/\\sqrt{2}$ đối xứng qua một nút (hoặc qua một bụng) cách nhau: $2\\cdot \\frac{\\lambda}{8} = \\frac{\\lambda}{4} = \\frac{36}{4} = 9\\text{ cm}$.'
    ],
    trap: 'Rất hay quên nhân $2$ và khoanh nhầm $\\lambda/8 = 4{,}5\\text{ cm}$ hoặc tưởng $2$ điểm cùng biên độ phải cách nhau $\\lambda/2 = 18\\text{ cm}$!'
  },
  {
    id: 'Q64',
    topic: 'standing',
    category: 'formula',
    type: 'mcq',
    difficulty: 'Cực hạn',
    time: 65,
    question: 'Một sợi dây đàn hồi dài $L = 1{,}5\\text{ m}$ có **một đầu cố định, một đầu tự do**, tốc độ truyền sóng trên dây là $v = 60\\text{ m/s}$. Khi thay đổi tần số nguồn kích thích trong khoảng $95\\text{ Hz} < f < 165\\text{ Hz}$, có bao nhiêu giá trị tần số tạo được sóng dừng ổn định trên dây?',
    options: ['$2$ giá trị', '$3$ giá trị', '$4$ giá trị', '$5$ giá trị'],
    correct: 1,
    hint: 'Điều kiện 1 đầu tự do: $L = (2k+1)\\frac{v}{4f} \\Rightarrow f = (2k+1)\\frac{v}{4L}$. Kẹp $(95; 165)$ và chỉ lấy các giá trị $2k+1$ **LẺ**!',
    steps: [
      'Dây 1 đầu cố định, 1 đầu tự do: $L = (2k+1)\\frac{v}{4f} \\Rightarrow f = (2k+1)\\frac{v}{4L} = (2k+1)\\frac{60}{4\\cdot 1{,}5} = 10(2k+1)\\text{ (Hz)}$.',
      'Kẹp khoảng: $95 < 10(2k+1) < 165 \\Leftrightarrow 9{,}5 < 2k+1 < 16{,}5$.',
      'Vì $2k+1$ là số nguyên LẺ: $2k+1 \\in \\{11; 13; 15\\}$ (ứng với $f = 110; 130; 150\\text{ Hz}$).',
      'Vậy có tất cả **$3$ giá trị** tần số tạo được sóng dừng.'
    ],
    trap: 'Dùng nhầm công thức 2 đầu cố định $f = 20k$ sẽ đếm ra $k \\in \\{5; 6; 7; 8\\}$ ($4$ giá trị) — dính ngay bẫy đề bài!'
  }
];

window.FORMULA_HANDBOOK = [
  {
    topic: '1. Dao động điều hòa & Năng lượng (Biến đổi)',
    items: [
      { label: 'Khử $A$ từ 2 thời điểm $(x_1, v_1), (x_2, v_2)$', formula: '$\\omega = \\sqrt{\\dfrac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$', note: 'Thứ tự hiệu ở mẫu ngược với ở tử!' },
      { label: 'Khử $\\frac{1}{2}m\\omega^2$ theo thế năng', formula: '$\\dfrac{W_{t2}}{W_{t1}} = \\dfrac{W - W_{đ2}}{W - W_{đ1}} = \\left(\\dfrac{x_2}{x_1}\\right)^2$', note: 'Cực nhanh cho bài toán ngưỡng động năng.' },
      { label: 'Khi $W_đ = n W_t$', formula: '$|x| = \\dfrac{A}{\\sqrt{n+1}};\\quad |v| = v_{\\max}\\sqrt{\\dfrac{n}{n+1}}$', note: 'Đừng nhầm $x$ với $v$!' },
      { label: 'Chu kì đồ thị $W_đ(t), W_t(t)$', formula: '$T_{W_đ} = T_{W_t} = \\dfrac{T}{2} \\Rightarrow T = 2T\'$', note: 'Cơ năng $W$ không đổi, KHÔNG biến thiên tuần hoàn!' },
      { label: 'Phần trăm cơ năng tiêu hao (tắt dần)', formula: '$\\dfrac{\\Delta W}{W_0} = 1 - \\left(\\dfrac{A}{A_0}\\right)^2;\\quad \\Delta W = \\dfrac{1}{2}k(A_0^2 - A^2)$', note: 'Giảm $20\\%$ biên độ $\\Rightarrow$ mất $36\\%$ cơ năng.' }
    ]
  },
  {
    topic: '2. Sóng cơ, Đồ thị & Sóng âm',
    items: [
      { label: 'Chặn $v$ hoặc $f$ (cùng / ngược / vuông pha)', formula: 'Cùng: $d = k\\dfrac{v}{f}$ | Ngược: $d = (2k+1)\\dfrac{v}{2f}$ | Vuông: $d = (2k+1)\\dfrac{v}{4f}$', note: 'Rút $v$ hoặc $f$ theo $k$, kẹp khoảng chọn $k \\in \\mathbb{Z}$.' },
      { label: 'Tỉ số tốc độ truyền sóng & $v_{\\max}$ phần tử', formula: '$\\dfrac{v}{v_{\\max}} = \\dfrac{\\lambda f}{2\\pi f A} = \\dfrac{\\lambda}{2\\pi A}$', note: 'Luôn kiểm tra đơn vị của $u$ và $x$!' },
      { label: 'Phản xạ âm (tàu giữa đảo & vách núi)', formula: '$\\Delta t = \\dfrac{s_2 - s_1}{v} = \\dfrac{2(L - x)}{v}$', note: '$L - x$ là khoảng cách đến vách núi, $x$ là đến đảo.' },
      { label: 'Sai số gián tiếp phép đo $v = \\lambda f$', formula: '$\\dfrac{\\Delta v}{\\bar{v}} = \\dfrac{\\Delta \\lambda}{\\bar{\\lambda}} + \\dfrac{\\Delta f}{\\bar{f}}$', note: 'Cộng sai số TỈ ĐỐI, không nhân sai số tuyệt đối.' },
      { label: 'Cường độ & năng lượng sóng cầu', formula: '$\\dfrac{I_2}{I_1} = \\left(\\dfrac{r_1}{r_2}\\right)^2;\\quad E = I\\cdot S\\cdot t$', note: 'Tỉ lệ nghịch với BÌNH PHƯƠNG khoảng cách.' }
    ]
  },
  {
    topic: '3. Sóng điện từ, Radar & Vệ tinh địa tĩnh',
    items: [
      { label: 'Chuyển môi trường ($f$ bảo toàn)', formula: '$f = \\text{const} \\Rightarrow \\dfrac{v_2}{v_1} = \\dfrac{\\lambda_2}{\\lambda_1}$', note: 'Trong chân không, mọi sóng điện từ đều có $c = 3\\cdot 10^8\\text{ m/s}$.' },
      { label: 'Radar đo khoảng cách & tốc độ vật', formula: '$d = \\dfrac{1}{2}c\\Delta t;\\quad s = |d_2 - d_1|;\\quad v_{\\text{tb}} = \\dfrac{s}{t}$', note: 'Đừng quên hệ số $\\frac{1}{2}$ (sóng đi và phản xạ về)!' },
      { label: 'Vệ tinh địa tĩnh phát lại về mặt đất', formula: '$t_{\\min} = \\dfrac{2h}{c};\\quad t_{\\max} = \\dfrac{h + \\sqrt{h^2 + 2Rh}}{c}$', note: 'Xa nhất ứng với tia tiếp tuyến vuông góc bán kính $R$.' },
      { label: 'Bán kính vùng phủ sóng / khoảng cách sao', formula: '$I = \\dfrac{P}{4\\pi r^2} \\Rightarrow r = \\sqrt{\\dfrac{P}{4\\pi I}}$', note: 'Bẫy pha: $\\vec{E} \\perp \\vec{B}$ nhưng luôn dao động CÙNG PHA!' }
    ]
  },
  {
    topic: '4. Giao thoa sóng cơ (2 nguồn cùng pha)',
    items: [
      { label: 'Giữa $M$ và trung trực có $n$ cực đại khác', formula: '$M$ CĐ $\\Rightarrow k = n + 1$ | $M$ CT $\\Rightarrow d_2 - d_1 = (n + 0{,}5)\\lambda$', note: 'Luôn vẽ nhanh dãy xen kẽ CĐ0 - CT1 - CĐ1...' },
      { label: 'Đếm cực đại/tiểu trên đoạn $PQ$ không cắt $AB$', formula: '$\\Delta d_P \\le k\\lambda \\le \\Delta d_Q$ (hoặc $(k+0{,}5)\\lambda$)', note: 'Nếu $MN$ cắt $AB$ tại $I$ $\\Rightarrow$ PHẢI chia $MI$ và $NI$!' },
      { label: 'Cực đại trên đường tròn tâm $O$ (bán kính $R$)', formula: 'Đếm số vân trên $MN = 2R$; vân đi qua $M, N$ tính $1$, còn lại $\\times 2$', note: 'Tránh bẫy nhân đôi luôn vân tiếp xúc!' },
      { label: 'Cực đại trên tia vuông góc tại $A$ xa $A$ nhất', formula: '$MB - MA = \\lambda \\Rightarrow (MA + \\lambda)^2 = MA^2 + AB^2$', note: 'Xa nhất ứng với $k = 1$; hình vuông xét $\\Delta d_D = 10 - 10\\sqrt{2}$.' }
    ]
  },
  {
    topic: '5. Giao thoa ánh sáng Young',
    items: [
      { label: 'Dịch màn $D \\pm \\Delta D$', formula: '$\\lambda = \\dfrac{a|i - i\'|}{\\Delta D};\\quad \\dfrac{i_2}{i_1} = \\dfrac{D + \\Delta D}{D - \\Delta D}$', note: '$D$ giảm $\\Rightarrow i$ giảm $\\Rightarrow$ bậc tại $M$ TĂNG dần!' },
      { label: 'Đổi khoảng cách 2 khe $a \\pm \\Delta a$ tại $P$ cố định', formula: '$k = \\dfrac{x_P}{\\lambda D}\\cdot a \\propto a \\Rightarrow \\dfrac{k_2}{k_1} = \\dfrac{a + \\Delta a}{a - \\Delta a}$', note: '$k\' = n + 0{,}5$ là vân tối thứ $(n + 1)$!' },
      { label: 'Chân đường cao 2 khe trùng vân tối thứ $n$', formula: '$a = 2(n - 0{,}5)\\dfrac{\\lambda D}{a} \\Rightarrow a = \\sqrt{(2n-1)\\lambda D}$', note: 'Thay $n=3 \\Rightarrow a = \\sqrt{5\\lambda D}$.' },
      { label: 'Giao thoa 2 bức xạ trùng nhau', formula: '$\\dfrac{k_1}{k_2} = \\dfrac{\\lambda_2}{\\lambda_1}$ (tối giản) $\\Rightarrow i_{\\text{trùng}} = k_1 i_1 = k_2 i_2$', note: 'Tổng vân trên $AB$: $N = N_1 + N_2 - N_{\\text{trùng}}$.' }
    ]
  },
  {
    topic: '6. Sóng dừng & Ống cộng hưởng',
    items: [
      { label: 'Hai tần số liên tiếp tạo sóng dừng', formula: '2 đầu cố định: $f_{\\min} = f_2 - f_1$ | 1 đầu tự do: $f_{\\min} = \\dfrac{f_2 - f_1}{2}$', note: 'Bẫy cực lớn! Đọc kỹ điều kiện hai đầu dây.' },
      { label: 'Đếm nút 1 đầu cố định - 1 đầu tự do', formula: '$L = (2k+1)\\dfrac{\\lambda}{4}$ với $k = \\text{số nút} - 1$', note: '5 nút $\\Rightarrow k = 4 \\Rightarrow L = 9\\lambda/4$.' },
      { label: 'Chặn $f$ với dây 1 đầu tự do', formula: '$f = (2k+1)\\dfrac{v}{4L}$ (chỉ lấy $2k+1$ LẺ!)', note: 'Khác hẳn 2 đầu cố định $f = k\\frac{v}{2L}$.' },
      { label: 'Ống cộng hưởng & Biên độ sóng dừng', formula: '$L_2 - L_1 = \\dfrac{\\lambda}{2};\\ L_{\\min} = \\dfrac{\\lambda}{4};\\ A_M = A_b\\left|\\sin\\dfrac{2\\pi d}{\\lambda}\\right|$', note: '$A = A_b/\\sqrt{2}$: 2 điểm gần nhất cách nhau $\\lambda/4$.' }
    ]
  }
];
