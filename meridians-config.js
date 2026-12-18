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
  }
};
