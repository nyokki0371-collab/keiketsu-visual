/**
 * ビジュアル式経穴学習アプリ メインスクリプト
 * 対象：足の少陽胆経（頭部 GB1〜GB12）
 */

(function () {
  "use strict";

  // 対象経穴のコードとSVG上の正確な座標・番号バッジのオフセット
  const TARGET_POINTS_META = [
    { code: "GB1",  num: 1,  x: 408, y: 215, badgeDx: 0,   badgeDy: -20 }, // 瞳子髎
    { code: "GB2",  num: 2,  x: 275, y: 300, badgeDx: 20,  badgeDy: 14  }, // 聴会
    { code: "GB3",  num: 3,  x: 348, y: 268, badgeDx: 0,   badgeDy: 20  }, // 上関
    { code: "GB4",  num: 4,  x: 380, y: 142, badgeDx: 22,  badgeDy: -6  }, // 頷厭
    { code: "GB5",  num: 5,  x: 363, y: 170, badgeDx: 22,  badgeDy: 0   }, // 懸顱
    { code: "GB6",  num: 6,  x: 342, y: 194, badgeDx: 22,  badgeDy: 6   }, // 懸釐
    { code: "GB7",  num: 7,  x: 305, y: 227, badgeDx: 0,   badgeDy: -20 }, // 曲鬢
    { code: "GB8",  num: 8,  x: 262, y: 185, badgeDx: 10,  badgeDy: -20 }, // 率谷
    { code: "GB9",  num: 9,  x: 242, y: 185, badgeDx: -14, badgeDy: -20 }, // 天衝
    { code: "GB10", num: 10, x: 223, y: 235, badgeDx: -22, badgeDy: -4  }, // 浮白
    { code: "GB11", num: 11, x: 216, y: 288, badgeDx: -22, badgeDy: 0   }, // 頭竅陰
    { code: "GB12", num: 12, x: 218, y: 346, badgeDx: -22, badgeDy: 8   }  // 完骨
  ];

  /**
   * 所在の文章から括弧記号のみを削除する（中身はすべて残す）
   * 対象：(), [], （）, ［］
   */
  function formatLocation(raw) {
    if (!raw) return "";
    return raw.replace(/[()\[\]（）［］]/g, "");
  }

  // data.js から足の少陽胆経（GB）を取得
  const gbMeridian = typeof MERIDIANS !== "undefined"
    ? MERIDIANS.find((m) => m.id === "GB")
    : null;

  if (!gbMeridian) {
    console.error("data.js から足の少陽胆経（GB）のデータが読み込めませんでした。");
    return;
  }

  // 対象経穴データを結合して管理
  const pointsState = TARGET_POINTS_META.map((meta) => {
    const dataPoint = gbMeridian.points.find((p) => p.code === meta.code);
    if (!dataPoint) {
      console.warn(`経穴 ${meta.code} が data.js に見つかりません。`);
      return null;
    }
    return {
      code: dataPoint.code,
      num: meta.num,
      name: dataPoint.name, // 正式名称はdata.jsの記載をそのまま使用
      location: formatLocation(dataPoint.locationRaw),
      x: meta.x,
      y: meta.y,
      badgeDx: meta.badgeDx,
      badgeDy: meta.badgeDy,
      revealed: false // 初期状態はすべて非表示
    };
  }).filter(Boolean);

  let activeCode = null;

  // DOM要素
  const acupointsLayer = document.getElementById("acupoints-layer");
  const cardsContainer = document.getElementById("cards-container");
  const activePreview = document.getElementById("active-preview");
  const btnShowAll = document.getElementById("btn-show-all");
  const btnHideAll = document.getElementById("btn-hide-all");

  const SVG_NS = "http://www.w3.org/2000/svg";

  /**
   * SVG上に経穴の点と番号バッジを描画
   */
  function renderSvgPoints() {
    acupointsLayer.innerHTML = "";

    pointsState.forEach((pt) => {
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "acupoint-group");
      g.setAttribute("data-code", pt.code);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `経穴 ${pt.num}番`);

      // タップしやすい透明ヒットエリア
      const hit = document.createElementNS(SVG_NS, "circle");
      hit.setAttribute("class", "acupoint-hit");
      hit.setAttribute("cx", pt.x);
      hit.setAttribute("cy", pt.y);
      hit.setAttribute("r", "18");

      // アクティブ時の外枠リング
      const ring = document.createElementNS(SVG_NS, "circle");
      ring.setAttribute("class", "acupoint-ring");
      ring.setAttribute("cx", pt.x);
      ring.setAttribute("cy", pt.y);
      ring.setAttribute("r", "12");

      // 経穴を示す黒い点
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("class", "acupoint-dot");
      dot.setAttribute("cx", pt.x);
      dot.setAttribute("cy", pt.y);
      dot.setAttribute("r", "6");

      // 番号バッジ
      const bx = pt.x + pt.badgeDx;
      const by = pt.y + pt.badgeDy;

      const badgeBg = document.createElementNS(SVG_NS, "circle");
      badgeBg.setAttribute("class", "acupoint-num-bg");
      badgeBg.setAttribute("cx", bx);
      badgeBg.setAttribute("cy", by);
      badgeBg.setAttribute("r", "10");

      const badgeText = document.createElementNS(SVG_NS, "text");
      badgeText.setAttribute("class", "acupoint-num-text");
      badgeText.setAttribute("x", bx);
      badgeText.setAttribute("y", by);
      badgeText.textContent = pt.num;

      g.appendChild(hit);
      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(badgeBg);
      g.appendChild(badgeText);

      g.addEventListener("click", () => selectPoint(pt.code, true));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPoint(pt.code, true);
        }
      });

      acupointsLayer.appendChild(g);
    });
  }

  /**
   * カード一覧を描画
   */
  function renderCards() {
    cardsContainer.innerHTML = "";

    pointsState.forEach((pt) => {
      const card = document.createElement("article");
      card.className = "point-card";
      card.id = `card-${pt.code}`;
      card.setAttribute("data-code", pt.code);

      card.innerHTML = `
        <div class="card-top">
          <span class="point-number">● ${pt.num}番</span>
        </div>
        <div class="location-area">
          <p class="section-label">所在</p>
          <p class="location-text">${escapeHtml(pt.location)}</p>
        </div>
        <div class="name-area">
          <p class="section-label">経穴名</p>
          <div class="name-display" id="name-${pt.code}">
            ${pt.revealed
              ? escapeHtml(pt.name)
              : '<span class="name-hidden-placeholder">？？？？</span>'}
          </div>
          <button type="button"
                  class="btn btn-toggle-name ${pt.revealed ? "is-revealed" : ""}"
                  data-code="${pt.code}">
            ${pt.revealed ? "名称を隠す" : "名称を表示する"}
          </button>
        </div>
      `;

      // カード内の表示/非表示ボタン
      const toggleBtn = card.querySelector(".btn-toggle-name");
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePointName(pt.code);
      });

      // カード自体をクリックしたらイラスト上の点もハイライト
      card.addEventListener("click", () => {
        selectPoint(pt.code, false);
      });

      cardsContainer.appendChild(card);
    });
  }

  /**
   * 選択中の経穴をハイライト＆プレビュー更新
   */
  function selectPoint(code, shouldScrollToCard) {
    activeCode = code;
    const pt = pointsState.find((p) => p.code === code);
    if (!pt) return;

    // SVG側のハイライト更新
    document.querySelectorAll(".acupoint-group").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-code") === code);
    });

    // カード側のハイライト更新
    document.querySelectorAll(".point-card").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-code") === code);
    });

    // プレビュー更新
    renderActivePreview(pt);

    if (shouldScrollToCard) {
      const targetCard = document.getElementById(`card-${code}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  /**
   * イラスト直下のクイックプレビューを描画
   */
  function renderActivePreview(pt) {
    if (!pt) {
      activePreview.innerHTML =
        '<p class="preview-placeholder">イラスト上の番号をタップすると、ここに詳細が表示されます。</p>';
      return;
    }

    activePreview.innerHTML = `
      <div class="card-top" style="margin-bottom:6px;">
        <span class="point-number">● ${pt.num}番</span>
        <strong style="font-size:1.05rem; color:var(--primary);">
          ${pt.revealed ? escapeHtml(pt.name) : "（名称非表示）"}
        </strong>
      </div>
      <p class="location-text" style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(pt.location)}</p>
      <button type="button" class="btn btn-toggle-name ${pt.revealed ? "is-revealed" : ""}" id="preview-toggle-btn">
        ${pt.revealed ? "名称を隠す" : "名称を表示する"}
      </button>
    `;

    const previewBtn = document.getElementById("preview-toggle-btn");
    previewBtn.addEventListener("click", () => togglePointName(pt.code));
  }

  /**
   * 個別の経穴名の表示/非表示を切り替え
   */
  function togglePointName(code) {
    const pt = pointsState.find((p) => p.code === code);
    if (!pt) return;

    pt.revealed = !pt.revealed;
    updatePointDisplay(pt);
  }

  /**
   * すべての経穴名を一括表示・一括非表示
   */
  function setAllRevealed(revealed) {
    pointsState.forEach((pt) => {
      pt.revealed = revealed;
      updatePointDisplay(pt);
    });
  }

  /**
   * 指定した経穴の表示（カード＆プレビュー）を更新
   */
  function updatePointDisplay(pt) {
    const nameEl = document.getElementById(`name-${pt.code}`);
    const cardEl = document.getElementById(`card-${pt.code}`);
    if (nameEl && cardEl) {
      nameEl.innerHTML = pt.revealed
        ? escapeHtml(pt.name)
        : '<span class="name-hidden-placeholder">？？？？</span>';

      const btn = cardEl.querySelector(".btn-toggle-name");
      if (btn) {
        btn.textContent = pt.revealed ? "名称を隠す" : "名称を表示する";
        btn.classList.toggle("is-revealed", pt.revealed);
      }
    }

    if (activeCode === pt.code) {
      renderActivePreview(pt);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 一括操作ボタン
  btnShowAll.addEventListener("click", () => setAllRevealed(true));
  btnHideAll.addEventListener("click", () => setAllRevealed(false));

  // 初期描画
  renderSvgPoints();
  renderCards();
})();
