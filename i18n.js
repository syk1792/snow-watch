/* SNOW WATCH 한국어 → 영어 화면 전환. 언어: ?lang=en|ko > 직접 고른 값 > 브라우저 언어 */
(function () {
  var q = new URLSearchParams(location.search).get("lang"), saved = null;
  try { saved = localStorage.getItem("sw-lang"); } catch (e) {}
  var lang = (q === "en" || q === "ko") ? q : saved || (/^ko/i.test(navigator.language || "") ? "ko" : "en");

  var btn = document.createElement("button");
  btn.type = "button"; btn.id = "langBtn";
  btn.textContent = lang === "en" ? "한국어" : "English";
  btn.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:900;background:#5a1220;color:#f5ecd9;border:1px solid #cfa874;border-radius:18px;padding:7px 14px;font:600 13px sans-serif;cursor:pointer";
  btn.addEventListener("click", function () {
    var next = lang === "en" ? "ko" : "en";
    try { localStorage.setItem("sw-lang", next); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set("lang", next); location.replace(u.href);
  });
  document.body.appendChild(btn);
  if (lang !== "en") return;
  document.documentElement.lang = "en";

  /* 숫자가 들어가는 문장 */
  var R = [
    [/(\d+)분 전 확인/g, "checked $1 min ago"], [/(\d+)시간 전 확인/g, "checked $1 h ago"], [/방금 확인(?!은)/g, "checked just now"],
    [/공항이 ([\d.]+)km로 멀어요/g, "airport too far ($1km)"],
    [/(\d+)분 전 시작/g, "started $1 min ago"], [/(\d+)시간째 연속/g, "live for $1 h"], [/(\d+)일째 연속/g, "live for $1 days"],
    [/(\d+)개월째 연속/g, "live for $1 months"], [/(\d+)년째 연속/g, "live for $1 years"],
    [/(\d+)분 전/g, "$1 min ago"], [/(\d+)시간 전/g, "$1 h ago"], [/(\d+)일 전/g, "$1 days ago"],
    [/크리스마스까지 D-(\d+)/g, "D-$1 to Christmas"], [/밤 (\d+)곳/g, "Night $1"], [/낮 (\d+)곳/g, "Day $1"],
    [/(\d+)명 · 퍼가기/g, "$1 viewers · Embed"],
    [/공항\(([A-Z0-9]+), ([\d.]+km)\)에서 눈을 관측했어요/g, "Snow observed at airport $1 ($2)"],
    [/유튜브가 잠시 확인을 막았어요 · 약 (\d+)분 뒤 다시 확인 \(그동안 지난 결과 표시\)/g, "YouTube paused our checks · retrying in about $1 min (showing last results)"]
  ];

  var D = {
    "라이브서울": "Live Seoul",
    "브뤼셀시": "City of Brussels",
    "는 Open-Meteo 날씨 모델이 계산한 현재 날씨예요. ②": " is the current weather from the Open-Meteo model. ②",
    "은 가장 가까운 공항에서 실제로 잰 날씨(METAR)예요. 60km 안, 90분 안의 관측만 판정에 써요. ③": " is the weather measured at the nearest airport (METAR), used only within 60 km and 90 minutes. ③",
    "은 5분 간격의 라이브 화면 두 장을 비교해서 '새로 생긴 작은 밝은 점'이 화면 전체에 퍼졌는지 봐요.": " compares two live frames 5 minutes apart for new small bright dots across the picture.",
    ": 두 가지 이상이 눈이라고 하거나 사람이 직접 확인하면": ": if two or more sources say snow, or a person confirms it, it shows",
    ", 예보나 관측 하나만이면": ", if only the forecast or the airport says so,",
    ", 예보는 눈인데 공항은 비라고 하면": ", and if the forecast says snow but the airport says rain,",
    "으로 표시해요.": ".",
    "모니터에 처음 보이는 그림은 유튜브가 주는 미리보기예요. 5분마다 바뀌는 캠도 있지만, 유튜브가 갱신하지 않아 몇 시간 전 화면이 걸려 있거나 채널이 홍보 사진을 걸어 둔 캠도 많아요. 바뀌는 것을 확인한 캠만 지금 화면으로 믿고, 나머지는 어둡게 하고": "The first picture on each monitor is YouTube's preview. Some update every 5 minutes, but many are hours old or promotional images. Those are dimmed and marked",
    "'미리보기가 지금 화면이 아니에요'": "'Preview is not live'",
    "라고 표시해요. 방송 자체는 실시간이니 ▶ 영상을 켜면 진짜 지금 모습이 나와요.": ". The stream itself is live, so press ▶ to see the real view.",
    "SNOW WATCH 관제실": "SNOW WATCH", "크리스마스 마켓 눈 관제실": "Christmas Market Snow Watch",
    "30분마다 갱신": "updates every 30 min", "갱신 지연": "delayed", "확인 중…": "Checking…", "확인 중": "Checking",
    "관제 모드": "Watch", "검증 모드": "Verify", "배경 눈": "Snowfall", "눈 연출 미리보기": "Snow preview",
    "현재 소식": "Latest news", "모니터 고르기": "Filter cameras", "나라별로 보기": "View by country",
    "★ 메인 영상 켜기": "★ Play top cams", "■ 메인 영상 끄기": "■ Stop top cams",
    "별(★)로 고른 메인 캠의 라이브 영상을 한꺼번에 켜요 (최대 9대)": "Play all the top cams at once (up to 9)",
    "눈 일지": "Snow log", "· 눈 판정이 바뀔 때마다 남아요": "· recorded whenever the snow status changes",
    "이 관제실은 이렇게 확인해요 (펼치기)": "How we check (open)",
    "실시간 여부": "Live or not", ": 유튜브가 알려주는 '지금 방송 중' 값으로 확인해요. 캠마다 30분에 한 번, 한 번에 하나씩 천천히 물어서 유튜브에 부담을 주지 않아요. 유튜브가 확인을 막으면(429) 1시간 쉬고, 그동안은 지난 결과를 보여줘요.": ": we use YouTube's own \"live now\" flag, checking each cam slowly, one at a time.",
    "눈 대조 (세 가지 근거)": "Snow cross-check", "눈 판정": "Snow status",
    "화면에서 눈발을 읽는 기능은 아직 쓰지 않아요.": "Snow is not detected from the video yet.",
    "실제 눈 오는 화면으로 검증하지 못해서, 지금은 예보와 공항 관측 두 가지로만 눈을 표시해요.": "For now it is based only on forecasts and airport observations.",
    "미리보기는 '지금 화면'이 아닐 수 있어요.": "Preview images may not be current.",
    "재방송 의심": "Possible replays", ": 제목의 수상한 단어와 방송 시작 시점을 확인해서 녹화본으로 보이는 방송은 목록에서 뺐어요.": ": streams that look like recordings were removed after checking titles and start times.",
    "★ 추천": "★ Picks", ": 지금 보기 좋은 광장 캠은 맨 앞에 모아 뒀어요.": ": the best square cams right now are listed first.",
    "방송 영상은 각 채널의 유튜브 라이브이고, 퍼가기가 허용된 영상만 이 페이지에서 재생돼요.": "Videos are YouTube live streams from each channel; only embeddable ones play here.",
    "날씨 예보는": "Forecasts:", ", 공항 실측은": ", airport observations:", "(METAR) 자료예요.": "(METAR).",
    "이 화면은 30분마다 자동으로 갱신돼요. 눈 표시는 예보·관측 기준이라 실제 화면과 다를 수 있어요.": "This page refreshes every 30 minutes. Snow badges come from forecasts and observations and may differ from the video.",
    "맑음": "Clear", "대체로 맑음": "Mostly clear", "구름 조금": "Partly cloudy", "흐림": "Cloudy", "안개": "Fog", "서리 안개": "Freezing fog",
    "약한 이슬비": "Light drizzle", "이슬비": "Drizzle", "강한 이슬비": "Heavy drizzle", "어는 이슬비": "Freezing drizzle",
    "약한 비": "Light rain", "비": "Rain", "강한 비": "Heavy rain", "어는 비": "Freezing rain", "약한 눈": "Light snow", "눈": "Snow",
    "폭설": "Heavy snow", "싸락눈": "Snow grains", "소나기": "Showers", "약한 소나기": "Light showers", "강한 소나기": "Heavy showers",
    "약한 소낙눈": "Light snow showers", "강한 소낙눈": "Heavy snow showers", "뇌우": "Thunderstorm", "우박 뇌우": "Hail storm", "박무": "Mist", "특이 현상 없음": "No notable weather",
    "실시간 방송 중": "Live", "방송 끝남 (녹화본)": "Ended (recording)", "라이브 아님 (일반 영상)": "Not live", "방송 예정": "Upcoming", "재생 불가": "Unavailable",
    "아직 확인 못 함": "Not checked yet", "판단 불가": "Unknown", "최근 사진 확인": "Recent photo", "사진 갱신 멈춤": "Photo stopped updating", "사이트 전용 (자동 확인 불가)": "Website only",
    "방금": "just now", "상태": "Status", "방송 시작": "Started", "시청자": "Viewers", "가능": "OK", "불가": "no", "사진 시각": "Photo time", "촬영": "taken", "출처": "Source", "확인 시각": "Checked", "날씨": "Weather",
    "여러 도시를 순환해서 연결할 수 없음": "Rotates between cities", "공항 관측": "Airport report", "가까운 공항 자료 없음": "No nearby airport data", "영상 제목": "Video title", "메모": "Note", "적설": "Snow depth", "코드": "Code",
    "예보": "Forecast", "관측": "Observed", "화면": "Video", "사람": "Human", "눈 없음": "No snow", "눈 확인": "Snow seen", "눈 안 보임": "No snow seen", "확인": "confirmed", "미리보기": "preview", "엇갈림": "conflicting",
    "공항 자료 없음": "no airport data", "자료뿐": "old data only", "볼 수 없음": "not available", "신호 없음": "no signal", "분석 대기": "waiting", "미리보기 확인 중": "checking preview",
    "미리보기가 옛 화면이라 분석 불가": "preview is outdated", "사진형은 눈발 분석 안 함": "not analyzed for photo cams",
    "여러 도시를 도는 방송이라 날씨를 대조할 수 없어요": "This stream rotates between cities, so weather can't be matched", "날씨 불러오는 중": "Loading weather",
    "쌓인 눈": "Snow on ground", "화면이 하얘요": "screen is white",
    "에서 보기": ": view", "사이트에서 라이브": "Watch on the site", "사이트": "Site", "유튜브": "YouTube",
    "■ 끄기": "■ Stop", "▶ 영상 켜기": "▶ Play", "영상 켜기": "Play", "미리보기가 지금 화면이 아니에요": "Preview is not live", "추천": "Pick",
    "전체": "All", "★ 메인": "★ Top", "메인": "Top", "🎄 광장·마켓": "🎄 Squares & Markets", "광장·마켓": "Squares & Markets", "눈·적설": "Snow", "영상 가능": "Video", "모든 나라": "All countries",
    "등록 캠": "Cameras", "실시간 확인": "Live now", "눈 확인된 곳": "Snow confirmed", "예보·관측만": "Forecast only", "예보·관측만 눈": "Forecast snow",
    "메리 크리스마스!": "Merry Christmas!", "지금 눈이 확인된 곳": "Snow confirmed now", "예보·관측으로 눈 가능": "Snow likely", "지금 눈 오는 마켓은 없어요": "No market has snow right now",
    "가장 추운 곳": "Coldest", "가장 포근한 곳": "Warmest", "영하인 곳": "Below freezing",
    "눈 가능 (근거 하나)": "Snow possible (one source)", "예보·관측 엇갈림": "Forecast and report disagree", "눈 그침·해제": "Snow stopped", "아직 눈 판정 기록이 없어요. 어딘가에 눈이 오기 시작하면 여기에 남아요.": "No snow records yet.",
    "눈 가능 (예보·관측)": "Snow possible", "예보와 관측이 엇갈려요": "Forecast and report disagree",
    "자료를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.": "Couldn't load data. Please try again shortly.",
    "예보·공항 관측에서 모두 눈이에요": "Both forecast and airport report snow", "예보로는 눈이 오고 있어요 (다른 근거는 아직 없음)": "Forecast says snow (no other source yet)",
    "큰 화면으로 보기": "Large view", "이전 캠": "Previous cam", "다음 캠": "Next cam", "YouTube 새 탭 ↗": "Open in YouTube ↗", "새 탭에서 열려요. 그 탭을 닫으면 관제실로 돌아와요": "Opens in a new tab", "✕ 닫기": "✕ Close", "새 탭에서 열기 ↗": "Open in new tab ↗",
    "공식 사이트를 그대로 보여줘요. 화면이 안 열리거나 불편하면 '새 탭에서 열기'를 눌러 주세요.": "This is the official site. If it doesn't load, use \"Open in new tab\".",
    "NORAD 산타 트래커": "NORAD Santa Tracker", "Google 산타 트래커": "Google Santa Tracker", "산타 출발!": "Santa is off!", "지금 지구를 돌며 선물을 나눠 주는 중이에요": "Delivering presents around the world",
    "산타 트래커": "Santa Tracker", "트래커 열기": "Tracker", "오늘은 크리스마스 이브예요": "It's Christmas Eve", "출발 시각은 공식 사이트에서 확인하세요": "Check the official site for the start time",
    "크리스마스 이브(12월 24일)까지": "Until Christmas Eve:",
    /* 도시 */
    "구사쓰": "Kusatsu", "그라마두": "Gramado", "뉘른베르크": "Nuremberg", "뉴버리포트": "Newburyport", "뉴욕": "New York", "더블린": "Dublin", "드레스덴": "Dresden", "레번워스": "Leavenworth", "레비": "Levi", "로바니에미": "Rovaniemi", "루체른": "Lucerne", "뮌스터": "Münster", "뮌헨": "Munich", "바덴바덴": "Baden-Baden", "바젤": "Basel", "보인 시티": "Boyne City", "브레멘": "Bremen", "브뤼셀": "Brussels", "빈": "Vienna", "삿포로": "Sapporo", "생모리츠": "St. Moritz", "서울": "Seoul", "세계 순환": "World tour", "스터지스": "Sturgis", "시타르트": "Sittard", "신트니클라스": "Sint-Niklaas", "아우데나르더": "Oudenaarde", "암스테르담": "Amsterdam", "에게르": "Eger", "예나": "Jena", "요엔수": "Joensuu", "잭슨": "Jackson", "취리히": "Zurich", "캔모어": "Canmore", "콜링우드": "Collingwood", "쾰른": "Cologne", "크란스카고라": "Kranjska Gora", "탈린": "Tallinn", "투르쿠": "Turku", "파리": "Paris", "프라하": "Prague", "휘슬러": "Whistler", "흐로닝언": "Groningen", "힐데스하임": "Hildesheim",
    /* 나라 */
    "한국": "Korea", "일본": "Japan", "핀란드": "Finland", "독일": "Germany", "오스트리아": "Austria", "벨기에": "Belgium", "네덜란드": "Netherlands", "체코": "Czechia", "스위스": "Switzerland", "프랑스": "France", "헝가리": "Hungary", "슬로베니아": "Slovenia", "에스토니아": "Estonia", "아일랜드": "Ireland", "미국": "USA", "브라질": "Brazil", "캐나다": "Canada", "폴란드": "Poland", "영국": "UK",
    /* 장소 */
    "경복궁·광화문 일대 (KT GiGAeyes)": "Gyeongbokgung & Gwanghwamun (KT GiGAeyes)", "서울광장 스케이트장·트리 (서울시 공식)": "Seoul Plaza rink & tree (official)", "광화문광장 (마켓·불빛 보기)": "Gwanghwamun Square (market & lights)", "오도리공원·TV타워 (아사히신문)": "Odori Park & TV Tower (Asahi)", "구사쓰 온천 유바타케 (마을 공식)": "Yubatake hot spring (official)", "산타클로스 마을 (시 공식)": "Santa Claus Village (official)", "엘프 빌리지": "Elf Village", "카우파토리 시장 광장": "Kauppatori Market Square", "마리엔 광장 (크리스트킨들마르크트)": "Marienplatz (Christkindlmarkt)", "시청 광장 (빈 크리스마스 마켓)": "Rathausplatz (Vienna Christmas Market)", "구시가 테레지엔 거리 (중앙광장 근처)": "Old town, Theresienstrasse", "프라우엔 교회·노이마르크트": "Frauenkirche & Neumarkt", "쾰른 대성당 (로날리 광장 마켓 옆)": "Cologne Cathedral", "마르크트 광장·시청 (관광청 공식)": "Market Square & Town Hall (official)", "마르크트 광장": "Market Square", "흐로테 마르크트 광장·시청 (크리스마스 마켓 부스)": "Grote Markt & Town Hall", "마르크트 광장 (NetcamViewer 4K PTZ)": "Market Square (NetcamViewer 4K PTZ)", "다운타운 (Boyne City Webcam)": "Downtown (Boyne City Webcam)", "메인 스트리트 (호텔 스터지스 앞, UDrive Tech)": "Main Street (UDrive Tech)", "시내 중심 (아베니다 다스 오르텐시아스 일대, Gramado TV)": "City centre (Gramado TV)", "그랑플라스 (시 공식 웹캠)": "Grand Place (official)", "구시가 광장·천문시계 (Hotel U Prince)": "Old Town Square & Astronomical Clock", "젝세로이텐 광장 등 (취리히 관광청)": "Sechseläutenplatz (Zurich Tourism)", "시내 (크리스트킨델스마르크트)": "City centre (Christkindlesmarkt)", "알자스 마르셰 광장 (시 공식)": "Market square (official)", "라인강·미틀레레 다리": "Rhine & Mittlere Bridge", "루체른 시내": "Lucerne centre", "생모리츠 마을·호수": "St. Moritz village & lake", "프라하성·카를교 (모차르트 호텔)": "Prague Castle & Charles Bridge", "도보 광장": "Pedestrian square", "마을 중심": "Village centre", "담 광장": "Dam Square", "흐로테 마르크트 광장": "Grote Markt", "탈린 시티캠": "Tallinn city cam", "템플 바": "Temple Bar", "바이에른풍 마을 다운타운 (관광청 공식)": "Bavarian village downtown (official)", "크리스 크링글 크리스마스 상점 앞": "Kris Kringl Christmas shop", "타운 스퀘어 (엘크뿔 아치)": "Town Square (antler arches)", "마켓 스퀘어": "Market Square", "올림픽 광장·빌리지 (관광청)": "Olympic Plaza & Village", "메인 스트리트": "Main Street", "다운타운 메인 거리 (시 공식)": "Downtown Main Street (official)", "타임스스퀘어 일대": "Times Square", "브라이언트 파크 윈터 빌리지 스케이트장": "Bryant Park Winter Village rink", "WorldCam 크리스마스 릴레이": "WorldCam Christmas relay", "산타마을 '24/7 스노우 워크'": "Santa Village '24/7 Snow Walk'",
    "서울시": "Seoul City", "이 시각 서울광장": "Seoul Plaza now", "곳": "", "현지": "local", "실패": "Failed", "예": "e.g."
  };

  /* 긴 문구부터 바꾼다. 짧은 낱말(3자 이하)은 다른 한글 낱말 속에서는 바꾸지 않는다 */
  var keys = Object.keys(D).sort(function (a, b) { return b.length - a.length; });
  var rules = keys.map(function (k) {
    if (k.length > 3) return [k, null];
    var e = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return [k, new RegExp("(^|[^가-힣])" + e + "(?![가-힣])", "g")];
  });
  function tr(s) {
    if (!/[가-힣]/.test(s)) return s;
    R.forEach(function (r) { s = s.replace(r[0], r[1]); });
    rules.forEach(function (r) {
      if (s.indexOf(r[0]) === -1) return;
      s = r[1] ? s.replace(r[1], function (m, p) { return p + D[r[0]]; }) : s.split(r[0]).join(D[r[0]]);
    });
    return s;
  }

  var ATTR = ["title", "aria-label", "placeholder", "alt"];
  function node(n) {
    if (n.nodeType === 3) {
      if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) return;
      var t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t;
      return;
    }
    if (n.nodeType !== 1 || n.id === "langBtn") return;
    ATTR.forEach(function (a) { var v = n.getAttribute(a); if (v) { var t = tr(v); if (t !== v) n.setAttribute(a, t); } });
    for (var c = n.firstChild; c; c = c.nextSibling) node(c);
  }
  node(document.body);
  document.title = tr(document.title);
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === "childList") m.addedNodes.forEach(node);
      else node(m.target);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();
