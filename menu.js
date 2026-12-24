/* ======================================================================
   ハンバーガーメニュー（全ページ共通）
- index.html にも、各詳細ページ（land_activity.html など）にも
     <script src="data.js"></script> と <script src="menu.js"></script> を
     書くだけで、同じメニューが右上に表示されます。
- ボタン・暗い幕・パネルの HTML は、この JS が <body> の先頭に挿入します。
- メニューの項目は data.js の pageData から自動生成されます。
   ====================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // index.html（トップ／詳細を切り替えるページ）かどうか
  const onIndex = !!document.getElementById("top-view");

  // メニューのリンク先
  //   index.html …… ページ内の表示切り替え（href="#" ＋ クリックで script.js の関数を呼ぶ）
  //   それ以外 …… index.html へ移動（隊名は index.html#land のように指定）
  const homeHref = onIndex ? "#" : "index.html";

  const groupsHTML = Object.keys(pageData).map(type => {
    const data = pageData[type];
    const groupHref = onIndex ? "#" : `index.html#${type}`;
    const subItems = data.cards
      .map(card => `<li><a href="${card.link}" data-type="${type}">${card.menuLabel}</a></li>`)
      .join("");

    return `
      <li class="panel-group">
        <a href="${groupHref}" class="group-name" data-type="${type}">${data.title}</a>
        <ul class="sub-list">${subItems}</ul>
      </li>`;
  }).join("");

  // ▼ 追加①：ここ（insertAdjacentHTML の直前）に定義する
  const jointHTML = `
    <li class="panel-group panel-group--joint">
      <a href="joint.html" class="group-name">統合・共通組織</a>
    </li>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <!-- ハンバーガーボタン（右上。開くと×印に変形してパネル上に残る） -->
    <button class="hamburger" id="js-hamburger" type="button"
            aria-label="メニューを開く" aria-expanded="false" aria-controls="js-panel">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <!-- メニューを開いたときに背面を暗くする幕 -->
    <div class="menu-backdrop" id="js-backdrop"></div>

    <!-- 右からスライドして出るパネル -->
    <nav class="side-panel" id="js-panel" aria-hidden="true" aria-label="メインメニュー">
      <p class="panel-title">メニュー</p>
      <div class="panel-body">
        <a href="${homeHref}" class="panel-home" id="js-menu-home">ホーム</a>
        <!-- ▼ 追加②：ul の中身を ${groupsHTML}${jointHTML} にする（中にあった const jointHTML は削除） -->
        <ul class="panel-groups" id="js-menu-groups">${groupsHTML}${jointHTML}</ul>
      </div>
    </nav>
  `);

  const hamburger = document.getElementById("js-hamburger");
  const panel = document.getElementById("js-panel");
  const backdrop = document.getElementById("js-backdrop");

  // 背面スクロールの固定。
  // PCでは縦スクロールバー（約15px）が消えると、ページの幅がその分広がって
  // 画像などがわずかに拡大して見えてしまう。そこで、消える幅の分だけ
  // 余白を足して、レイアウトが動かないようにする。
  function lockScroll(lock) {
    const root = document.documentElement;
    if (lock) {
      const barWidth = window.innerWidth - root.clientWidth; // スクロールバーの幅（なければ0）
      document.body.style.paddingRight = barWidth > 0 ? `${barWidth}px` : "";
      root.style.setProperty("--scrollbar-w", `${barWidth}px`); // ハンバーガーの位置の補正用
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
      document.body.style.paddingRight = "";
      root.style.removeProperty("--scrollbar-w");
    }
  }

  function setMenu(open) {
    // 開く瞬間だけ、スクロールバーの幅を測ってから固定する
    if (open !== document.body.classList.contains("menu-open")) lockScroll(open);

    hamburger.classList.toggle("is-active", open);
    panel.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    panel.setAttribute("aria-hidden", String(!open));
  }

  // ハンバーガー（×）ボタンで開閉
  hamburger.addEventListener("click", () => {
    setMenu(!panel.classList.contains("is-open"));
  });

  // 暗い背景をクリックで閉じる
  backdrop.addEventListener("click", () => setMenu(false));

  // Escキーで閉じる
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") setMenu(false);
  });

  // メニュー内のリンク（クリックはパネル全体で1回だけ受け取る）
  panel.addEventListener("click", e => {
    const link = e.target.closest("a");
    if (!link) return;

    // index.html の中では、ページ移動せずに表示を切り替える
    if (onIndex) {
      const href = link.getAttribute("href");

      if (link.id === "js-menu-home") {
        showTop();
      } else if (href === "#" && link.dataset.type) {
        showDetail(link.dataset.type); // 隊名
      }
      // 活動・組織・歴史は、実際のページ（land_activity.html など）へそのまま移動する

      if (href === "#") e.preventDefault();
    }

    setMenu(false);
  });
});
