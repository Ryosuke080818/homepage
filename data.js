// 陸・海・空それぞれのデータ定義（index.html と、各詳細ページのメニューで共有します）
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
