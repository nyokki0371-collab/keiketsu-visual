/**
 * 経脈ごとの部位別イラスト・経穴座標設定ファイル
 * 新しい経脈を追加する場合は、MERIDIAN_CONFIGS にエントリを追加するだけで対応できます。
 */

const MERIDIAN_CONFIGS = {
  GB: {
    id: "GB",
    name: "足の少陽胆経",
    shortName: "GB",
    regions: [
      // ============================================================
      // 1. 側頭部（GB1〜GB12）
      // ============================================================
      {
        id: "head-side",
        title: "1. 側頭部（GB1〜12）",
        viewBox: "0 0 600 500",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="500" fill="#f8fafc" rx="12" />
          <g id="head-anatomy" stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 160,470 C 155,410 140,360 120,310 C 90,240 95,150 150,95 C 210,35 320,30 390,70 C 435,95 455,140 462,185 L 468,215 L 495,260 C 500,268 495,275 482,276 L 470,277 L 472,295 L 465,305 L 472,315 L 462,325 C 462,340 458,360 440,365 C 415,372 395,368 380,375 L 375,470" fill="url(#skin-grad)" />
            <path d="M 415,105 C 385,120 365,145 355,180 L 325,255 L 305,255 L 305,215 C 305,195 290,188 268,195" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3" />
            <path d="M 425,215 C 438,207 454,210 462,216 C 452,223 438,223 425,215 Z" fill="#ffffff" stroke="#334155" stroke-width="1.6" />
            <circle cx="450" cy="215" r="4" fill="#334155" />
            <path d="M 420,198 C 435,190 455,192 465,198" stroke="#475569" stroke-width="2.2" />
            <path d="M 465,305 L 448,306" stroke="#334155" stroke-width="1.5" />
            <path d="M 278,245 C 262,215 228,225 228,265 C 228,300 245,335 268,338 C 282,340 288,325 285,310 C 283,298 288,285 288,275" fill="#fdf0e6" stroke="#334155" stroke-width="1.8" />
            <path d="M 270,255 C 258,238 240,248 242,272 C 244,290 255,305 266,305" stroke="#64748b" stroke-width="1.3" />
            <path d="M 282,275 C 276,278 276,292 283,296" stroke="#475569" stroke-width="1.5" />
            <path d="M 225,315 C 215,328 212,345 222,352 C 232,356 238,342 235,325 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2" />
            <path d="M 305,275 L 390,275" stroke="#94a3b8" stroke-width="3" stroke-dasharray="2 2" opacity="0.7" />
            <text x="348" y="268" font-size="10" fill="#64748b" text-anchor="middle" stroke="none">頬骨弓</text>
            <path d="M 225,355 L 275,470 M 238,352 L 295,470" stroke="#cbd5e1" stroke-width="1.4" />
          </g>
          <g fill="none" stroke-linecap="round">
            <path d="M 390,115 Q 370,185 305,227" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="5 4" />
            <line x1="305" y1="205" x2="305" y2="255" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3" />
            <line x1="245" y1="227" x2="325" y2="227" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3" />
            <path d="M 250,185 Q 208,240 218,346" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 4" />
          </g>
          <g>
            <circle cx="390" cy="115" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />
            <rect x="352" y="88" width="76" height="20" rx="4" fill="#ecfdf5" stroke="#10b981" stroke-width="1" />
            <text x="390" y="102" font-size="11" font-weight="bold" fill="#065f46" text-anchor="middle">頭維（参考）</text>
          </g>
        `,
        points: [
          { code: "GB1",  num: 1,  x: 408, y: 215, badgeDx: 0,   badgeDy: -20 },
          { code: "GB2",  num: 2,  x: 275, y: 300, badgeDx: 20,  badgeDy: 14  },
          { code: "GB3",  num: 3,  x: 348, y: 268, badgeDx: 0,   badgeDy: 20  },
          { code: "GB4",  num: 4,  x: 380, y: 142, badgeDx: 22,  badgeDy: -6  },
          { code: "GB5",  num: 5,  x: 363, y: 170, badgeDx: 22,  badgeDy: 0   },
          { code: "GB6",  num: 6,  x: 342, y: 194, badgeDx: 22,  badgeDy: 6   },
          { code: "GB7",  num: 7,  x: 305, y: 227, badgeDx: 0,   badgeDy: -20 },
          { code: "GB8",  num: 8,  x: 262, y: 185, badgeDx: 10,  badgeDy: -20 },
          { code: "GB9",  num: 9,  x: 242, y: 185, badgeDx: -14, badgeDy: -20 },
          { code: "GB10", num: 10, x: 223, y: 235, badgeDx: -22, badgeDy: -4  },
          { code: "GB11", num: 11, x: 216, y: 288, badgeDx: -22, badgeDy: 0   },
          { code: "GB12", num: 12, x: 218, y: 346, badgeDx: -22, badgeDy: 8   }
        ]
      },

      // ============================================================
      // 2. 前頭部・頭頂部（GB13〜GB18）
      // ============================================================
      {
        id: "head-front",
        title: "2. 前頭部（GB13〜18）",
        viewBox: "0 0 600 480",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-f" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="480" fill="#f8fafc" rx="12" />
          <!-- 頭部前面〜上面輪郭（右側半面を中心に描写） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 頭部輪郭 -->
            <path d="M 130,440 C 125,350 115,240 145,150 C 180,60 275,35 370,40 L 420,42" fill="url(#skin-grad-f)" />
            <!-- 前正中線 -->
            <line x1="395" y1="35" x2="395" y2="450" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
            <text x="415" y="455" font-size="11" fill="#64748b" stroke="none">前正中線</text>

            <!-- 前髪際ライン -->
            <path d="M 175,270 C 200,240 230,235 245,265 L 395,265" stroke="#475569" stroke-width="1.8" />
            <text x="410" y="268" font-size="11" fill="#64748b" stroke="none">前髪際</text>

            <!-- 右耳（正面から見た輪郭） -->
            <path d="M 125,340 C 108,335 102,360 108,390 C 112,410 122,420 130,415" fill="#fdf0e6" stroke="#334155" stroke-width="1.8" />

            <!-- 右眉と右目 -->
            <path d="M 275,345 C 305,335 340,335 370,342" stroke="#475569" stroke-width="2.5" />
            <path d="M 285,375 C 305,360 345,360 365,375 C 345,390 305,390 285,375 Z" fill="#ffffff" stroke="#334155" stroke-width="1.8" />
            <circle cx="325" cy="375" r="10" fill="none" stroke="#334155" stroke-width="1.5" />
            <circle cx="325" cy="375" r="4" fill="#334155" />
          </g>

          <!-- 寸尺・補助線（1.5寸刻み、瞳孔線） -->
          <g fill="none" stroke-linecap="round">
            <!-- 瞳孔の直上ライン -->
            <line x1="325" y1="75" x2="325" y2="375" stroke="#0d9488" stroke-width="2" stroke-dasharray="6 4" />
            <rect x="200" y="95" width="88" height="22" rx="4" fill="#ecfdf5" stroke="#0d9488" stroke-width="1" />
            <text x="244" y="110" font-size="11" font-weight="bold" fill="#065f46" text-anchor="middle">瞳孔の直上</text>

            <!-- 正中線からの距離目盛り（1.5寸ずつ） -->
            <line x1="255" y1="55" x2="395" y2="55" stroke="#64748b" stroke-width="1.2" />
            <line x1="255" y1="48" x2="255" y2="62" stroke="#64748b" stroke-width="1.2" />
            <line x1="302" y1="48" x2="302" y2="62" stroke="#64748b" stroke-width="1.2" />
            <line x1="348" y1="48" x2="348" y2="62" stroke="#64748b" stroke-width="1.2" />
            <line x1="395" y1="48" x2="395" y2="62" stroke="#64748b" stroke-width="1.2" />
            <text x="278" y="46" font-size="10" fill="#64748b" text-anchor="middle">1.5</text>
            <text x="325" y="46" font-size="10" fill="#64748b" text-anchor="middle">1.5</text>
            <text x="372" y="46" font-size="10" fill="#64748b" text-anchor="middle">1.5</text>
          </g>
        `,
        points: [
          { code: "GB13", num: 13, x: 255, y: 245, badgeDx: -24, badgeDy: 0   }, // 本神
          { code: "GB14", num: 14, x: 325, y: 315, badgeDx: 24,  badgeDy: 0   }, // 陽白
          { code: "GB15", num: 15, x: 325, y: 245, badgeDx: 24,  badgeDy: 0   }, // 頭臨泣
          { code: "GB16", num: 16, x: 325, y: 205, badgeDx: 24,  badgeDy: 0   }, // 目窓
          { code: "GB17", num: 17, x: 325, y: 165, badgeDx: 24,  badgeDy: 0   }, // 正営
          { code: "GB18", num: 18, x: 325, y: 100, badgeDx: 24,  badgeDy: 0   }  // 承霊
        ]
      },

      // ============================================================
      // 3. 後頭部・項部（GB19〜GB20）
      // ============================================================
      {
        id: "head-back",
        title: "3. 後頭部（GB19〜20）",
        viewBox: "0 0 600 460",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="460" fill="#f8fafc" rx="12" />
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 後頭部〜項部輪郭（後面） -->
            <path d="M 140,40 C 140,40 430,40 460,120 C 480,180 475,260 465,330 L 455,430 L 140,430 Z" fill="url(#skin-grad-b)" stroke="none" />
            <path d="M 460,60 C 475,110 478,170 470,220" stroke="#334155" stroke-width="2" />
            <!-- 右耳（後面から見た図） -->
            <path d="M 470,155 C 490,145 505,165 500,205 C 495,235 480,255 468,245" fill="#fdf0e6" stroke="#334155" stroke-width="1.8" />
            <!-- 後頭骨下縁（項線） -->
            <path d="M 170,350 C 260,330 370,270 455,190" stroke="#475569" stroke-width="1.8" />
            <!-- 胸鎖乳突筋・僧帽筋の目安 -->
            <path d="M 380,45 C 390,110 405,175 435,235" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
            <path d="M 445,210 C 430,270 415,340 410,415" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />

            <!-- 後正中線と椎骨（C1〜C3） -->
            <line x1="160" y1="30" x2="160" y2="430" stroke="#64748b" stroke-width="1.5" />
            <ellipse cx="160" cy="275" rx="34" ry="18" fill="#ffffff" stroke="#64748b" stroke-width="1.4" />
            <text x="160" y="280" font-size="12" fill="#475569" text-anchor="middle" stroke="none">C1</text>
            <ellipse cx="160" cy="330" rx="34" ry="18" fill="#ffffff" stroke="#64748b" stroke-width="1.4" />
            <text x="160" y="335" font-size="12" fill="#475569" text-anchor="middle" stroke="none">C2</text>
            <ellipse cx="160" cy="385" rx="34" ry="18" fill="#ffffff" stroke="#64748b" stroke-width="1.4" />
            <text x="160" y="390" font-size="12" fill="#475569" text-anchor="middle" stroke="none">C3</text>

            <!-- 外後頭隆起 -->
            <path d="M 135,140 Q 160,125 185,140" stroke="#334155" stroke-width="2" />
            <text x="115" y="122" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle" stroke="none">外後頭隆起</text>
          </g>

          <!-- 補助線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="160" y1="132" x2="472" y2="120" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4" />
            <line x1="230" y1="50" x2="230" y2="390" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
            <line x1="295" y1="50" x2="295" y2="340" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="4 4" />
            <text x="195" y="175" font-size="11" fill="#475569" text-anchor="middle">1.3寸</text>
          </g>
        `,
        points: [
          { code: "GB19", num: 19, x: 295, y: 127, badgeDx: 24, badgeDy: -10 }, // 脳空
          { code: "GB20", num: 20, x: 295, y: 290, badgeDx: 24, badgeDy: 10  }  // 風池
        ]
      },

      // ============================================================
      // 4. 体幹側面・殿部（GB21〜GB30）
      // ============================================================
      {
        id: "trunk-side",
        title: "4. 体幹側面（GB21〜30）",
        viewBox: "0 0 600 560",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-t" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="560" fill="#f8fafc" rx="12" />
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 体幹右側面輪郭 -->
            <path d="M 270,30 C 230,35 195,55 180,95 C 165,135 170,185 195,215 L 220,250 C 235,280 230,315 215,345 C 195,385 190,440 205,520 L 420,520 C 425,460 440,420 445,380 C 450,340 440,305 445,275 C 450,245 450,195 435,140 C 420,85 380,45 335,35 Z" fill="url(#skin-grad-t)" />
            <!-- 鎖骨・肋骨の目安 -->
            <path d="M 285,55 Q 335,60 365,45" stroke="#64748b" stroke-width="2" />
            <path d="M 260,105 Q 345,135 425,115" stroke="#cbd5e1" stroke-width="2" />
            <path d="M 255,130 Q 345,165 430,145" stroke="#cbd5e1" stroke-width="2" />
            <path d="M 252,155 Q 345,195 435,175" stroke="#cbd5e1" stroke-width="2" />
            <path d="M 255,180 Q 345,225 430,205" stroke="#cbd5e1" stroke-width="2" />
            <path d="M 260,205 Q 340,250 415,235" stroke="#cbd5e1" stroke-width="2" />
            <!-- 第11肋骨（先端が帯脈の垂線付近に届く） -->
            <path d="M 248,218 Q 262,248 278,263" stroke="#94a3b8" stroke-width="3" fill="none" />
            <!-- 第12肋骨（先端下縁が京門に接する） -->
            <path d="M 232,232 Q 240,248 248,259" stroke="#94a3b8" stroke-width="3" fill="none" />

            <!-- 乳頭（第4肋間・淵腋と同じ高さ y=125、日月と同じ垂線 x=355） -->
            <circle cx="355" cy="125" r="5" fill="#fdf0e6" stroke="#b45309" stroke-width="1.2" opacity="0.85" />
            <circle cx="355" cy="125" r="1.8" fill="#b45309" opacity="0.85" />
            <text x="366" y="121" font-size="10" font-weight="bold" fill="#475569" stroke="none">乳頭</text>

            <!-- 腸骨稜・仙骨・大転子目安 -->
            <path d="M 245,355 C 260,315 330,310 385,335 C 405,345 420,375 410,410" stroke="#94a3b8" stroke-width="1.6" />
            <!-- 仙骨の輪郭と仙骨裂孔（大転子より上部） -->
            <path d="M 232,355 C 222,375 220,395 225,412 C 232,406 238,388 242,365 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4" />
            <circle cx="225" cy="405" r="3" fill="#ffffff" stroke="#64748b" stroke-width="1.4" />
            <circle cx="345" cy="445" r="18" stroke="#94a3b8" stroke-width="1.6" />
            <text x="345" y="476" font-size="10" fill="#64748b" text-anchor="middle" stroke="none">大転子</text>
          </g>

          <!-- 補助線・ラベル -->
          <g fill="none" stroke-linecap="round">
            <!-- 中腋窩線 -->
            <line x1="275" y1="80" x2="275" y2="335" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="4 4" />
            <text x="275" y="72" font-size="10" font-weight="bold" fill="#065f46" text-anchor="middle">中腋窩線</text>
            <!-- 淵腋と乳頭の高さを結ぶ薄い水平補助線 -->
            <line x1="275" y1="125" x2="355" y2="125" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3" />
            <!-- 乳頭を通る垂直補助線（日月の基準線） -->
            <line x1="355" y1="65" x2="355" y2="235" stroke="#f97316" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.75" />
            <!-- 第11肋骨・第12肋骨ラベル -->
            <line x1="188" y1="222" x2="246" y2="225" stroke="#64748b" stroke-width="1" />
            <text x="184" y="226" font-size="10" font-weight="bold" fill="#475569" text-anchor="end">第11肋骨</text>
            <line x1="188" y1="244" x2="234" y2="244" stroke="#64748b" stroke-width="1" />
            <text x="184" y="248" font-size="10" font-weight="bold" fill="#475569" text-anchor="end">第12肋骨</text>
            <!-- 第11肋骨・臍高さ -->
            <line x1="150" y1="265" x2="440" y2="265" stroke="#94a3b8" stroke-width="1.2" />
            <line x1="150" y1="305" x2="445" y2="305" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <!-- 上前腸骨棘〜大転子〜仙骨裂孔（左上方へ向かう） -->
            <line x1="418" y1="382" x2="345" y2="445" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="4 4" />
            <line x1="345" y1="445" x2="225" y2="405" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="4 4" />
            <!-- 仙骨裂孔ラベル -->
            <line x1="188" y1="405" x2="220" y2="405" stroke="#64748b" stroke-width="1" />
            <text x="184" y="409" font-size="10" font-weight="bold" fill="#475569" text-anchor="end">仙骨裂孔</text>
          </g>
        `,
        points: [
          { code: "GB21", num: 21, x: 245, y: 55,  badgeDx: -20, badgeDy: -12 }, // 肩井（確認要）
          { code: "GB22", num: 22, x: 275, y: 125, badgeDx: -22, badgeDy: -8  }, // 淵腋
          { code: "GB23", num: 23, x: 295, y: 132, badgeDx: 22,  badgeDy: -6  }, // 輒筋
          { code: "GB24", num: 24, x: 355, y: 205, badgeDx: 22,  badgeDy: 0   }, // 日月
          { code: "GB25", num: 25, x: 248, y: 265, badgeDx: -22, badgeDy: 0   }, // 京門
          { code: "GB26", num: 26, x: 275, y: 305, badgeDx: -22, badgeDy: 0   }, // 帯脈
          { code: "GB27", num: 27, x: 405, y: 382, badgeDx: -20, badgeDy: -14 }, // 五枢
          { code: "GB28", num: 28, x: 418, y: 394, badgeDx: 22,  badgeDy: 8   }, // 維道
          { code: "GB29", num: 29, x: 380, y: 415, badgeDx: 22,  badgeDy: 0   }, // 居髎
          { code: "GB30", num: 30, x: 305, y: 432, badgeDx: 0,   badgeDy: 22  }  // 環跳
        ]
      },

      // ============================================================
      // 5. 下肢外側（GB31〜GB39）
      // ============================================================
      {
        id: "leg-side",
        title: "5. 下肢外側（GB31〜39）",
        viewBox: "0 0 600 580",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-l" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="580" fill="#f8fafc" rx="12" />
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 下肢外側輪郭（大腿〜下腿〜外果） -->
            <path d="M 225,25 C 225,100 245,175 265,245 C 275,280 265,330 270,385 C 272,440 278,490 272,540 L 368,540 C 370,480 390,415 395,355 C 398,310 385,270 388,235 C 392,165 405,95 405,25 Z" fill="url(#skin-grad-l)" />
            <!-- 膝蓋骨・大腿骨外側上顆・腓骨 -->
            <path d="M 380,255 C 350,250 325,260 325,285 C 325,305 350,312 378,308" stroke="#64748b" stroke-width="1.6" />
            <!-- 腓骨（腓骨頭〜外果） -->
            <path d="M 325,335 C 318,340 315,352 322,360 L 320,515 C 315,522 318,532 325,532 C 332,532 335,522 330,515 L 330,360 C 336,352 333,340 325,335 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4" />
            <!-- 腸脛靭帯（縦帯） -->
            <rect x="335" y="45" width="14" height="230" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1" opacity="0.7" />
            <text x="372" y="85" font-size="10" fill="#b45309" stroke="none">腸脛靭帯</text>
          </g>

          <!-- 寸尺・補助線（大転子〜膝窩19寸、膝窩〜外果尖16寸） -->
          <g fill="none" stroke-linecap="round">
            <line x1="150" y1="45" x2="325" y2="45" stroke="#64748b" stroke-width="1.2" />
            <text x="140" y="48" font-size="10" fill="#475569" text-anchor="end">大転子頂点</text>
            <line x1="150" y1="295" x2="388" y2="295" stroke="#64748b" stroke-width="1.2" />
            <text x="140" y="298" font-size="10" fill="#475569" text-anchor="end">膝窩</text>
            <line x1="150" y1="525" x2="325" y2="525" stroke="#64748b" stroke-width="1.2" />
            <text x="140" y="528" font-size="10" fill="#475569" text-anchor="end">外果尖</text>

            <!-- 垂直基準線 -->
            <line x1="325" y1="45" x2="325" y2="525" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="4 4" />
            <line x1="210" y1="45" x2="210" y2="525" stroke="#94a3b8" stroke-width="1.2" />
            <text x="202" y="170" font-size="10" fill="#64748b" text-anchor="end">19寸</text>
            <text x="202" y="410" font-size="10" fill="#64748b" text-anchor="end">16寸</text>
          </g>
        `,
        points: [
          { code: "GB31", num: 31, x: 325, y: 175, badgeDx: 24,  badgeDy: 0  }, // 風市
          { code: "GB32", num: 32, x: 325, y: 215, badgeDx: 24,  badgeDy: 0  }, // 中瀆
          { code: "GB33", num: 33, x: 328, y: 262, badgeDx: 24,  badgeDy: 0  }, // 膝陽関
          { code: "GB34", num: 34, x: 336, y: 352, badgeDx: 24,  badgeDy: 0  }, // 陽陵泉
          { code: "GB35", num: 35, x: 316, y: 425, badgeDx: -24, badgeDy: 0  }, // 陽交（腓骨後方）
          { code: "GB36", num: 36, x: 334, y: 425, badgeDx: 24,  badgeDy: 0  }, // 外丘（腓骨前方）
          { code: "GB37", num: 37, x: 334, y: 455, badgeDx: 24,  badgeDy: 0  }, // 光明
          { code: "GB38", num: 38, x: 334, y: 475, badgeDx: 24,  badgeDy: 0  }, // 陽輔
          { code: "GB39", num: 39, x: 334, y: 495, badgeDx: 24,  badgeDy: 0  }  // 懸鍾
        ]
      },

      // ============================================================
      // 6. 足背（GB40〜GB44）
      // ============================================================
      {
        id: "foot",
        title: "6. 足背（GB40〜44）",
        viewBox: "0 0 600 480",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-ft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="480" fill="#f8fafc" rx="12" />
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 左足背の輪郭（小指側が左、第1指が右） -->
            <path d="M 245,35 C 240,95 230,150 215,205 C 200,260 200,320 205,375 C 208,395 218,405 228,400 C 232,425 245,435 258,425 C 265,442 280,445 292,432 C 300,445 318,448 330,432 C 340,442 365,445 375,420 C 385,370 380,300 370,235 C 362,175 360,105 360,35 Z" fill="url(#skin-grad-ft)" />

            <!-- 中足骨・指骨の目安 -->
            <g stroke="#94a3b8" stroke-width="1.3">
              <!-- 第5中足骨〜第5指 -->
              <rect x="218" y="210" width="14" height="105" rx="6" />
              <!-- 第4中足骨〜第4指 -->
              <rect x="242" y="205" width="14" height="115" rx="6" />
              <!-- 第3中足骨 -->
              <rect x="268" y="200" width="14" height="120" rx="6" />
              <!-- 第2中足骨 -->
              <rect x="295" y="195" width="14" height="125" rx="6" />
              <!-- 第1中足骨 -->
              <rect x="326" y="195" width="20" height="120" rx="8" />
            </g>

            <!-- 長指伸筋腱 -->
            <path d="M 275,110 L 275,175 L 250,240 L 248,370" stroke="#d97706" stroke-width="3" opacity="0.6" />
            <text x="170" y="135" font-size="10" fill="#b45309" stroke="none">長指伸筋腱</text>
          </g>
        `,
        points: [
          { code: "GB40", num: 40, x: 245, y: 165, badgeDx: -24, badgeDy: 0  }, // 丘墟
          { code: "GB41", num: 41, x: 235, y: 245, badgeDx: -24, badgeDy: 0  }, // 足臨泣
          { code: "GB42", num: 42, x: 235, y: 315, badgeDx: -24, badgeDy: 0  }, // 地五会
          { code: "GB43", num: 43, x: 233, y: 352, badgeDx: -24, badgeDy: 0  }, // 侠渓
          { code: "GB44", num: 44, x: 236, y: 405, badgeDx: -24, badgeDy: 10 }  // 足竅陰
        ]
      }
    ]
  },

  // ============================================================
  // 手の太陰肺経（LU1〜LU11）
  // ============================================================
  LU: {
    id: "LU",
    name: "手の太陰肺経",
    shortName: "LU",
    regions: [
      // ----------------------------------------------------------
      // 1. 体幹・上肢前面（LU1〜LU11）
      // ----------------------------------------------------------
      {
        id: "lu-arm",
        title: "1. 胸部・上肢（LU1〜11）",
        viewBox: "0 0 600 640",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-lu1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="640" fill="#f8fafc" rx="12" />

          <!-- 右胸部（簡略）〜右上肢前面〜手部 -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 380,40 L 380,270 L 295,270 C 285,245 275,215 268,185
                     L 262,255 L 250,335 L 235,445 L 228,485
                     C 235,515 245,540 242,565 C 240,575 230,578 222,570
                     L 215,545 L 208,582 C 206,592 195,592 193,582
                     L 196,545 L 185,585 C 182,595 172,592 173,582
                     L 180,542 L 166,576 C 162,585 153,580 156,570
                     L 170,525 L 145,555 C 138,563 128,556 134,545
                     L 175,475 L 190,340 L 200,245 L 198,170
                     C 192,130 215,95 265,80 L 330,65 L 345,40" fill="url(#skin-grad-lu1)" />

            <!-- 鎖骨 -->
            <path d="M 245,95 Q 305,90 365,80" stroke="#64748b" stroke-width="2.2" />

            <!-- 烏口突起（鎖骨外側端下方・雲門の外下方） -->
            <ellipse cx="258" cy="118" rx="10" ry="6" transform="rotate(-25 258 118)" fill="#e2e8f0" stroke="#475569" stroke-width="1.6" />
            <text x="235" y="114" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">烏口突起</text>

            <!-- 胸骨・肋骨（第1肋間が明確に分かる描写） -->
            <line x1="378" y1="75" x2="378" y2="255" stroke="#94a3b8" stroke-width="2" />
            <!-- 第1肋骨 -->
            <path d="M 285,105 Q 330,115 378,108" stroke="#94a3b8" stroke-width="2.2" />
            <!-- 第2肋骨 -->
            <path d="M 282,135 Q 330,145 378,138" stroke="#94a3b8" stroke-width="2.2" />
            <!-- 第3肋骨 -->
            <path d="M 282,165 Q 330,175 378,168" stroke="#cbd5e1" stroke-width="2" />
            <!-- 第4肋骨 -->
            <path d="M 285,195 Q 330,205 378,198" stroke="#cbd5e1" stroke-width="2" />
            <text x="332" y="128" font-size="10" font-weight="bold" fill="#0f766e" text-anchor="middle" stroke="none">第1肋間</text>

            <!-- 腋窩横紋前端・肘窩横紋・手関節掌側横紋 -->
            <line x1="200" y1="170" x2="268" y2="170" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="195" y1="285" x2="256" y2="285" stroke="#64748b" stroke-width="1.4" />
            <line x1="175" y1="475" x2="228" y2="475" stroke="#64748b" stroke-width="1.4" />
          </g>

          <!-- 寸尺・経脈走行補助線（腕部分の9寸・12寸のみ表記） -->
          <g fill="none" stroke-linecap="round">
            <!-- 経脈の走行線（雲門→天府→侠白→尺沢→孔最→列欠→経渠→太淵→魚際→少商） -->
            <path d="M 270,112 L 222,208 L 220,285 L 200,365 L 185,455 L 180,475 L 155,515 L 136,548" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />

            <!-- 腕の寸尺：9寸（腋窩横紋前端〜肘窩横紋） -->
            <line x1="158" y1="170" x2="158" y2="285" stroke="#64748b" stroke-width="1.2" />
            <line x1="152" y1="170" x2="164" y2="170" stroke="#64748b" stroke-width="1.2" />
            <line x1="152" y1="285" x2="164" y2="285" stroke="#64748b" stroke-width="1.2" />
            <text x="148" y="232" font-size="11" font-weight="bold" fill="#475569" text-anchor="end">9寸</text>

            <!-- 腕の寸尺：12寸（肘窩横紋〜手関節掌側横紋） -->
            <line x1="142" y1="285" x2="142" y2="475" stroke="#64748b" stroke-width="1.2" />
            <line x1="136" y1="285" x2="148" y2="285" stroke="#64748b" stroke-width="1.2" />
            <line x1="136" y1="475" x2="148" y2="475" stroke="#64748b" stroke-width="1.2" />
            <text x="132" y="384" font-size="11" font-weight="bold" fill="#475569" text-anchor="end">12寸</text>
          </g>
        `,
        points: [
          { code: "LU-1",  num: 1,  x: 270, y: 128, badgeDx: 22,  badgeDy: 4   }, // 中府（第1肋間と同じ高さ・雲門と同垂線上）
          { code: "LU-2",  num: 2,  x: 270, y: 112, badgeDx: 22,  badgeDy: -6  }, // 雲門（鎖骨下窩・烏口突起すぐ内方）
          { code: "LU-3",  num: 3,  x: 222, y: 208, badgeDx: 24,  badgeDy: -4  }, // 天府（下方3寸）
          { code: "LU-4",  num: 4,  x: 222, y: 226, badgeDx: 24,  badgeDy: 6   }, // 侠白（下方4寸）
          { code: "LU-5",  num: 5,  x: 220, y: 285, badgeDx: 24,  badgeDy: 0   }, // 尺沢（肘窩横紋上）
          { code: "LU-6",  num: 6,  x: 200, y: 365, badgeDx: 24,  badgeDy: 0   }, // 孔最（手関節上方7寸）
          { code: "LU-7",  num: 7,  x: 186, y: 446, badgeDx: 24,  badgeDy: -8  }, // 列欠（上方1寸5分）
          { code: "LU-8",  num: 8,  x: 184, y: 458, badgeDx: 24,  badgeDy: 4   }, // 経渠（上方1寸）
          { code: "LU-9",  num: 9,  x: 180, y: 475, badgeDx: 24,  badgeDy: 8   }, // 太淵（手関節掌側横紋）
          { code: "LU-10", num: 10, x: 155, y: 515, badgeDx: 22,  badgeDy: 6   }, // 魚際（第1中手骨中点橈側）
          { code: "LU-11", num: 11, x: 136, y: 548, badgeDx: -20, badgeDy: -8  }  // 少商（母指末節骨橈側）
        ]
      },

      // ----------------------------------------------------------
      // 2. 手部骨格拡大（LU7〜LU11：太淵・魚際・少商の骨格基準）
      // ----------------------------------------------------------
      {
        id: "lu-hand",
        title: "2. 手部骨格（LU7〜11）",
        viewBox: "0 0 600 520",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-lu2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="520" fill="#f8fafc" rx="12" />

          <!-- 手部輪郭（橈側・母指側） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 335,40 L 325,180 C 315,235 280,295 245,355 C 225,390 212,425 220,445
                     C 228,460 250,455 268,430 L 315,360 L 325,455 L 352,455 L 355,345
                     L 382,455 L 410,455 L 405,295 L 400,40" fill="url(#skin-grad-lu2)" />
          </g>

          <!-- 手部の骨格（橈骨・舟状骨・第1中手骨・基節骨・末節骨） -->
          <g stroke="#475569" stroke-width="1.6" fill="#ffffff" stroke-linecap="round" stroke-linejoin="round">
            <!-- 橈骨下端・橈骨茎状突起 -->
            <path d="M 365,60 L 358,195 C 355,212 345,222 336,222 C 330,222 332,205 338,185 L 348,60" fill="#f1f5f9" />
            <line x1="256" y1="208" x2="334" y2="208" stroke="#64748b" stroke-width="1" />
            <text x="252" y="212" font-size="10" font-weight="bold" fill="#475569" text-anchor="end" stroke="none">橈骨茎状突起</text>

            <!-- 舟状骨（1つのみ） -->
            <path d="M 332,232 C 318,236 312,256 320,270 C 328,280 344,274 348,256 C 350,242 342,228 332,232 Z" fill="#f1f5f9" />
            <line x1="256" y1="254" x2="318" y2="254" stroke="#64748b" stroke-width="1" />
            <text x="252" y="258" font-size="10" font-weight="bold" fill="#475569" text-anchor="end" stroke="none">舟状骨</text>

            <!-- 第1中手骨 -->
            <path d="M 308,282 C 298,290 282,320 272,344 C 268,354 278,360 286,352 C 298,334 312,304 316,292 C 318,284 312,280 308,282 Z" fill="#f1f5f9" />
            <line x1="238" y1="322" x2="282" y2="322" stroke="#64748b" stroke-width="1" />
            <text x="234" y="326" font-size="10" font-weight="bold" fill="#475569" text-anchor="end" stroke="none">第1中手骨</text>

            <!-- 母指 基節骨 -->
            <path d="M 268,358 C 262,366 250,390 244,404 C 242,412 252,416 258,408 C 266,396 274,376 278,364 C 278,358 272,354 268,358 Z" fill="#f1f5f9" />

            <!-- 母指 末節骨 -->
            <path d="M 240,414 C 234,422 228,434 230,442 C 234,446 244,442 248,432 C 252,424 248,412 240,414 Z" fill="#f1f5f9" />
            <line x1="196" y1="434" x2="232" y2="434" stroke="#64748b" stroke-width="1" />
            <text x="192" y="438" font-size="10" font-weight="bold" fill="#475569" text-anchor="end" stroke="none">母指末節骨</text>
          </g>

          <!-- 補助線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="250" y1="175" x2="395" y2="175" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 4" />
            <line x1="250" y1="194" x2="395" y2="194" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 4" />
            <line x1="250" y1="226" x2="395" y2="226" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <path d="M 342,140 L 338,175 L 336,194 L 328,226 L 284,322 L 230,432" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "LU-7",  num: 7,  x: 338, y: 175, badgeDx: 24,  badgeDy: -6 }, // 列欠
          { code: "LU-8",  num: 8,  x: 336, y: 194, badgeDx: 24,  badgeDy: 4  }, // 経渠
          { code: "LU-9",  num: 9,  x: 328, y: 226, badgeDx: 24,  badgeDy: 0  }, // 太淵（橈骨茎状突起と舟状骨の間）
          { code: "LU-10", num: 10, x: 284, y: 322, badgeDx: 24,  badgeDy: 0  }, // 魚際（第1中手骨中点の橈側）
          { code: "LU-11", num: 11, x: 230, y: 432, badgeDx: -22, badgeDy: 0  }  // 少商（母指末節骨橈側）
        ]
      }
    ]
  },

  // ============================================================
  // 手の陽明大腸経（LI1〜LI20）
  // ============================================================
  LI: {
    id: "LI",
    name: "手の陽明大腸経",
    shortName: "LI",
    regions: [
      // ----------------------------------------------------------
      // 1. 肩・上肢（LI5〜LI16）
      // ----------------------------------------------------------
      {
        id: "li-arm",
        title: "1. 肩・上肢（LI5〜16）",
        viewBox: "0 0 600 640",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-li1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="640" fill="#f8fafc" rx="12" />

          <!-- 肩後面〜右上肢後外側〜手背の輪郭 -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 165,45 L 220,75 C 265,88 320,95 365,120
                     C 395,138 405,175 400,220 L 395,285 L 408,365 L 412,475
                     L 432,535 C 436,545 428,552 422,544 L 408,510
                     L 415,568 C 416,578 406,578 404,568 L 396,522
                     L 396,575 C 396,585 386,585 385,575 L 382,522
                     L 372,568 C 370,576 360,574 362,564 L 368,515
                     L 352,546 C 346,554 338,548 344,538 L 366,475
                     L 358,365 L 348,285 L 338,195 L 285,220 L 165,220 Z" fill="url(#skin-grad-li1)" />
          </g>

          <!-- 肩甲骨・肩甲棘・肩峰・上腕骨頭の正確な描写と指示線 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <!-- 肩甲骨本体 -->
            <path d="M 225,115 L 315,105 L 288,215 C 282,222 272,220 266,210 L 225,115 Z" />
            <!-- 肩甲棘（肩甲骨上部を斜め外上方へ走る隆起） -->
            <path d="M 228,125 Q 275,118 325,102 L 332,110 Q 282,126 232,135 Z" fill="#e2e8f0" />
            <!-- 肩峰（肩甲棘の外側端が広がった部位） -->
            <path d="M 325,102 C 342,96 362,98 372,108 C 376,114 368,122 355,120 C 342,118 332,114 332,110 Z" fill="#cbd5e1" />
            <!-- 上腕骨頭（肩峰の下方・肩髃の目安） -->
            <path d="M 352,134 C 362,122 384,124 390,140 C 394,152 388,166 384,178 L 364,178 C 360,164 346,146 352,134 Z" fill="#e2e8f0" />
          </g>

          <!-- 肩周辺の骨名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="175" y1="168" x2="252" y2="168" />
            <text x="170" y="172" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲骨</text>

            <line x1="175" y1="126" x2="248" y2="126" />
            <text x="170" y="130" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲棘</text>

            <line x1="358" y1="106" x2="405" y2="78" />
            <text x="410" y="81" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">肩峰</text>

            <line x1="386" y1="146" x2="422" y2="146" />
            <text x="426" y="150" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">上腕骨頭</text>
          </g>

          <!-- 腕周辺の寸法表示（9寸・12寸）と補助線 -->
          <g fill="none" stroke-linecap="round">
            <!-- 基準横線：腋窩横紋、肘窩横紋（曲池）、手関節背側横紋（陽渓） -->
            <line x1="338" y1="180" x2="465" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="348" y1="285" x2="465" y2="285" stroke="#64748b" stroke-width="1.4" />
            <line x1="366" y1="475" x2="465" y2="475" stroke="#64748b" stroke-width="1.4" />

            <!-- 9寸（腋窩横紋〜肘窩横紋） -->
            <line x1="452" y1="180" x2="452" y2="285" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="180" x2="458" y2="180" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="285" x2="458" y2="285" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="236" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">9寸</text>

            <!-- 12寸（肘窩横紋〜手関節背側横紋） -->
            <line x1="452" y1="285" x2="452" y2="475" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="475" x2="458" y2="475" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="384" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">12寸</text>

            <!-- 経脈の走行線（前腕後外側・腕の右端側） -->
            <path d="M 326,95 L 374,124 L 386,204 L 386,250 L 386,268 L 386,285 L 392,317 L 395,333 L 397,349 L 400,396 L 402,428 L 404,475" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "LI5",  num: 5,  x: 404, y: 475, badgeDx: 24,  badgeDy: 0   }, // 陽渓（手関節背側横紋）
          { code: "LI6",  num: 6,  x: 402, y: 428, badgeDx: 24,  badgeDy: 0   }, // 偏歴（上方3寸）
          { code: "LI7",  num: 7,  x: 400, y: 396, badgeDx: -24, badgeDy: 0   }, // 温溜（上方5寸）
          { code: "LI8",  num: 8,  x: 397, y: 349, badgeDx: -24, badgeDy: 6   }, // 下廉（肘窩下方4寸）
          { code: "LI9",  num: 9,  x: 395, y: 333, badgeDx: 24,  badgeDy: 0   }, // 上廉（肘窩下方3寸）
          { code: "LI10", num: 10, x: 392, y: 317, badgeDx: -24, badgeDy: -4  }, // 手三里（肘窩下方2寸）
          { code: "LI11", num: 11, x: 386, y: 285, badgeDx: -24, badgeDy: 0   }, // 曲池（肘窩横紋）
          { code: "LI12", num: 12, x: 386, y: 268, badgeDx: 24,  badgeDy: 0   }, // 肘髎（外側上顆上縁）
          { code: "LI13", num: 13, x: 386, y: 250, badgeDx: -24, badgeDy: 0   }, // 手五里（肘窩上方3寸）
          { code: "LI14", num: 14, x: 386, y: 204, badgeDx: 24,  badgeDy: 0   }, // 臂臑（曲池上方7寸）
          { code: "LI15", num: 15, x: 374, y: 124, badgeDx: 24,  badgeDy: -6  }, // 肩髃（肩峰外縁前端）
          { code: "LI16", num: 16, x: 326, y: 95,  badgeDx: -20, badgeDy: -16 }  // 巨骨（鎖骨肩峰端と肩甲棘の間）
        ]
      },

      // ----------------------------------------------------------
      // 2. 手背・示指骨格（LI1〜LI4）
      // ----------------------------------------------------------
      {
        id: "li-hand",
        title: "2. 手背・示指（LI1〜4）",
        viewBox: "0 0 600 540",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-li2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="540" fill="#f8fafc" rx="12" />

          <!-- 左手背の輪郭（示指が右側、母指が右下方） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 190,40 L 185,180 C 175,230 165,295 162,360 L 160,440
                     C 160,455 178,455 182,440 L 195,365
                     L 202,465 C 204,480 222,480 224,465 L 232,360
                     L 246,485 C 248,500 268,500 270,485 L 275,350
                     L 295,465 C 298,480 320,480 322,465 L 318,310
                     L 360,365 C 370,378 388,365 378,348 L 325,245
                     L 305,160 L 295,40" fill="url(#skin-grad-li2)" />
          </g>

          <!-- 示指および第2中手骨の骨格描写 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <!-- 第2中手骨 -->
            <path d="M 275,185 C 272,195 282,275 288,295 C 292,302 304,300 304,290 C 300,268 292,195 288,185 C 286,178 277,178 275,185 Z" />
            <!-- 示指 基節骨 -->
            <path d="M 290,308 C 288,316 294,364 296,374 C 298,380 310,378 310,370 C 308,358 304,316 302,308 C 300,302 292,302 290,308 Z" />
            <!-- 示指 中節骨 -->
            <path d="M 297,384 C 296,390 299,422 301,428 C 303,433 313,432 313,425 C 312,418 310,390 309,384 C 307,380 298,380 297,384 Z" />
            <!-- 示指 末節骨 -->
            <path d="M 302,436 C 301,442 304,462 306,466 C 309,470 316,468 316,462 C 315,456 314,442 313,436 C 311,432 303,432 302,436 Z" />

            <!-- 参考：他指の骨（薄く描写） -->
            <path d="M 240,190 L 250,295 M 252,308 L 256,375 M 212,195 L 216,295 M 186,205 L 184,295" stroke="#cbd5e1" stroke-width="6" fill="none" />
          </g>

          <!-- 骨格名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="296" y1="238" x2="405" y2="238" />
            <text x="410" y="242" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">第二中手骨</text>

            <line x1="305" y1="342" x2="405" y2="342" />
            <text x="410" y="346" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">示指の基節骨</text>

            <line x1="308" y1="406" x2="405" y2="406" />
            <text x="410" y="410" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">示指の中節骨</text>

            <line x1="312" y1="452" x2="405" y2="452" />
            <text x="410" y="456" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">示指の末節骨</text>

            <!-- 経脈走行線 -->
            <path d="M 304,240 L 310,290 L 312,315 L 320,458" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "LI1", num: 1, x: 320, y: 458, badgeDx: 24, badgeDy: 8  }, // 商陽（示指末節骨橈側）
          { code: "LI2", num: 2, x: 312, y: 315, badgeDx: 24, badgeDy: 4  }, // 二間（第2中手指節関節橈側遠位）
          { code: "LI3", num: 3, x: 310, y: 290, badgeDx: 24, badgeDy: -6 }, // 三間（第2中手指節関節橈側近位）
          { code: "LI4", num: 4, x: 304, y: 240, badgeDx: 24, badgeDy: -8 }  // 合谷（第2中手骨中点橈側）
        ]
      }
    ]
  },

  // ============================================================
  // 手の少陰心経（HT-1〜HT-9）
  // ============================================================
  HT: {
    id: "HT",
    name: "手の少陰心経",
    shortName: "HT",
    regions: [
      {
        id: "ht-arm",
        title: "腋窩・上肢・手部（HT-1〜9）",
        viewBox: "0 0 600 620",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-ht" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="620" fill="#f8fafc" rx="12" />

          <!-- 腋窩・右上肢前面（前内側）〜手掌・小指の輪郭 -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 355,60 C 340,95 330,130 326,165
                     L 322,255 L 310,335 L 296,445 L 290,485
                     C 298,512 308,538 305,560 C 303,570 293,572 285,564
                     L 278,540 L 270,576 C 268,586 258,586 256,576
                     L 258,540 L 246,580 C 243,590 233,587 234,577
                     L 242,538 L 228,572 C 224,580 214,575 218,565
                     L 232,522 L 206,552 C 199,560 189,552 195,542
                     L 238,472 L 252,335 L 262,245 L 260,165
                     C 256,115 275,75 315,55" fill="url(#skin-grad-ht)" />

            <!-- 腋窩の目安線 -->
            <path d="M 318,145 Q 328,158 326,175" stroke="#64748b" stroke-width="1.5" />
            <text x="342" y="148" font-size="10" font-weight="bold" fill="#475569" stroke="none">腋窩</text>

            <!-- 肘窩横紋・手関節掌側横紋 -->
            <line x1="258" y1="275" x2="318" y2="275" stroke="#64748b" stroke-width="1.4" />
            <line x1="238" y1="472" x2="290" y2="472" stroke="#64748b" stroke-width="1.4" />
          </g>

          <!-- 腕の寸法表示（9寸・12寸）と補助線 -->
          <g fill="none" stroke-linecap="round">
            <!-- 基準横線：腋窩中央、肘窩横紋、手関節掌側横紋 -->
            <line x1="190" y1="155" x2="326" y2="155" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="190" y1="275" x2="318" y2="275" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="190" y1="472" x2="290" y2="472" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" />

            <!-- 9寸（腋窩〜肘窩横紋） -->
            <line x1="205" y1="155" x2="205" y2="275" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="155" x2="211" y2="155" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="275" x2="211" y2="275" stroke="#475569" stroke-width="1.4" />
            <text x="194" y="219" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">9寸</text>

            <!-- 12寸（肘窩横紋〜手関節掌側横紋） -->
            <line x1="205" y1="275" x2="205" y2="472" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="472" x2="211" y2="472" stroke="#475569" stroke-width="1.4" />
            <text x="194" y="378" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">12寸</text>

            <!-- 経脈の走行線（腕の前内側：極泉→青霊→少海→霊道→通里→陰郄→神門→少府→少衝） -->
            <path d="M 326,155 L 322,235 L 318,275 L 296,442 L 294,452 L 292,462 L 290,472 L 274,526 L 292,556" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "HT-1", num: 1, x: 326, y: 155, badgeDx: 24, badgeDy: 0   }, // 極泉（腋窩中央）
          { code: "HT-2", num: 2, x: 322, y: 235, badgeDx: 24, badgeDy: 0   }, // 青霊（肘窩横紋上方3寸）
          { code: "HT-3", num: 3, x: 318, y: 275, badgeDx: 24, badgeDy: 0   }, // 少海（肘窩横紋と同じ高さ・内側上顆前縁）
          { code: "HT-4", num: 4, x: 296, y: 442, badgeDx: 26, badgeDy: -14 }, // 霊道（手関節掌側横紋上方1寸5分）
          { code: "HT-5", num: 5, x: 294, y: 452, badgeDx: 26, badgeDy: -4  }, // 通里（上方1寸）
          { code: "HT-6", num: 6, x: 292, y: 462, badgeDx: 26, badgeDy: 6   }, // 陰郄（上方5分）
          { code: "HT-7", num: 7, x: 290, y: 472, badgeDx: 26, badgeDy: 16  }, // 神門（手関節掌側横紋上）
          { code: "HT-8", num: 8, x: 274, y: 526, badgeDx: 24, badgeDy: 0   }, // 少府（第4・第5中手骨間）
          { code: "HT-9", num: 9, x: 292, y: 556, badgeDx: 24, badgeDy: 8   }  // 少衝（小指末節骨橈側）
        ]
      }
    ]
  },

  // ============================================================
  // 手の厥陰心包経（PC1〜PC9）
  // ============================================================
  PC: {
    id: "PC",
    name: "手の厥陰心包経",
    shortName: "PC",
    regions: [
      {
        id: "pc-arm",
        title: "腋窩・上肢・手部（PC1〜9）",
        viewBox: "0 0 600 620",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-pc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="620" fill="#f8fafc" rx="12" />

          <!-- 腋窩・右上肢前面〜手掌・中指＋右胸部（簡易）の輪郭 -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 435,60 L 435,245 L 326,245 C 326,210 326,180 326,165
                     L 322,255 L 310,335 L 296,445 L 290,485
                     C 298,512 308,538 305,560 C 303,570 293,572 285,564
                     L 278,540 L 270,576 C 268,586 258,586 256,576
                     L 258,540 L 246,580 C 243,590 233,587 234,577
                     L 242,538 L 228,572 C 224,580 214,575 218,565
                     L 232,522 L 206,552 C 199,560 189,552 195,542
                     L 238,472 L 252,335 L 262,245 L 260,165
                     C 256,115 275,75 315,55" fill="url(#skin-grad-pc)" />

            <!-- 右胸部の肋骨（簡易）と第4肋間・乳頭 -->
            <path d="M 342,162 Q 388,172 435,165" stroke="#cbd5e1" stroke-width="2" />
            <path d="M 340,190 Q 388,200 435,193" stroke="#94a3b8" stroke-width="2.2" />
            <path d="M 340,218 Q 388,228 435,221" stroke="#94a3b8" stroke-width="2.2" />
            <text x="380" y="186" font-size="9.5" font-weight="bold" fill="#0f766e" text-anchor="middle" stroke="none">第4肋間</text>

            <!-- 乳頭（第4肋間の指標） -->
            <circle cx="395" cy="204" r="5" fill="#fdf0e6" stroke="#b45309" stroke-width="1.2" opacity="0.85" />
            <circle cx="395" cy="204" r="1.8" fill="#b45309" opacity="0.85" />
            <text x="405" y="208" font-size="10" font-weight="bold" fill="#475569" stroke="none">乳頭</text>

            <!-- 腋窩横紋前端・肘窩横紋・手関節掌側横紋 -->
            <line x1="260" y1="165" x2="326" y2="165" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="258" y1="275" x2="318" y2="275" stroke="#64748b" stroke-width="1.4" />
            <line x1="238" y1="472" x2="290" y2="472" stroke="#64748b" stroke-width="1.4" />
          </g>

          <!-- 2つの腱の間を示す補助線（大陵から曲沢へ向かう） -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="264" y1="472" x2="296" y2="275" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2" />
            <line x1="283" y1="355" x2="342" y2="340" stroke="#d97706" stroke-width="1" />
            <text x="346" y="344" font-size="10" font-weight="bold" fill="#b45309" text-anchor="start" stroke="none">長掌筋腱と橈側手根屈筋腱の間</text>
          </g>

          <!-- 腕の寸法表示（9寸・12寸）と補助線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="190" y1="165" x2="260" y2="165" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="190" y1="275" x2="258" y2="275" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="190" y1="472" x2="238" y2="472" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" />

            <!-- 9寸（腋窩横紋前端〜肘窩横紋） -->
            <line x1="205" y1="165" x2="205" y2="275" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="165" x2="211" y2="165" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="275" x2="211" y2="275" stroke="#475569" stroke-width="1.4" />
            <text x="194" y="224" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">9寸</text>

            <!-- 12寸（肘窩横紋〜手関節掌側横紋） -->
            <line x1="205" y1="275" x2="205" y2="472" stroke="#475569" stroke-width="1.4" />
            <line x1="199" y1="472" x2="211" y2="472" stroke="#475569" stroke-width="1.4" />
            <text x="194" y="378" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">12寸</text>

            <!-- 経脈の走行線（天泉→曲沢→郄門→間使→内関→大陵→労宮→中衝） -->
            <path d="M 302,192 L 296,275 L 277,390 L 272,422 L 269,440 L 264,472 L 252,518 L 240,582" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "PC1", num: 1, x: 356, y: 204, badgeDx: 0,   badgeDy: -18 }, // 天池（第4肋間・乳頭の外方）
          { code: "PC2", num: 2, x: 302, y: 192, badgeDx: 22,  badgeDy: -6  }, // 天泉（腋窩横紋前端下方2寸）
          { code: "PC3", num: 3, x: 296, y: 275, badgeDx: 24,  badgeDy: 0   }, // 曲沢（肘窩横紋上・上腕二頭筋腱内方）
          { code: "PC4", num: 4, x: 277, y: 390, badgeDx: 24,  badgeDy: -12 }, // 郄門（手関節掌側横紋上方5寸）
          { code: "PC5", num: 5, x: 272, y: 422, badgeDx: 24,  badgeDy: -4  }, // 間使（上方3寸）
          { code: "PC6", num: 6, x: 269, y: 440, badgeDx: 24,  badgeDy: 6   }, // 内関（上方2寸）
          { code: "PC7", num: 7, x: 264, y: 472, badgeDx: 24,  badgeDy: 14  }, // 大陵（手関節掌側横紋上）
          { code: "PC8", num: 8, x: 252, y: 518, badgeDx: -24, badgeDy: 0   }, // 労宮（第2・第3中手骨間）
          { code: "PC9", num: 9, x: 240, y: 582, badgeDx: 22,  badgeDy: 8   }  // 中衝（中指先端中央）
        ]
      }
    ]
  },

  // ============================================================
  // 手の少陽三焦経（腕部分：TE1〜TE15）
  // ============================================================
  TE: {
    id: "TE",
    name: "手の少陽三焦経",
    shortName: "TE",
    regions: [
      {
        id: "te-arm",
        title: "肩・上肢・手背（TE1〜15）",
        viewBox: "0 0 600 640",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-te" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="640" fill="#f8fafc" rx="12" />

          <!-- 肩後面〜右上肢後外側〜手背の輪郭（大腸経イラストを流用） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 165,45 L 220,75 C 265,88 320,95 365,120
                     C 395,138 405,175 400,220 L 395,285 L 408,365 L 412,475
                     L 432,535 C 436,545 428,552 422,544 L 408,510
                     L 415,568 C 416,578 406,578 404,568 L 396,522
                     L 396,575 C 396,585 386,585 385,575 L 382,522
                     L 372,568 C 370,576 360,574 362,564 L 368,515
                     L 352,546 C 346,554 338,548 344,538 L 366,475
                     L 358,365 L 348,285 L 338,195 L 285,220 L 165,220 Z" fill="url(#skin-grad-te)" />
          </g>

          <!-- 肩甲骨・肩甲棘・肩峰・上腕骨頭・肘頭 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 225,115 L 315,105 L 288,215 C 282,222 272,220 266,210 L 225,115 Z" />
            <path d="M 228,125 Q 275,118 325,102 L 332,110 Q 282,126 232,135 Z" fill="#e2e8f0" />
            <path d="M 325,102 C 342,96 362,98 372,108 C 376,114 368,122 355,120 C 342,118 332,114 332,110 Z" fill="#cbd5e1" />
            <path d="M 352,134 C 362,122 384,124 390,140 C 394,152 388,166 384,178 L 364,178 C 360,164 346,146 352,134 Z" fill="#e2e8f0" />
            <!-- 肘頭（肘関節後面の隆起） -->
            <path d="M 355,295 C 355,286 373,286 373,295 C 373,308 369,314 364,314 C 359,314 355,308 355,295 Z" fill="#e2e8f0" />
          </g>

          <!-- 骨名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="175" y1="168" x2="252" y2="168" />
            <text x="170" y="172" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲骨</text>

            <line x1="175" y1="126" x2="248" y2="126" />
            <text x="170" y="130" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲棘</text>

            <line x1="358" y1="106" x2="405" y2="78" />
            <text x="410" y="81" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">肩峰</text>

            <line x1="386" y1="146" x2="422" y2="146" />
            <text x="426" y="150" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">上腕骨頭</text>

            <line x1="315" y1="302" x2="355" y2="302" />
            <text x="310" y="306" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肘頭</text>
          </g>

          <!-- 腕周辺の寸法表示（9寸・12寸）と経脈走行線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="338" y1="180" x2="465" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="348" y1="285" x2="465" y2="285" stroke="#64748b" stroke-width="1.4" />
            <line x1="366" y1="475" x2="465" y2="475" stroke="#64748b" stroke-width="1.4" />

            <!-- 9寸 -->
            <line x1="452" y1="180" x2="452" y2="285" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="180" x2="458" y2="180" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="285" x2="458" y2="285" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="236" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">9寸</text>

            <!-- 12寸 -->
            <line x1="452" y1="285" x2="452" y2="475" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="475" x2="458" y2="475" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="384" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">12寸</text>

            <!-- 経脈の走行線（TE15〜TE1） -->
            <path d="M 245,100 L 374,122 L 368,162 L 366,224 L 366,264 L 364,278 L 372,362 L 376,408 L 382,424 L 380,442 L 382,475 L 372,506 L 368,526 L 368,562" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "TE1",  num: 1,  x: 368, y: 562, badgeDx: -22, badgeDy: 8   }, // 関衝（薬指末節骨尺側）
          { code: "TE2",  num: 2,  x: 368, y: 526, badgeDx: -22, badgeDy: 0   }, // 液門（薬指と小指の間）
          { code: "TE3",  num: 3,  x: 372, y: 506, badgeDx: -22, badgeDy: -6  }, // 中渚（第4・第5中手骨間）
          { code: "TE4",  num: 4,  x: 382, y: 475, badgeDx: 24,  badgeDy: 0   }, // 陽池（手関節背側横紋上）
          { code: "TE5",  num: 5,  x: 380, y: 442, badgeDx: -24, badgeDy: 0   }, // 外関（上方2寸）
          { code: "TE6",  num: 6,  x: 382, y: 424, badgeDx: 24,  badgeDy: 0   }, // 支溝（上方3寸）
          { code: "TE7",  num: 7,  x: 372, y: 424, badgeDx: -24, badgeDy: 0   }, // 会宗（尺骨橈側縁・上方3寸）
          { code: "TE8",  num: 8,  x: 376, y: 408, badgeDx: -24, badgeDy: -4  }, // 三陽絡（上方4寸）
          { code: "TE9",  num: 9,  x: 372, y: 362, badgeDx: -24, badgeDy: 0   }, // 四瀆（肘頭下方5寸）
          { code: "TE10", num: 10, x: 364, y: 278, badgeDx: -24, badgeDy: 0   }, // 天井（肘頭上方1寸）
          { code: "TE11", num: 11, x: 366, y: 264, badgeDx: 24,  badgeDy: -4  }, // 清冷淵（肘頭上方2寸）
          { code: "TE12", num: 12, x: 366, y: 224, badgeDx: -24, badgeDy: 0   }, // 消濼（肘頭上方5寸）
          { code: "TE13", num: 13, x: 368, y: 162, badgeDx: -24, badgeDy: 0   }, // 臑会（肩峰角下方3寸）
          { code: "TE14", num: 14, x: 374, y: 122, badgeDx: 24,  badgeDy: -6  }, // 肩髎（肩峰角と上腕骨大結節の間）
          { code: "TE15", num: 15, x: 245, y: 100, badgeDx: 0,   badgeDy: -18 }  // 天髎（肩甲骨上角上方陥凹部）
        ]
      }
    ]
  },

  // ============================================================
  // 手の太陽小腸経（腕部分：SI1〜SI15）
  // ============================================================
  SI: {
    id: "SI",
    name: "手の太陽小腸経",
    shortName: "SI",
    regions: [
      {
        id: "si-arm",
        title: "肩・上肢・手背（SI1〜15）",
        viewBox: "0 0 600 640",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-si" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="640" fill="#f8fafc" rx="12" />

          <!-- 肩後面〜右上肢後外側〜手背の輪郭（大腸経イラストを流用） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 165,45 L 220,75 C 265,88 320,95 365,120
                     C 395,138 405,175 400,220 L 395,285 L 408,365 L 412,475
                     L 432,535 C 436,545 428,552 422,544 L 408,510
                     L 415,568 C 416,578 406,578 404,568 L 396,522
                     L 396,575 C 396,585 386,585 385,575 L 382,522
                     L 372,568 C 370,576 360,574 362,564 L 368,515
                     L 352,546 C 346,554 338,548 344,538 L 366,475
                     L 358,365 L 348,285 L 338,195 L 285,220 L 165,220 Z" fill="url(#skin-grad-si)" />
          </g>

          <!-- 肩甲骨・肩甲棘・肩峰・上腕骨頭・肘頭 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 225,115 L 315,105 L 288,215 C 282,222 272,220 266,210 L 225,115 Z" />
            <path d="M 228,125 Q 275,118 325,102 L 332,110 Q 282,126 232,135 Z" fill="#e2e8f0" />
            <path d="M 325,102 C 342,96 362,98 372,108 C 376,114 368,122 355,120 C 342,118 332,114 332,110 Z" fill="#cbd5e1" />
            <path d="M 352,134 C 362,122 384,124 390,140 C 394,152 388,166 384,178 L 364,178 C 360,164 346,146 352,134 Z" fill="#e2e8f0" />
            <!-- 肘頭 -->
            <path d="M 355,295 C 355,286 373,286 373,295 C 373,308 369,314 364,314 C 359,314 355,308 355,295 Z" fill="#e2e8f0" />
          </g>

          <!-- 骨名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="175" y1="168" x2="252" y2="168" />
            <text x="170" y="172" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲骨</text>

            <line x1="175" y1="126" x2="248" y2="126" />
            <text x="170" y="130" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">肩甲棘</text>

            <line x1="358" y1="106" x2="405" y2="78" />
            <text x="410" y="81" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">肩峰</text>

            <line x1="386" y1="146" x2="422" y2="146" />
            <text x="426" y="150" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">上腕骨頭</text>

            <line x1="373" y1="302" x2="412" y2="302" />
            <text x="416" y="306" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">肘頭</text>
          </g>

          <!-- 腕周辺の寸法表示（9寸・12寸）と経脈走行線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="338" y1="180" x2="465" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="348" y1="285" x2="465" y2="285" stroke="#64748b" stroke-width="1.4" />
            <line x1="366" y1="475" x2="465" y2="475" stroke="#64748b" stroke-width="1.4" />

            <!-- 9寸 -->
            <line x1="452" y1="180" x2="452" y2="285" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="180" x2="458" y2="180" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="285" x2="458" y2="285" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="236" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">9寸</text>

            <!-- 12寸 -->
            <line x1="452" y1="285" x2="452" y2="475" stroke="#475569" stroke-width="1.4" />
            <line x1="446" y1="475" x2="458" y2="475" stroke="#475569" stroke-width="1.4" />
            <text x="464" y="384" font-size="11" font-weight="bold" fill="#334155" text-anchor="start">12寸</text>

            <!-- 経脈の走行線（SI1〜SI15） -->
            <path d="M 342,544 L 350,522 L 352,508 L 358,492 L 364,475 L 362,458 L 363,396 L 348,295 L 332,168 L 312,124 L 278,156 L 280,112 L 236,116 L 205,82 L 185,58" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "SI1",  num: 1,  x: 342, y: 544, badgeDx: -22, badgeDy: 8   }, // 少沢（小指末節骨尺側）
          { code: "SI2",  num: 2,  x: 350, y: 522, badgeDx: -22, badgeDy: 2   }, // 前谷（第5中手指節関節尺側遠位）
          { code: "SI3",  num: 3,  x: 352, y: 508, badgeDx: -22, badgeDy: -4  }, // 後渓（第5中手指節関節尺側近位）
          { code: "SI4",  num: 4,  x: 358, y: 492, badgeDx: -22, badgeDy: -6  }, // 腕骨（第5中手骨底部と三角骨の間）
          { code: "SI5",  num: 5,  x: 364, y: 475, badgeDx: -22, badgeDy: -6  }, // 陽谷（三角骨と尺骨茎状突起の間）
          { code: "SI6",  num: 6,  x: 362, y: 458, badgeDx: -22, badgeDy: -6  }, // 養老（尺骨頭橈側・上方1寸）
          { code: "SI7",  num: 7,  x: 363, y: 396, badgeDx: -24, badgeDy: 0   }, // 支正（尺骨内縁・上方5寸）
          { code: "SI8",  num: 8,  x: 348, y: 295, badgeDx: -24, badgeDy: 0   }, // 小海（肘頭と上腕骨内側上顆の間）
          { code: "SI9",  num: 9,  x: 332, y: 168, badgeDx: 22,  badgeDy: 8   }, // 肩貞（肩関節後下方）
          { code: "SI10", num: 10, x: 312, y: 124, badgeDx: 22,  badgeDy: -6  }, // 臑兪（肩甲棘下方陥凹部）
          { code: "SI11", num: 11, x: 278, y: 156, badgeDx: 0,   badgeDy: 20  }, // 天宗（肩甲棘中点と下角を結ぶ線上）
          { code: "SI12", num: 12, x: 280, y: 112, badgeDx: 0,   badgeDy: -18 }, // 秉風（棘上窩・肩甲棘中点上方）
          { code: "SI13", num: 13, x: 236, y: 116, badgeDx: -22, badgeDy: -8  }, // 曲垣（肩甲棘内端上方陥凹部）
          { code: "SI14", num: 14, x: 205, y: 82,  badgeDx: 20,  badgeDy: -12 }, // 肩外兪（第1胸椎棘突起下縁・外方3寸）
          { code: "SI15", num: 15, x: 185, y: 58,  badgeDx: -20, badgeDy: -12 }  // 肩中兪（第7頸椎棘突起下縁・外方2寸）
        ]
      }
    ]
  },

  // ============================================================
  // 足の太陰脾経（足部：SP1〜SP5）
  // ============================================================
  SP: {
    id: "SP",
    name: "足の太陰脾経",
    shortName: "SP",
    regions: [
      {
        id: "sp-foot",
        title: "足部（SP1〜5）",
        viewBox: "0 0 600 460",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-sp" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="460" fill="#f8fafc" rx="12" />

          <!-- 足部内側面の輪郭（左向き：足趾が左、踵が右） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 380,60 L 380,145 C 365,180 310,220 245,255
                     C 195,282 145,305 105,320 C 82,328 78,348 92,360
                     C 108,372 155,368 205,352 C 265,332 325,315 395,318
                     C 445,320 495,318 518,285 C 535,260 530,215 510,175
                     C 495,145 485,110 485,60" fill="url(#skin-grad-sp)" />
          </g>

          <!-- 足部骨格（8つの骨・部位） -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <!-- 1. 母指末節骨 -->
            <path d="M 98,334 C 94,340 98,350 112,350 C 122,350 128,346 128,338 C 128,332 106,330 98,334 Z" />
            <!-- 2. 母指基節骨 -->
            <path d="M 134,335 C 134,344 138,348 152,346 C 166,344 176,340 176,332 C 176,326 142,328 134,335 Z" />
            <!-- 3. 第一中足骨 -->
            <path d="M 184,328 C 184,336 192,338 208,332 C 235,322 268,308 282,296 C 288,288 280,276 268,280 C 245,292 208,312 184,328 Z" />
            <!-- 4. 楔状骨 -->
            <path d="M 292,265 C 286,274 290,292 304,292 C 316,292 324,276 320,262 C 316,254 298,256 292,265 Z" />
            <!-- 5. 舟状骨 -->
            <path d="M 332,238 C 324,250 326,274 340,278 C 354,280 364,262 360,242 C 356,230 340,228 332,238 Z" />
            <!-- 6. 距骨 -->
            <path d="M 375,198 C 364,212 368,236 388,242 C 414,248 446,238 456,218 C 462,204 445,186 420,186 C 398,186 384,190 375,198 Z" />
            <!-- 7. 踵骨 -->
            <path d="M 372,256 C 366,274 378,298 412,302 C 458,306 496,292 504,264 C 510,242 492,226 462,232 C 430,240 385,244 372,256 Z" />
            <!-- 8. 内果（脛骨下端内側） -->
            <path d="M 392,105 L 395,158 C 395,174 408,184 426,184 C 446,184 456,168 454,146 L 450,105" fill="#e2e8f0" />
          </g>

          <!-- 骨名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="112" y1="350" x2="112" y2="395" />
            <text x="112" y="408" font-size="10" font-weight="bold" fill="#334155" text-anchor="middle" stroke="none">母指末節骨</text>

            <line x1="158" y1="346" x2="185" y2="395" />
            <text x="188" y="408" font-size="10" font-weight="bold" fill="#334155" text-anchor="middle" stroke="none">母指基節骨</text>

            <line x1="235" y1="312" x2="265" y2="395" />
            <text x="272" y="408" font-size="10" font-weight="bold" fill="#334155" text-anchor="middle" stroke="none">第一中足骨</text>

            <line x1="306" y1="262" x2="275" y2="178" />
            <text x="272" y="172" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">楔状骨</text>

            <line x1="344" y1="236" x2="322" y2="148" />
            <text x="318" y="142" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">舟状骨</text>

            <line x1="426" y1="145" x2="485" y2="115" />
            <text x="490" y="118" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">内果</text>

            <line x1="435" y1="205" x2="515" y2="195" />
            <text x="520" y="199" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">距骨</text>

            <line x1="468" y1="272" x2="525" y2="285" />
            <text x="530" y="289" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">踵骨</text>

            <!-- 経脈の走行線（SP1〜SP5） -->
            <path d="M 112,344 L 158,342 L 196,332 L 278,294 L 392,215" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "SP1", num: 1, x: 112, y: 344, badgeDx: -16, badgeDy: -18 }, // 隠白（第1指末節骨内側）
          { code: "SP2", num: 2, x: 158, y: 342, badgeDx: -6,  badgeDy: -20 }, // 大都（第1中足指節関節遠位陥凹部）
          { code: "SP3", num: 3, x: 196, y: 332, badgeDx: -6,  badgeDy: -20 }, // 太白（第1中足指節関節近位陥凹部）
          { code: "SP4", num: 4, x: 278, y: 294, badgeDx: -12, badgeDy: -20 }, // 公孫（第1中足骨底前下方）
          { code: "SP5", num: 5, x: 392, y: 215, badgeDx: -18, badgeDy: -16 }  // 商丘（内果の前下方、舟状骨粗面と内果尖の中央陥凹部）
        ]
      }
    ]
  },

  // ============================================================
  // 足の厥陰肝経（足部・下腿部：LR1〜LR8）
  // ============================================================
  LR: {
    id: "LR",
    name: "足の厥陰肝経",
    shortName: "LR",
    regions: [
      // ----------------------------------------------------------
      // 1. 足部（LR1〜LR4）
      // ----------------------------------------------------------
      {
        id: "lr-foot",
        title: "1. 足部（LR1〜4）",
        viewBox: "0 0 600 480",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-lr1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="480" fill="#f8fafc" rx="12" />

          <!-- 右足背の輪郭（第1指が右側、第5指が左側） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 240,35 C 240,105 238,175 230,235 C 220,300 215,370 220,420
                     C 223,435 235,438 242,425 L 248,385
                     L 252,435 C 254,448 268,448 270,435 L 274,382
                     L 282,440 C 284,452 298,452 300,440 L 302,380
                     L 314,442 C 316,454 332,454 334,442 L 332,375
                     L 350,438 C 354,454 380,450 382,428
                     C 386,375 385,305 375,240 C 365,175 360,105 360,35 Z" fill="url(#skin-grad-lr1)" />

            <!-- 足部骨格（第1・2中足骨のみ） -->
            <g stroke="#64748b" stroke-width="1.3" fill="#f1f5f9">
              <!-- 第1中足骨（第1中足骨底を含む） -->
              <path d="M 332,208 C 330,218 336,285 340,302 C 344,310 358,308 358,298 C 356,280 352,218 348,208 C 345,200 334,200 332,208 Z" />
              <!-- 第2中足骨（第2中足骨底を含む） -->
              <path d="M 308,202 C 306,212 310,288 312,305 C 314,312 326,312 326,304 C 324,286 322,212 320,202 C 318,195 310,195 308,202 Z" />
            </g>

            <!-- 前脛骨筋腱 -->
            <path d="M 315,105 L 336,195" stroke="#d97706" stroke-width="4.5" opacity="0.7" />
            <!-- 足背動脈 -->
            <path d="M 326,205 L 326,315" stroke="#ef4444" stroke-width="3" opacity="0.6" />
          </g>

          <!-- 名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="205" y1="145" x2="322" y2="145" />
            <text x="200" y="149" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">前脛骨筋腱</text>

            <line x1="342" y1="210" x2="430" y2="210" />
            <text x="435" y="214" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">第1・2中足骨底</text>

            <line x1="205" y1="265" x2="324" y2="265" />
            <text x="200" y="269" font-size="10" font-weight="bold" fill="#b91c1c" text-anchor="end" stroke="none">足背動脈</text>

            <!-- 経脈走行線 -->
            <path d="M 358,422 L 338,374 L 334,222 L 344,162" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "LR1", num: 1, x: 358, y: 422, badgeDx: 24, badgeDy: 6   }, // 大敦（第1指末節骨外側・母指先端）
          { code: "LR2", num: 2, x: 338, y: 374, badgeDx: 24, badgeDy: 0   }, // 行間（第1・第2指間みずかき近位・指の付け根）
          { code: "LR3", num: 3, x: 334, y: 222, badgeDx: 24, badgeDy: 0   }, // 太衝（第1・第2中足骨底接合部遠位）
          { code: "LR4", num: 4, x: 344, y: 162, badgeDx: 24, badgeDy: -4  }  // 中封（前脛骨筋腱内側の陥凹部）
        ]
      },

      // ----------------------------------------------------------
      // 2. 下腿部・曲泉（LR4〜LR8）
      // ----------------------------------------------------------
      {
        id: "lr-leg",
        title: "2. 下腿・曲泉（LR4〜8）",
        viewBox: "0 0 600 580",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-lr2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="580" fill="#f8fafc" rx="12" />

          <!-- 下腿内側面（足先が左向き） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 235,30 C 240,65 250,95 252,135 C 254,195 255,280 250,360
                     C 246,415 242,455 215,485 C 190,505 162,515 155,528
                     C 152,538 168,544 195,542 C 235,538 285,538 318,528
                     C 338,522 342,502 332,482 C 318,455 322,400 335,335
                     C 350,260 362,190 362,125 C 362,85 368,55 372,30" fill="url(#skin-grad-lr2)" />
          </g>

          <!-- 大腿骨・脛骨の骨格描写 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <!-- 大腿骨（遠位端） -->
            <path d="M 272,35 L 274,72 C 274,84 282,92 296,92 C 312,92 322,84 322,72 L 322,35" />
            <!-- 脛骨（近位端・脛骨内側顆・脛骨骨幹・内果） -->
            <path d="M 270,104 C 266,112 272,128 280,145 L 284,455 C 284,475 288,492 296,492 C 304,492 308,478 308,460 L 304,145 C 312,128 322,114 318,104 C 312,98 276,98 270,104 Z" />
          </g>

          <!-- 骨名称・解剖学的目印と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <!-- 大腿骨 -->
            <line x1="215" y1="58" x2="274" y2="58" />
            <text x="210" y="62" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">大腿骨</text>

            <!-- 脛骨 -->
            <line x1="215" y1="210" x2="282" y2="210" />
            <text x="210" y="214" font-size="10" font-weight="bold" fill="#334155" text-anchor="end" stroke="none">脛骨</text>

            <!-- 脛骨内側面の中央線（点線） -->
            <line x1="294" y1="145" x2="294" y2="440" stroke="#b45309" stroke-width="2" stroke-dasharray="4 4" />
            <line x1="296" y1="265" x2="385" y2="265" stroke="#b45309" stroke-width="1" />
            <text x="390" y="269" font-size="10" font-weight="bold" fill="#92400e" text-anchor="start" stroke="none">脛骨内側面の中央線</text>

            <!-- 脛骨内側顆下縁 -->
            <line x1="308" y1="138" x2="385" y2="138" stroke="#64748b" stroke-width="1" />
            <text x="390" y="142" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">脛骨内側顆下縁</text>

            <!-- 内果尖高さ -->
            <line x1="235" y1="480" x2="385" y2="480" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="390" y="484" font-size="10" font-weight="bold" fill="#475569" text-anchor="start" stroke="none">内果尖</text>

            <!-- 寸尺：13寸（内果尖〜脛骨内側顆下縁） -->
            <line x1="168" y1="138" x2="168" y2="480" stroke="#475569" stroke-width="1.4" />
            <line x1="162" y1="138" x2="174" y2="138" stroke="#475569" stroke-width="1.4" />
            <line x1="162" y1="480" x2="174" y2="480" stroke="#475569" stroke-width="1.4" />
            <text x="158" y="314" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">13寸</text>
          </g>
        `,
        points: [
          { code: "LR4", num: 4, x: 266, y: 480, badgeDx: -22, badgeDy: 10  }, // 中封（内果尖前方）
          { code: "LR5", num: 5, x: 294, y: 348, badgeDx: 24,  badgeDy: 0   }, // 蠡溝（内果尖上方5寸・脛骨内側面中央）
          { code: "LR6", num: 6, x: 294, y: 296, badgeDx: 24,  badgeDy: 0   }, // 中都（内果尖上方7寸・脛骨内側面中央）
          { code: "LR7", num: 7, x: 316, y: 146, badgeDx: 24,  badgeDy: 8   }, // 膝関（脛骨内側顆下方）
          { code: "LR8", num: 8, x: 314, y: 98,  badgeDx: 24,  badgeDy: -6  }  // 曲泉（大腿骨と脛骨の間）
        ]
      }
    ]
  },

  // ============================================================
  // 足の太陽膀胱経（下肢後面・足部外側面：BL36〜40, BL55〜67）
  // ============================================================
  BL: {
    id: "BL",
    name: "足の太陽膀胱経",
    shortName: "BL",
    regions: [
      // ----------------------------------------------------------
      // 1. 下肢後面（BL36〜40, BL55〜61）
      // ----------------------------------------------------------
      {
        id: "bl-leg",
        title: "1. 下肢後面（BL36〜40, 55〜61）",
        viewBox: "0 0 600 600",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-bl1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill="#f8fafc" rx="12" />

          <!-- 右下肢後面（殿溝〜大腿〜膝窩〜下腿〜踵部） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 225,25 C 210,55 210,95 225,120
                     L 232,205 L 242,285 L 238,365 L 265,465
                     L 270,520 C 266,540 272,562 292,562
                     C 312,562 325,545 330,535 L 352,535
                     C 356,522 342,510 330,505 L 332,445
                     L 348,355 L 345,285 L 355,195 L 365,95 L 365,25" fill="url(#skin-grad-bl1)" />

            <!-- 殿溝・膝窩横紋・外果 -->
            <path d="M 225,120 Q 275,128 315,115" stroke="#475569" stroke-width="1.6" />
            <line x1="242" y1="285" x2="345" y2="285" stroke="#64748b" stroke-width="1.4" />
            <circle cx="318" cy="520" r="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" />
          </g>

          <!-- 寸尺・補助線 -->
          <g fill="none" stroke-linecap="round">
            <line x1="225" y1="120" x2="465" y2="120" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="470" y="124" font-size="10" fill="#475569">殿溝</text>

            <line x1="242" y1="285" x2="465" y2="285" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="470" y="289" font-size="10" fill="#475569">膝窩</text>

            <line x1="270" y1="520" x2="465" y2="520" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="470" y="524" font-size="10" fill="#475569">外果尖</text>

            <!-- 14寸（殿溝〜膝窩） -->
            <line x1="415" y1="120" x2="415" y2="285" stroke="#475569" stroke-width="1.2" />
            <text x="422" y="206" font-size="10" font-weight="bold" fill="#334155">14寸</text>

            <!-- 16寸（膝窩〜外果尖） -->
            <line x1="445" y1="285" x2="445" y2="520" stroke="#475569" stroke-width="1.2" />
            <text x="452" y="406" font-size="10" font-weight="bold" fill="#334155">16寸</text>

            <!-- 経脈走行線 -->
            <path d="M 270,120 L 270,185 L 285,285 L 285,315 L 285,358 L 285,398 L 302,428 L 302,478 L 295,520 L 292,548" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
            <path d="M 325,268 L 325,285" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "BL36", num: 36, x: 270, y: 120, badgeDx: -24, badgeDy: 0   }, // 承扶
          { code: "BL37", num: 37, x: 270, y: 185, badgeDx: -24, badgeDy: 0   }, // 殷門
          { code: "BL38", num: 38, x: 325, y: 268, badgeDx: 24,  badgeDy: -6  }, // 浮郄
          { code: "BL39", num: 39, x: 325, y: 285, badgeDx: 24,  badgeDy: 8   }, // 委陽
          { code: "BL40", num: 40, x: 285, y: 285, badgeDx: -24, badgeDy: 0   }, // 委中
          { code: "BL55", num: 55, x: 285, y: 315, badgeDx: -24, badgeDy: 0   }, // 合陽
          { code: "BL56", num: 56, x: 285, y: 358, badgeDx: -24, badgeDy: 0   }, // 承筋
          { code: "BL57", num: 57, x: 285, y: 398, badgeDx: -24, badgeDy: 0   }, // 承山
          { code: "BL58", num: 58, x: 302, y: 428, badgeDx: 24,  badgeDy: 0   }, // 飛揚
          { code: "BL59", num: 59, x: 302, y: 478, badgeDx: 24,  badgeDy: 0   }, // 跗陽
          { code: "BL60", num: 60, x: 295, y: 520, badgeDx: -24, badgeDy: 0   }, // 崑崙
          { code: "BL61", num: 61, x: 292, y: 548, badgeDx: -24, badgeDy: 6   }  // 僕参
        ]
      },

      // ----------------------------------------------------------
      // 2. 足部外側面（BL60〜BL67）
      // ----------------------------------------------------------
      {
        id: "bl-foot",
        title: "2. 足部外側面（BL60〜67）",
        viewBox: "0 0 600 440",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-bl2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="440" fill="#f8fafc" rx="12" />

          <!-- 足部外側面輪郭（左：踵、右：足趾） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 115,50 L 115,175 C 95,215 95,265 112,295
                     C 135,325 185,325 245,318 C 315,310 385,332 455,342
                     C 482,345 495,332 485,318 C 468,298 415,275 355,255
                     C 295,235 240,195 220,155 L 220,50" fill="url(#skin-grad-bl2)" />
          </g>

          <!-- 骨格描写（外果・踵骨・立方骨・小指の中手骨/基節骨/中節骨/末節骨） -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <!-- 1. 外果 -->
            <path d="M 155,85 L 155,155 C 155,175 168,188 185,188 C 202,188 212,174 212,155 L 212,85" fill="#e2e8f0" />
            <!-- 2. 踵骨 -->
            <path d="M 115,215 C 108,245 118,288 152,298 C 192,308 232,292 242,262 C 248,235 232,202 202,198 C 172,194 126,195 115,215 Z" />
            <!-- 3. 立方骨 -->
            <path d="M 248,225 C 242,245 245,272 262,278 C 278,282 292,266 290,242 C 288,222 256,214 248,225 Z" />
            <!-- 4. 小指の中手骨（第5中足骨） -->
            <path d="M 294,268 C 292,278 302,286 318,290 C 338,295 362,300 374,300 C 380,300 382,288 372,284 C 352,276 318,266 294,268 Z" />
            <!-- 5. 小指の基節骨 -->
            <path d="M 384,292 C 384,300 392,306 406,308 C 414,308 418,298 410,292 C 402,288 388,288 384,292 Z" />
            <!-- 6. 小指の中節骨 -->
            <path d="M 420,300 C 420,306 426,312 438,314 C 444,314 446,306 440,300 C 434,296 422,296 420,300 Z" />
            <!-- 7. 小指の末節骨 -->
            <path d="M 448,308 C 448,314 454,320 468,322 C 474,322 476,314 470,308 C 464,304 450,304 448,308 Z" />
          </g>

          <!-- 骨名称と指示線 -->
          <g stroke="#64748b" stroke-width="1" fill="none">
            <line x1="185" y1="135" x2="258" y2="112" />
            <text x="262" y="116" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">外果</text>

            <line x1="175" y1="248" x2="175" y2="355" />
            <text x="175" y="368" font-size="10" font-weight="bold" fill="#334155" text-anchor="middle" stroke="none">踵骨</text>

            <line x1="268" y1="245" x2="285" y2="175" />
            <text x="288" y="172" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">立方骨</text>

            <line x1="335" y1="280" x2="365" y2="215" />
            <text x="368" y="212" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">小指の中手骨</text>

            <line x1="398" y1="296" x2="425" y2="245" />
            <text x="428" y="242" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">小指の基節骨</text>

            <line x1="432" y1="306" x2="455" y2="270" />
            <text x="458" y="268" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">小指の中節骨</text>

            <line x1="462" y1="314" x2="485" y2="294" />
            <text x="488" y="294" font-size="10" font-weight="bold" fill="#334155" text-anchor="start" stroke="none">小指の末節骨</text>

            <!-- 経脈走行線 -->
            <path d="M 132,175 L 135,272 L 185,193 L 272,288 L 312,280 L 370,294 L 388,300 L 468,326" stroke="#0d9488" stroke-width="1.4" stroke-dasharray="4 4" />
          </g>
        `,
        points: [
          { code: "BL60", num: 60, x: 132, y: 175, badgeDx: -22, badgeDy: -6  }, // 崑崙
          { code: "BL61", num: 61, x: 135, y: 272, badgeDx: -22, badgeDy: 6   }, // 僕参
          { code: "BL62", num: 62, x: 185, y: 193, badgeDx: 22,  badgeDy: -10 }, // 申脈（外果と踵骨の間）
          { code: "BL63", num: 63, x: 272, y: 288, badgeDx: -10, badgeDy: 22  }, // 金門
          { code: "BL64", num: 64, x: 312, y: 280, badgeDx: -4,  badgeDy: 24  }, // 京骨（中手骨上の左端より）
          { code: "BL65", num: 65, x: 370, y: 294, badgeDx: 0,   badgeDy: 24  }, // 束骨（中手骨上の右端）
          { code: "BL66", num: 66, x: 388, y: 300, badgeDx: 6,   badgeDy: 24  }, // 足通谷（基節骨上の左端）
          { code: "BL67", num: 67, x: 468, y: 326, badgeDx: 18,  badgeDy: 18  }  // 至陰
        ]
      }
    ]
  },

  // ============================================================
  // 足の少陰腎経（下腿部：KI7〜KI10）
  // ============================================================
  KI: {
    id: "KI",
    name: "足の少陰腎経",
    shortName: "KI",
    regions: [
      {
        id: "ki-leg",
        title: "下腿部（KI7〜10）",
        viewBox: "0 0 600 580",
        svgMarkup: `
          <defs>
            <linearGradient id="skin-grad-ki" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#fdf0e6" />
            </linearGradient>
          </defs>
          <rect width="600" height="580" fill="#f8fafc" rx="12" />

          <!-- 下腿内側面（足先が左向き） -->
          <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 235,30 C 240,65 250,95 252,135 C 254,195 255,280 250,360
                     C 246,415 242,455 215,485 C 190,505 162,515 155,528
                     C 152,538 168,544 195,542 C 235,538 285,538 318,528
                     C 338,522 342,502 332,482 C 318,455 322,400 335,335
                     C 350,260 362,190 362,125 C 362,85 368,55 372,30" fill="url(#skin-grad-ki)" />
          </g>

          <!-- 大腿骨・脛骨 -->
          <g stroke="#475569" stroke-width="1.6" fill="#f1f5f9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M 272,35 L 274,72 C 274,84 282,92 296,92 C 312,92 322,84 322,72 L 322,35" />
            <path d="M 270,104 C 266,112 272,128 280,145 L 284,455 C 284,475 288,492 296,492 C 304,492 308,478 308,460 L 304,145 C 312,128 322,114 318,104 C 312,98 276,98 270,104 Z" />
          </g>

          <!-- 寸尺・解剖学的目印 -->
          <g fill="none" stroke-linecap="round">
            <line x1="308" y1="138" x2="395" y2="138" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="400" y="142" font-size="10" font-weight="bold" fill="#475569">脛骨内側顆</text>

            <line x1="235" y1="480" x2="395" y2="480" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3" />
            <text x="400" y="484" font-size="10" font-weight="bold" fill="#475569">内果尖</text>

            <!-- 13寸（内果尖〜脛骨内側顆下縁） -->
            <line x1="168" y1="138" x2="168" y2="480" stroke="#475569" stroke-width="1.4" />
            <line x1="162" y1="138" x2="174" y2="138" stroke="#475569" stroke-width="1.4" />
            <line x1="162" y1="480" x2="174" y2="480" stroke="#475569" stroke-width="1.4" />
            <text x="158" y="314" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">13寸</text>

            <!-- 高さ補助線（上方2寸・上方5寸） -->
            <line x1="168" y1="428" x2="355" y2="428" stroke="#0284c7" stroke-width="1" stroke-dasharray="3 3" />
            <line x1="168" y1="348" x2="355" y2="348" stroke="#0284c7" stroke-width="1" stroke-dasharray="3 3" />
          </g>
        `,
        points: [
          { code: "KI7",  num: 7,  x: 312, y: 428, badgeDx: 22,  badgeDy: 10  }, // 復溜（アキレス腱前縁、上方2寸）
          { code: "KI8",  num: 8,  x: 298, y: 428, badgeDx: -22, badgeDy: -10 }, // 交信（脛骨内縁後方、上方2寸）
          { code: "KI9",  num: 9,  x: 312, y: 348, badgeDx: 24,  badgeDy: 0   }, // 築賓（ヒラメ筋とアキレス腱の間、上方5寸）
          { code: "KI10", num: 10, x: 348, y: 98,  badgeDx: 24,  badgeDy: 0   }  // 陰谷（半腱様筋腱外縁、膝窩横紋上・大腿骨と脛骨の間）
        ]
      }
    ]
  }
};
