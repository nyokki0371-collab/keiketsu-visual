/**
 * ビジュアル式経穴学習アプリ 共通メインスクリプト
 * MERIDIAN_CONFIGS (meridians-config.js) と MERIDIANS (data.js) を組み合わせて描画します。
 */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /**
   * 所在の文章から括弧記号のみを削除する（中身はすべて残す）
   * 対象：(), [], （）, ［］
   */
  function formatLocation(raw) {
    if (!raw) return "";
    return raw.replace(/[()\[\]（）［］]/g, "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // データ確認
  if (typeof MERIDIANS === "undefined" || typeof MERIDIAN_CONFIGS === "undefined") {
    console.error("data.js または meridians-config.js が読み込まれていません。");
    return;
  }

  // 現在の状態管理
  let currentMeridianId = "GB";
  let currentRegionId = null;
  let activeCode = null;
  const revealedMap = {}; // { [code]: boolean } 初期状態はすべて未定義(false)

  // DOM要素
  const headSvg = document.getElementById("head-svg");
  const regionNav = document.getElementById("region-nav");
  const regionTabsContainer = document.getElementById("region-tabs");
  const mainLayout = document.getElementById("main-layout");
  const underDevView = document.getElementById("under-development-view");
  const underDevTitle = document.getElementById("under-dev-title");
  const btnBackToGb = document.getElementById("btn-back-to-gb");
  const bulkControls = document.getElementById("bulk-controls");
  const cardsContainer = document.getElementById("cards-container");
  const activePreview = document.getElementById("active-preview");
  const btnShowAll = document.getElementById("btn-show-all");
  const btnHideAll = document.getElementById("btn-hide-all");
  const meridianBadge = document.getElementById("meridian-badge");
  const meridianSwitcher = document.getElementById("meridian-switcher");
  const meridianMenuBtn = document.getElementById("meridian-menu-btn");
  const meridianDropdown = document.getElementById("meridian-dropdown");
  const meridianCloseBtn = document.getElementById("meridian-close-btn");
  const meridianList = document.getElementById("meridian-list");

  /**
   * 経脈が開発完了しているか判定（MERIDIAN_CONFIGS に登録済みか）
   */
  function isMeridianReady(meridianId) {
    const cfg = MERIDIAN_CONFIGS[meridianId];
    return Boolean(cfg && Array.isArray(cfg.regions) && cfg.regions.length > 0);
  }

  // プルダウンメニューの固定表示順
  const MERIDIAN_DISPLAY_ORDER = [
    { id: "GV", label: "督脈" },
    { id: "CV", label: "任脈" },
    { id: "LU", label: "手の太陰肺経" },
    { id: "LI", label: "手の陽明大腸経" },
    { id: "ST", label: "足の陽明胃経" },
    { id: "SP", label: "足の太陰脾経" },
    { id: "HT", label: "手の少陰心経" },
    { id: "SI", label: "手の太陽小腸経" },
    { id: "BL", label: "足の太陽膀胱経" },
    { id: "KI", label: "足の少陰腎経" },
    { id: "PC", label: "手の厥陰心包経" },
    { id: "TE", label: "手の少陽三焦経" },
    { id: "GB", label: "足の少陽胆経" },
    { id: "LR", label: "足の厥陰肝経" }
  ];

  /**
   * 経脈切り替えメニュー（指定順の13経脈）を描画
   */
  function renderMeridianMenu() {
    meridianList.innerHTML = "";
    MERIDIAN_DISPLAY_ORDER.forEach((item) => {
      const m = MERIDIANS.find((x) => x.id === item.id);
      if (!m) return;

      const li = document.createElement("li");
      const btn = document.createElement("button");
      const ready = isMeridianReady(m.id);
      const selected = m.id === currentMeridianId;

      btn.type = "button";
      btn.className = `meridian-item-btn ${selected ? "is-selected" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.innerHTML = `
        <span>${escapeHtml(item.label)}</span>
        <span class="meridian-status-tag ${ready ? "is-ready" : "is-dev"}">
          ${ready ? "公開中" : "開発中"}
        </span>
      `;

      btn.addEventListener("click", () => {
        selectMeridian(m.id);
        closeMeridianMenu();
      });

      li.appendChild(btn);
      meridianList.appendChild(li);
    });
  }

  function openMeridianMenu() {
    meridianDropdown.hidden = false;
    meridianMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMeridianMenu() {
    meridianDropdown.hidden = true;
    meridianMenuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleMeridianMenu() {
    if (meridianDropdown.hidden) {
      openMeridianMenu();
    } else {
      closeMeridianMenu();
    }
  }

  /**
   * 経脈を切り替え
   */
  function selectMeridian(meridianId) {
    if (currentMeridianId === meridianId) return;
    currentMeridianId = meridianId;
    currentRegionId = null;
    activeCode = null;
    renderAll();
  }

  /**
   * 現在の経脈設定とdata.jsの経脈データを取得
   */
  function getCurrentMeridian() {
    const config = MERIDIAN_CONFIGS[currentMeridianId];
    const data = MERIDIANS.find((m) => m.id === currentMeridianId);
    return { config, data };
  }

  /**
   * 現在の部位設定を取得
   */
  function getCurrentRegion(config) {
    if (!config || !config.regions.length) return null;
    return config.regions.find((r) => r.id === currentRegionId) || config.regions[0];
  }

  /**
   * 現在の部位に属する経穴リストを構築
   */
  function getRegionPoints(region, meridianData) {
    if (!region || !meridianData) return [];
    return region.points
      .map((meta) => {
        const dataPoint = meridianData.points.find((p) => p.code === meta.code);
        if (!dataPoint) {
          console.warn(`経穴 ${meta.code} が data.js に見つかりません。`);
          return null;
        }
        return {
          code: dataPoint.code,
          num: meta.num,
          name: dataPoint.name,
          location: formatLocation(dataPoint.locationRaw),
          x: meta.x,
          y: meta.y,
          badgeDx: meta.badgeDx,
          badgeDy: meta.badgeDy
        };
      })
      .filter(Boolean);
  }

  /**
   * 部位切り替えタブを描画
   */
  function renderRegionTabs(config) {
    regionTabsContainer.innerHTML = "";
    config.regions.forEach((region) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `region-tab ${region.id === currentRegionId ? "is-active" : ""}`;
      btn.textContent = region.title;
      btn.addEventListener("click", () => {
        if (currentRegionId === region.id) return;
        currentRegionId = region.id;
        activeCode = null;
        renderAll();
      });
      regionTabsContainer.appendChild(btn);
    });
  }

  /**
   * SVGイラストと経穴の点を描画
   */
  function renderSvg(region, points) {
    headSvg.setAttribute("viewBox", region.viewBox);
    headSvg.innerHTML = region.svgMarkup;

    const acupointsLayer = document.createElementNS(SVG_NS, "g");
    acupointsLayer.setAttribute("id", "acupoints-layer");

    points.forEach((pt) => {
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", `acupoint-group ${activeCode === pt.code ? "is-active" : ""}`);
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

      // 経穴の点をクリック・タップしても問題カードへ遷移しない
      g.addEventListener("click", () => selectPoint(pt.code));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPoint(pt.code);
        }
      });

      acupointsLayer.appendChild(g);
    });

    headSvg.appendChild(acupointsLayer);
  }

  /**
   * カード一覧を描画
   */
  function renderCards(points) {
    cardsContainer.innerHTML = "";

    points.forEach((pt) => {
      const isRevealed = Boolean(revealedMap[pt.code]);
      const card = document.createElement("article");
      card.className = `point-card ${activeCode === pt.code ? "is-active" : ""}`;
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
            ${isRevealed
              ? escapeHtml(pt.name)
              : '<span class="name-hidden-placeholder">？？？？</span>'}
          </div>
          <button type="button"
                  class="btn btn-toggle-name ${isRevealed ? "is-revealed" : ""}"
                  data-code="${pt.code}">
            ${isRevealed ? "名称を隠す" : "名称を表示する"}
          </button>
        </div>
      `;

      const toggleBtn = card.querySelector(".btn-toggle-name");
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePointName(pt.code);
      });

      card.addEventListener("click", () => {
        selectPoint(pt.code);
      });

      cardsContainer.appendChild(card);
    });
  }

  /**
   * 選択中の経穴をハイライト＆プレビュー更新（カードへ遷移しない）
   */
  function selectPoint(code) {
    activeCode = code;
    const { config, data } = getCurrentMeridian();
    const region = getCurrentRegion(config);
    const points = getRegionPoints(region, data);
    const pt = points.find((p) => p.code === code);
    if (!pt) return;

    document.querySelectorAll(".acupoint-group").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-code") === code);
    });

    document.querySelectorAll(".point-card").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-code") === code);
    });

    renderActivePreview(pt);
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

    const isRevealed = Boolean(revealedMap[pt.code]);
    activePreview.innerHTML = `
      <div class="card-top" style="margin-bottom:6px;">
        <span class="point-number">● ${pt.num}番</span>
        <strong style="font-size:1.05rem; color:var(--primary);">
          ${isRevealed ? escapeHtml(pt.name) : "（名称非表示）"}
        </strong>
      </div>
      <p class="location-text" style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(pt.location)}</p>
      <button type="button" class="btn btn-toggle-name ${isRevealed ? "is-revealed" : ""}" id="preview-toggle-btn">
        ${isRevealed ? "名称を隠す" : "名称を表示する"}
      </button>
    `;

    const previewBtn = document.getElementById("preview-toggle-btn");
    previewBtn.addEventListener("click", () => togglePointName(pt.code));
  }

  /**
   * 個別の経穴名の表示/非表示を切り替え
   */
  function togglePointName(code) {
    revealedMap[code] = !revealedMap[code];
    updatePointDisplay(code);
  }

  /**
   * 現在表示中の部位の経穴名を一括表示・一括非表示
   */
  function setAllRevealed(revealed) {
    const { config, data } = getCurrentMeridian();
    const region = getCurrentRegion(config);
    const points = getRegionPoints(region, data);
    points.forEach((pt) => {
      revealedMap[pt.code] = revealed;
      updatePointDisplay(pt.code);
    });
  }

  /**
   * 指定した経穴の表示（カード＆プレビュー）を更新
   */
  function updatePointDisplay(code) {
    const { config, data } = getCurrentMeridian();
    const region = getCurrentRegion(config);
    const points = getRegionPoints(region, data);
    const pt = points.find((p) => p.code === code);
    if (!pt) return;

    const isRevealed = Boolean(revealedMap[code]);
    const nameEl = document.getElementById(`name-${code}`);
    const cardEl = document.getElementById(`card-${code}`);

    if (nameEl && cardEl) {
      nameEl.innerHTML = isRevealed
        ? escapeHtml(pt.name)
        : '<span class="name-hidden-placeholder">？？？？</span>';

      const btn = cardEl.querySelector(".btn-toggle-name");
      if (btn) {
        btn.textContent = isRevealed ? "名称を隠す" : "名称を表示する";
        btn.classList.toggle("is-revealed", isRevealed);
      }
    }

    if (activeCode === code) {
      renderActivePreview(pt);
    }
  }

  /**
   * 画面全体を再描画
   */
  function renderAll() {
    const { config, data } = getCurrentMeridian();
    if (!data) return;

    meridianBadge.textContent = `${data.name}（${data.shortName}）`;
    renderMeridianMenu();

    // 開発中の経脈の場合
    if (!isMeridianReady(data.id)) {
      regionNav.hidden = true;
      mainLayout.hidden = true;
      bulkControls.hidden = true;
      underDevView.hidden = false;
      underDevTitle.textContent = data.name;
      return;
    }

    // 開発完了の経脈の場合
    underDevView.hidden = true;
    regionNav.hidden = false;
    mainLayout.hidden = false;
    bulkControls.hidden = false;

    if (!currentRegionId) {
      currentRegionId = config.regions[0].id;
    }

    const region = getCurrentRegion(config);
    const points = getRegionPoints(region, data);

    renderRegionTabs(config);
    renderSvg(region, points);
    renderCards(points);
    renderActivePreview(null);
  }

  // メニュー開閉イベント
  meridianMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMeridianMenu();
  });

  meridianCloseBtn.addEventListener("click", () => {
    closeMeridianMenu();
  });

  document.addEventListener("click", (e) => {
    if (!meridianDropdown.hidden && !meridianSwitcher.contains(e.target)) {
      closeMeridianMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !meridianDropdown.hidden) {
      closeMeridianMenu();
      meridianMenuBtn.focus();
    }
  });

  btnBackToGb.addEventListener("click", () => {
    selectMeridian("GB");
  });

  // 一括操作ボタン
  btnShowAll.addEventListener("click", () => setAllRevealed(true));
  btnHideAll.addEventListener("click", () => setAllRevealed(false));

  // 初期描画
  renderAll();
})();
