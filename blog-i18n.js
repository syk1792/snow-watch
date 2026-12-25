/* mex.guhaja.com 한국어 ↔ 영어. 메뉴·대문·사이드바의 정해진 문구만 바꾼다 (글 제목·본문은 그대로).
   언어: 직접 고른 값 > 브라우저 언어 */
(function () {
  if (window.__mexLang) return;
  var saved = null;
  try { saved = localStorage.getItem("mex-lang"); } catch (e) {}
  var lang = saved || (/^ko/i.test(navigator.language || "") ? "ko" : "en");
  window.__mexLang = lang;

  var D = {
    "오늘도 캐럴 한 곡, 마음은 늘 크리스마스": "One carol a day, Christmas all year", "캐럴만 듣는 남자": "The Carol Listener", "에브리데이 크리스마스": "Everyday Christmas",
    "홈": "Home", "뮤직 (Music)": "Music", "즐길거리 (Play)": "Play", "스토리 (Story)": "Stories", "검색": "Search",
    "오늘의 캐럴": "Today's Carol", "플레이리스트": "Playlist", "크리스마스 영화": "Christmas Movies", "겨울 게임": "Winter Games", "크리스마스 소식": "Christmas News", "알쓸신잡": "Trivia", "여행": "Travel",
    "오늘도 캐럴 한 곡,": "One carol a day,", "마음은 늘 크리스마스": "Christmas in your heart", "12월이 아니어도 괜찮아요.": "It doesn't have to be December.", "캐럴 한 곡이면 크리스마스가 됩니다.": "One carol makes it Christmas.", "오늘의 캐럴 듣기": "Play today's carol",
    "🎄 메리 크리스마스!": "🎄 Merry Christmas!", "Merry Christmas · 오늘이 바로 그날이에요": "Today is the day",
    "최신 글": "Latest Posts", "← 이전 글": "← Previous", "다음 글 →": "Next →",
    "24시간 캐럴 라디오": "24/7 Carol Radio", "24시간": "24/7", "캐럴 라디오": "Carol Radio", "24/7 캐럴 스트리밍 중": "Carols streaming 24/7",
    "캐럴을 사랑하는 평범한 남자.": "Just a guy who loves carols.", "좋아하는 캐럴과 일상 속": "I write down favorite carols", "따뜻한 순간들을 기록합니다.": "and warm everyday moments.",
    "어드벤트 캘린더": "Advent Calendar", "눈 관제 LIVE": "Snow Watch LIVE", "❄ 관제실 입장": "❄ Enter Snow Watch", "❄ 관제실 입장 ▶": "❄ Enter Snow Watch ▶", "관제실 입장": "Enter Snow Watch", "크리스마스 마켓 라이브캠 · 눈 오는 곳 찾기": "Christmas market live cams · find the snow",
    "대한민국": "South Korea", "지금 눈 오는 곳은?": "Where is it snowing?", "지금, 지구 어딘가에서는": "Right now, somewhere on Earth,", "눈이 내리고 있어요": "it is snowing", "생모리츠": "St. Moritz",
    "크리스마스 명소 LIVE": "Christmas Spots LIVE", "세계 크리스마스 라이브": "World Christmas Live", "핀란드 산타마을": "Santa Claus Village, Finland", "뉴욕 타임스스퀘어": "Times Square, NYC", "뉴욕 브라이언트 파크": "Bryant Park, NYC", "독일 뮌헨 마리엔 광장": "Marienplatz, Munich", "독일 브레멘 마르크트 광장": "Market Square, Bremen", "미국 잭슨 타운스퀘어 ↗": "Jackson Town Square ↗",
    "핀란드 산타 마을 LIVE": "Santa Village LIVE, Finland", "산타클로스의 고향, 로바니에미 실시간": "Live from Rovaniemi, Santa's hometown",
    "가장 많이 본 글": "Popular Posts", "🎄 블로그 소개·최신 글": "🎄 About & Latest", "전 세계 캐럴 매니아들의 성지": "A home for carol lovers", "커뮤니티 구경하기 →": "Visit the community →",
    "NORAD 산타 추적": "NORAD Santa Tracker", "북미항공우주방위사령부 공식": "Official NORAD Tracker", "NORAD 산타 소식 보기 →": "See NORAD Santa news →", "구글 산타 추적기": "Google Santa Tracker", "지금 산타는 어디쯤 올까?": "Where is Santa now?", "구글 산타 추적기 열기 →": "Open Google Santa Tracker →",
    "나만의 캐럴 플레이리스트": "My Carol Playlist", "플레이리스트 열기": "Open playlist", "캐럴 제목": "Song title", "설명": "Description", "새 탭에서 열기": "Open in new tab", "✕ 닫기": "✕ Close", "❄ SNOW WATCH · 크리스마스 마켓 눈 관제실": "❄ SNOW WATCH · Christmas Market Snow Watch"
  };

  function tr(s) {
    var t = s.trim(); if (!t || !/[가-힣✕]/.test(t)) return s;
    if (Object.prototype.hasOwnProperty.call(D, t)) return s.replace(t, D[t]);
    var m = t.match(/^지금 방송 중 (\d+)곳 · (?:눈 오는 곳 (\d+)곳 ❄|눈은 아직 없어요)$/);
    if (m) return s.replace(t, m[1] + " live now · " + (m[2] ? "snow at " + m[2] + " ❄" : "no snow yet"));
    return s;
  }
  function node(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || (p.closest && p.closest(".post-body, #xl-data"))) return;
      var v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }

  /* 관제실도 같은 언어로 연다 (뒤로가기 기록이 늘지 않게 replace) */
  function frames() {
    document.querySelectorAll('iframe[src^="https://syk1792.github.io/snow-watch/"]').forEach(function (f) {
      if (f.dataset.mexLang) return;
      f.dataset.mexLang = "1";
      f.contentWindow.location.replace("https://syk1792.github.io/snow-watch/?lang=" + lang);
    });
  }

  function start() {
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "mexLangBtn";
    btn.textContent = lang === "en" ? "한국어" : "English";
    btn.setAttribute("aria-label", lang === "en" ? "한국어로 보기" : "View in English");
    var css = document.createElement("style");
    css.textContent = "#mexLangBtn{position:fixed;right:16px;top:52px;z-index:9000;background:#4a0e17;color:#f5ecd9;border:1px solid #cfa874;border-radius:18px;padding:7px 14px;font:600 13px sans-serif;cursor:pointer}@media (max-width:768px){#mexLangBtn{top:auto;bottom:96px;right:10px;padding:6px 11px;font-size:12px}}";
    document.head.appendChild(css);
    btn.addEventListener("click", function () {
      try { localStorage.setItem("mex-lang", lang === "en" ? "ko" : "en"); } catch (e) {}
      location.reload();
    });
    document.body.appendChild(btn);
    if (lang === "en") node(document.body);
    frames();
    new MutationObserver(function (list) {
      if (lang === "en") list.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(node); else node(m.target);
      });
      frames();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
