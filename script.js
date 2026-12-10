// 陸・海・空それぞれのデータ定義
// menuLabel はハンバーガーメニュー内に表示される短い名前です
const pageData = {
  land: {
    title: "陸上自衛隊",
    bannerImage: "img/land_banner.jpg",
    summary:"領土や国土の防衛を主軸とし、災害派遣や各種事態への対応など、陸上から国民の安全を守る自衛隊です。全国の地域ごとに部隊が配置され、地上作戦から生活・インフラ支援まで幅広い任務を担います。",
    cards: [
      {
        title: "主な活動",
        menuLabel: "活動",
        desc: "陸上自衛隊の主な活動について",
        link: "land_activity.html"
      },
      {
        title: "組織・階級",
        menuLabel: "組織",
        desc: "陸上自衛隊の組織と階級について",
        link: "land_organization.html"
      },
      {
        title: "歴史・過去",
        menuLabel: "歴史",
        desc: "陸上自衛隊の歴史について",
        link: "land_history.html"
      }
    ]
  },

  sea: {
    title: "海上自衛隊",
    bannerImage: "img/sea_banner.jpg",
    summary: "周辺海域の警戒監視や防衛、海上交通の安全確保を担い、艦艇や航空機によって広大な海を守る自衛隊です。洋上での哨戒や掃海、災害時の輸送・救難など、海にまつわる多様な活動を行います。",
    cards: [
      {
        title: "主な活動",
        menuLabel: "活動",
        desc: "海上自衛隊の主な活動について",
        link: "sea_activity.html"
      },
      {
        title: "組織・階級",
        menuLabel: "組織",
        desc: "海上自衛隊の組織と階級について",
        link: "sea_organization.html"
      },
      {
        title: "歴史・過去",
        menuLabel: "歴史",
        desc: "海上自衛隊の歴史について",
        link: "sea_history.html"
      }
    ]
  },

  air: {
    title: "航空自衛隊",
    bannerImage: "img/sky_banner.jpg",
    summary: "領空の警戒監視や防空を担い、空からの脅威に即応できるよう体勢を整える自衛隊です。戦闘機や早期警戒機による防空のほか、航空輸送や宇宙・サイバー領域も含めた領域横断的な防衛に関わります。",
    cards: [
      {
        title: "主な活動",
        menuLabel: "活動",
        desc: "航空自衛隊の主な活動について",
        link: "air_activity.html"
      },
      {
        title: "組織・階級",
        menuLabel: "組織",
        desc: "航空自衛隊の組織と階級について",
        link: "air_organization.html"
      },
      {
        title: "歴史・過去",
        menuLabel: "歴史",
        desc: "航空自衛隊の歴史について",
        link: "air_history.html"
      }
    ]
  }
};

// 詳細ページを表示する関数
function showDetail(type) {
  const data = pageData[type];
  if (!data) return;

  // タイトルとバナー画像を設定
  document.getElementById("detail-title").textContent = data.title;
  document.getElementById("detail-banner").style.backgroundImage = `url('${data.bannerImage}')`;

  const summaryEl = document.getElementById("detail-summary");
  summaryEl.textContent = data.summary || "";
  summaryEl.className = `detail-summary is-${type}`;
  
  // 3枚のカードを生成
  const container = document.getElementById("cards-container");
  container.innerHTML = ""; // 一旦クリア

  data.cards.forEach(card => {
    const cardHTML = `
      <div class="info-card">
        <h2>${card.title}</h2>
        <p>${card.desc}</p>
        <a href="${card.link}" class="card-detail-btn">詳細＞</a>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });

  // 画面の表示切り替え
  document.getElementById("top-view").classList.add("hidden");
  document.getElementById("detail-view").classList.remove("hidden");
  document.body.classList.add("is-detail"); // ハンバーガーの線を白にする
  window.scrollTo(0, 0);
}

// トップページに戻る関数
function showTop() {
  document.getElementById("detail-view").classList.add("hidden");
  document.getElementById("top-view").classList.remove("hidden");
  document.body.classList.remove("is-detail");
  window.scrollTo(0, 0);
}

/* ================= ハンバーガーメニュー ================= */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("js-hamburger");
  const panel = document.getElementById("js-panel");
  const backdrop = document.getElementById("js-backdrop");
  const groups = document.getElementById("js-menu-groups");

  // pageData から「陸上自衛隊 ／ 活動・組織・歴史」…のメニューを生成
  Object.keys(pageData).forEach(type => {
    const data = pageData[type];
    const subItems = data.cards
      .map(card => `<li><a href="${card.link}" data-type="${type}">${card.menuLabel}</a></li>`)
      .join("");

    groups.insertAdjacentHTML("beforeend", `
      <li class="panel-group">
        <a href="#" class="group-name" data-type="${type}">${data.title}</a>
        <ul class="sub-list">${subItems}</ul>
      </li>
    `);
  });

  function setMenu(open) {
    hamburger.classList.toggle("is-active", open);
    panel.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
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

  // メニュー内のリンク
  panel.addEventListener("click", e => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");

    if (link.id === "js-menu-home") {
      showTop();
    } else if (href === "#" && link.dataset.type) {
      // 隊名：このページ内で詳細ページ（陸・海・空）を表示
      showDetail(link.dataset.type);
    }
    // 活動・組織・歴史は、実際のページ（land_activity.html など）へそのまま移動する

    // リンク先が未設定（"#"）のときはページ遷移させない
    if (href === "#") e.preventDefault();
    setMenu(false);
  });
});
