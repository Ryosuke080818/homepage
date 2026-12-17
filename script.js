// 詳細ページを表示する関数
function showDetail(type) {
  const data = pageData[type];
  if (!data) return;
  resetLift(); // トップ画像の浮き上がり状態をリセット
  // タイトルとバナー画像を設定
  document.getElementById("detail-title").textContent = data.title;
  document.getElementById("detail-banner").style.backgroundImage = `url('${data.bannerImage}')`;
  document.getElementById("detail-summary").textContent = data.summary || "";
  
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
  // index.html#land のようなURLから来ていた場合、リロードで詳細に戻らないよう # を消す
  if (location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

// 各詳細ページのメニューから index.html#land のように来たときは、その隊の詳細画面を開く
document.addEventListener("DOMContentLoaded", () => {
  const type = location.hash.slice(1);
  if (pageData[type]) showDetail(type);
});

/* ================= トップ画像のホバー（浮き上がり）制御 =================
   カーソルが隣の画像へ移ったとき、
     ① 今浮いている画像が完全に元の大きさに戻り、シャドウも消える
     ② そのあとで、新しい画像が浮き上がる
   の順番にする（2枚が同時に動いて重ならないようにするため）。

   見た目のアニメーション自体は CSS（.is-lifted クラス）が行い、
   JS は「いつ .is-lifted を付け外しするか」だけを決める。
   ===================================================================== */
const splitItems = document.querySelectorAll(".split-item");
const splitContainer = document.querySelector(".split-container");

let liftedItem = null;   // いま浮いている画像
let hoveredItem = null;  // いまカーソルが乗っている画像
let busyUntil = 0;       // この時刻まで、前の画像が元に戻る途中
let liftTimer = null;

// CSS の --lift-time（アニメーション時間）をミリ秒で取得する。CSSを変えればJSも自動で追従する
function getLiftMs() {
  const value = getComputedStyle(splitContainer).getPropertyValue("--lift-time").trim();
  const num = parseFloat(value) || 0;
  return value.endsWith("ms") ? num : num * 1000;
}

function syncLift() {
  clearTimeout(liftTimer);

  // 浮いている画像からカーソルが外れたら、元に戻し始める
  if (liftedItem && liftedItem !== hoveredItem) {
    liftedItem.classList.remove("is-lifted");
    liftedItem = null;
    busyUntil = performance.now() + getLiftMs();
  }

  // カーソルが乗っている画像があれば、前の画像が戻り終わるのを待ってから浮かせる
  if (hoveredItem && !liftedItem) {
    const wait = busyUntil - performance.now();
    if (wait > 0) {
      liftTimer = setTimeout(syncLift, wait);
    } else {
      hoveredItem.classList.add("is-lifted");
      liftedItem = hoveredItem;
    }
  }
}

splitItems.forEach(item => {
  item.addEventListener("pointerenter", e => {
    if (e.pointerType === "touch") return; // タッチ操作には「ホバー」がないので対象外
    hoveredItem = item;
    syncLift();
  });
  item.addEventListener("pointerleave", () => {
    if (hoveredItem === item) hoveredItem = null;
    syncLift();
  });
});

// 画面を切り替えるときなどに、状態を全部まっさらに戻す
function resetLift() {
  clearTimeout(liftTimer);
  splitItems.forEach(item => item.classList.remove("is-lifted"));
  liftedItem = null;
  hoveredItem = null;
  busyUntil = 0;
}
