/* mex.guhaja.com 한국어 ↔ 영어. 메뉴·대문·사이드바의 정해진 문구만 바꾼다 (글 제목·본문은 그대로).
   언어: 직접 고른 값 > 브라우저 언어 */
(function () {
  if (window.__mexLang) return;
  var saved = null;
  try { saved = localStorage.getItem("mex-lang"); } catch (e) {}
  var lang = saved || (/^ko/i.test(navigator.language || "") ? "ko" : "en");
  window.__mexLang = lang;

  var D = {
    "오늘도 캐럴 한 곡, 마음은 늘 크리스마스": "One carol a day, Christmas all year", "캐럴만 듣는 남자": "Carol Listener", "에브리데이 크리스마스": "Everyday Christmas",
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

  /* TITLES START (titles_en.py 가 만든다) */
  var T = {
"크리스마스 트리 언제까지? 중세엔 2월 2일까지 장식했어요": "When to Take Down the Christmas Tree? In the Middle Ages, February 2",
"박싱데이 뜻, 크리스마스 다음 날 왜 세일과 축구를 할까": "What Is Boxing Day? Why Sales and Football Follow Christmas",
"크리스마스 송 냇 킹 콜, 한여름에 쓴 난로 앞 밤 이야기": "Nat King Cole's The Christmas Song: A Fireside Night Written in Midsummer",
"사과인 척한 유리공, 크리스마스 오너먼트는 가난한 유리공예가의 궁리에서 시작됐어요": "Glass Balls Posing as Apples: How a Poor Glassblower Started Christmas Ornaments",
"아직 못 본 러브 액츄얼리, 스케치북 장면만 아는 남자의 크리스마스 숙제": "I Still Haven't Seen Love Actually: My Christmas Homework",
"호두까기 인형 유래, 크리스마스이브 자정에 트리가 커지는 이유": "The Nutcracker: Why the Tree Grows at Midnight on Christmas Eve",
"노라드는 이렇게 크리스마스를 맞이하고 있더라, 레이더 화면으로 세는 D-14에서 D-7까지": "How NORAD Gets Ready for Christmas: Counting Down on the Radar",
"스누피 크리스마스 음악이 재즈인 이유, 피너츠 특집 속 금문교 라디오 한 곡 이야기": "Why Snoopy's Christmas Music Is Jazz: One Song on a Golden Gate Bridge Radio",
"패밀리맨, 크리스마스 아침에 다른 인생에서 눈을 뜬 남자": "The Family Man: Waking Up in Another Life on Christmas Morning",
"포인세티아 유래, 소녀 전설과 확인된 사실을 구분하고 겨울에 키우는 법까지": "Poinsettia: Legend vs. Fact, and How to Grow It in Winter",
"1914 크리스마스 휴전 실화, 영화 〈메리 크리스마스〉 속 장면은 어디까지 사실일까": "The 1914 Christmas Truce: How True Is the Film Joyeux Noël?",
"산타클로스 유래, 빨간 옷은 코카콜라가 만들었을까? 4세기 성 니콜라스에서 1931년 광고까지 사실과 전설 구분": "Did Coca-Cola Invent Santa's Red Suit? From St. Nicholas to the 1931 Ads",
"크리스마스 리스 유래와 의미, 승리의 월계관이 현관문 장식이 되기까지": "The Christmas Wreath: From Victory Laurel to Front Door",
"부쉬 드 노엘 뜻과 유래, 불 피우던 장작이 크리스마스 케이크가 된 사연": "Bûche de Noël: How the Yule Log Became a Christmas Cake",
"머라이어 캐리 캐럴 All I Want for Christmas Is You, 차트에도 못 오르던 노래가 25년 만에 1위": "All I Want for Christmas Is You: No. 1 After 25 Years",
"크리스마스 카드 유래, 1843년 밀린 답장 때문에 만든 첫 카드가 와인 잔으로 욕먹은 사연": "The First Christmas Card of 1843 and the Wine Glass Scandal",
"2026 노라드 산타 추적 한국 시간, 지도는 24일 저녁 6시·전화는 밤 8시": "NORAD Tracks Santa 2026 in Korea Time: Map at 6 PM, Phones at 8 PM on the 24th",
"진저브레드 유래, 엘리자베스 1세의 사람 모양 쿠키부터 헨젤과 그레텔 과자집까지": "Gingerbread: From Elizabeth I's Cookie People to Hansel and Gretel",
"한강 크리스마스 마켓 2026, 12월 24~27일 뚝섬 나흘만: 무료·예약 없이 가는 법과 몇 시에 갈까": "Han River Christmas Market 2026: Four Days at Ttukseom, Free, No Booking",
"겨우살이 아래 키스 유래, 1784년 영국 기록부터 캐롤 가사 속 mistletoe까지": "Kissing Under the Mistletoe: From 1784 England to Carol Lyrics",
"크리스마스가 12월 25일인 이유, 성경에 없는 날짜와 354년 로마 달력 두 줄": "Why December 25? A Date Not in the Bible and a Roman Calendar of 354",
"크리스마스 양말 유래, 세 자매의 양말에 금화가 떨어졌다는 성 니콜라스 전설과 확인된 사실": "Christmas Stockings: The St. Nicholas Gold Coin Legend and the Facts",
"크리스마스 캔디케인 유래, 지팡이 사탕에 얽힌 이야기": "The Story Behind the Candy Cane",
"호랑가시나무가 크리스마스 식물이 된 이유, 로마 축제 화환이 가시관 이야기가 된 사연과 키울 때 주의할 점": "Why Holly Means Christmas: Roman Wreaths, the Crown of Thorns, and Care Tips",
"2026 록펠러 크리스마스 트리 점등식 현장, 이재(EJAE)가 노래한 밤 5만 개 전구가 켜졌어요": "Rockefeller Tree Lighting 2026: EJAE Sang and 50,000 Lights Came On",
"루돌프 사슴코 유래, 백화점 무료 책자로 시작한 1939년 이야기와 빨간 코가 퇴짜 맞을 뻔한 사연": "Rudolph: A 1939 Store Giveaway and the Red Nose That Was Almost Rejected",
"2026 서울 크리스마스 마켓 예약·운영 일정 비교, 예약 받는 곳은 6곳 중 2곳": "Seoul Christmas Markets 2026: Only 2 of 6 Take Reservations",
"어드벤트 캘린더 유래, 12월 1일에 여는 이유와 문도 초콜릿도 없던 첫 달력": "The Advent Calendar: Why December 1, and the First One Had No Doors or Chocolate",
"크리스마스 트리 유래와 의미, 1605년 독일 거실의 전나무가 1848년 삽화 한 장으로 영국에 퍼졌어요": "The Christmas Tree: From a German Parlor in 1605 to Britain in 1848",
"서래마을 크리스마스 마켓, 은행나무공원이 파리15구공원이 된 사연 (제24회)": "Seorae Village Christmas Market (24th): How a Ginkgo Park Became Paris 15e Park",
"징글벨 유래와 뜻, 원래 캐럴이 아니었는데 1965년 우주에서 처음 연주됐어요": "Jingle Bells: Not Written as a Carol, Played in Space in 1965",
"화이트 크리스마스 탄생 이야기, 크로스비는 \"걱정할 게 없겠네요\" 했는데 5천만 장이 팔렸어요": "White Christmas: Crosby Said No Problem, Then It Sold 50 Million",
"고요한 밤 거룩한 밤 탄생 이야기, 오르간이 고장 나서 만든 노래라는 말은 사실일까?": "Silent Night: Was It Really Written Because the Organ Broke?",
"캐럴 유래, 원래는 손잡고 돌며 추던 춤노래였어요: 중세에서 '고요한 밤', 한국 새벽송까지": "Carols Began as Dance Songs: From the Middle Ages to Silent Night and Korea",
"뱅쇼와 글뤼바인 차이: 이름이 둘인 이유, 2천 년 유래, 나라별 이름 7가지": "Vin Chaud vs. Glühwein: Two Names, 2,000 Years, and 7 Variations",
"글뤼바인(뱅쇼) 유래부터 마켓 가격 3.5~5유로, 집에서 만드는 법 5단계": "Glühwein: History, Market Prices of €3.5–5, and a 5-Step Recipe",
"2026 뮌헨 크리스마스 마켓 11월 20일 개막, 22일 일요일은 문 닫아요: 운영 시간·트리 점등·크람푸스·가는 길 총정리": "Munich Christmas Market 2026: Opens Nov 20, Closed Sunday the 22nd",
"슈톨렌·파네토네 말고도 있어요, 세계 크리스마스 빵 8가지 (유래·맛·간단 레시피·한국에서 구하는 곳)": "Beyond Stollen and Panettone: 8 Christmas Breads of the World",
"제주 바이나흐튼 크리스마스 박물관·마켓 2026 총정리 | 11.21 개막, 입장료·시간·주차": "Jeju Weihnachten Christmas Museum & Market 2026: Tickets, Hours, Parking",
"잠실 크리스마스 마켓 11월 19일 개막, 일반 입장은 무료인데 예약은 3번에 나눠 열려요": "Jamsil Christmas Market Opens Nov 19: Free Entry, Reservations in 3 Rounds",
"2026 제15회 유러피언 크리스마스 마켓 성북구청 12월 5~6일, 참가 16개국·장소·가는 길·주차 총정리": "15th European Christmas Market in Seongbuk, Dec 5–6, 2026: 16 Countries",
"크리스마스 트리 꾸미기 전 점검 순서: 전구 확인·놓을 자리·오너먼트 달기 (소방·NFPA 기준)": "Before You Decorate the Tree: Lights, Placement, Ornaments (Fire Safety)",
"2026 롯데월드 어드벤처 크리스마스 11월 21일 개막, 퍼레이드 시간·마법 성냥 공연·매직캐슬 맵핑·이용권 가격 총정리": "Lotte World Christmas 2026: Parade Times, Shows, and Ticket Prices",
"2026 크리스마스 케이크 예약, 호텔·베이커리별 얼리버드 마감일과 할인": "Christmas Cake Pre-orders 2026: Early-Bird Deadlines and Discounts",
"2026 서울 크리스마스 마켓·빛축제 날짜순 일정표(11월 9일 기준): 더현대 11/10·잠실 11/19·광화문 12/11·뚝섬 12/24": "Seoul Christmas Markets and Light Festivals 2026: Schedule by Date",
"2026 신세계 본점 크리스마스 미디어 파사드 공개: 운영 일정, 3D 영상 스토리, 마켓 일정": "Shinsegae Christmas Media Facade 2026: Dates, 3D Story, and Market",
"밤하늘 수놓은 빛의 천사들… 2026 런던 리젠트 스트리트 크리스마스 조명 점등식": "Angels of Light: Regent Street Christmas Lights 2026, London",
"2026 요코하마 아카렌가 창고 크리스마스 마켓 11월 20일 개막, 운영 시간·입장료·티켓 구매법·빛 연출 시간표 총정리": "Yokohama Red Brick Christmas Market 2026: Hours, Tickets, Light Shows",
"2026 부다페스트 크리스마스 마켓 11월 13일 개막, 어드벤트 바실리카·뵈뢰슈마르티 광장 운영 시간·연말 일정 총정리": "Budapest Christmas Markets 2026: Basilica and Vörösmarty Square",
"2026 뉴욕 록펠러센터 크리스마스 트리, 벌목 현장과 12월 점등식 일정": "Rockefeller Center Tree 2026: The Felling and the Lighting Date",
"손수레 카드가 그립다면… 11월에 먼저 만나는 군산 개복동 ‘크리스마스 이이이~브’ 소": "Missing Old Street-Cart Cards? An Early Christmas Eve in Gunsan",
"2026 프라하 크리스마스 마켓 11월 28일 개막, 구시가·바츨라프 광장 운영 시간·동네 마켓 기간·위치 총정리": "Prague Christmas Markets 2026: Old Town, Wenceslas Square and Local Markets",
"\"가짜 수염은 사절합니다\" 리우 예수상에 모인 브라질 산타 학교 55명의 특별한 졸업식": "No Fake Beards: 55 Santas Graduate at Rio's Christ the Redeemer",
"2026 드레스덴 슈트리첼마르크트 11월 25일 개막, 운영 시간·주말 테마 축제·트리와 슈톨렌 총정리": "Dresden Striezelmarkt 2026: Hours, Weekend Events, Tree and Stollen",
"2026 세계의 이른 크리스마스: 베네수엘라 도심 조명 축제와 런던 세인트 판크라스 피라미드 트리": "Early Christmas 2026: Venezuela's Lights and London's Pyramid Tree",
"별빛과 짚으로 엮은 겨울의 온기, 2026 갤러리아 명품관 로로피아나 크리스마스트리": "Starlight and Straw: The Loro Piana Tree at Galleria, Seoul",
"2026 스트라스부르 크리스마스 마켓 11월 27일 개막, 운영 시간·광장별 위치·대형 트리·파리에서 가는 법 총정리": "Strasbourg Christmas Market 2026: Opens Nov 27, Squares and the Giant Tree",
"2026 에버랜드 크리스마스 판타지 개막 전 정리: 확인된 요금·주차와 작년 일정": "Everland Christmas Fantasy 2026: Prices, Parking and Last Year's Schedule",
"2026 크리스마스 백화점 3사 총정리: 롯데 점등·신세계 파사드·더현대 예약·타임스퀘어 일정 비교": "Korea's Big 3 Department Stores at Christmas 2026: Lights and Reservations",
"2026 롯데백화점 본점 크리스마스 점등 개막! 15m 하트 트리·미디어쇼·점등시간 총정리": "Lotte Department Store Lights Up 2026: The 15 m Heart Tree and Media Show",
"2026 이천 시몬스 테라스 크리스마스 트리 점등! 예약·운영시간·주차와 역대 트리 변천사": "Simmons Terrace Tree 2026, Icheon: Reservations, Parking and Past Trees",
"2026 신세계백화점 강남점 크리스마스 마켓 10월 30일 오픈, 운영 시간·위치·작년 구성 총정리": "Shinsegae Gangnam Christmas Market 2026: Opens Oct 30",
"쾰른 대성당 크리스마스 마켓 오늘 개막, 월요일은 11~21시 · 22일 일요일 휴장 (12월 23일까지)": "Cologne Cathedral Christmas Market Opens: Hours and Closing Day",
"2026 부산 크리스마스 빌리지 11월 26일 개막, 올해는 유료 티켓제: 입장료·운영 요일·입장 시간·가는 길 총정리": "Busan Christmas Village 2026: Opens Nov 26, Now Ticketed",
"2026 서울윈터페스티벌 12월 11일 개막, 서울빛초롱축제·스케이트장·서울라이트 DDP 일정 총정리": "Seoul Winter Festa 2026: Lantern Festival, Skating and Seoul Light DDP",
"2026 광화문 마켓 12월 4일 아니고 12월 11일 개막: 일정 변경, 시즌1·2·3 날짜 총정리": "Gwanghwamun Market 2026 Moves to Dec 11: Season Dates",
"2026 스타벅스 크리스마스 시즌 메뉴 10월 22일 출시, 윈터 e-프리퀀시 증정품·예약 일정 총정리": "Starbucks Korea Holiday Menu 2026: e-Frequency Gifts and Dates",
"2026 디즈니 인 콘서트 비욘드 더 매직 12월 25일 예술의전당 개최, 티켓 가격·출연진·예매처 총정리": "Disney in Concert Beyond the Magic: Dec 25, Seoul Arts Center",
"2026 유니버설발레단 호두까기인형 국내 초연 40주년, 12월 17일 세종문화회관 개막·티켓 가격·박상원 출연 회차 총정리": "The Nutcracker 2026: Universal Ballet's 40th Anniversary in Seoul",
"2026 롯데타운 라이트 12월 공개, 명동 롯데백화점 미디어파사드 11월 티저·규모·위치 총정리": "Lotte Town Light 2026: Myeongdong Media Facade Preview",
"2026 서울랜드 크리스마스 마켓 10월 17일 오픈, 10월 24일 부스 확대·쇼킹산타 공연 11월 6일 총정리": "Seoul Land Christmas Market 2026: Opening, Expansion and Santa Show",
"2026 빈 크리스마스 마켓 11월 6일부터 개막, 주요 마켓 12곳 날짜·시간 총정리": "Vienna Christmas Markets 2026: 12 Major Markets, Dates and Hours",
"2026 뉘른베르크 크리스마스 마켓 11월 27일 개막, 개장 시간·교통·구역별 일정 총정리": "Nuremberg Christkindlesmarkt 2026: Hours, Transport and Areas",
"2026 도쿄 디즈니랜드·디즈니씨 크리스마스 11월 11일부터 12월 25일, 퍼레이드·불꽃놀이 일정 총정리": "Tokyo Disneyland & DisneySea Christmas 2026: Parades and Fireworks",
"2026 크리스마스 씰 발행, 한 장 3,000원 씰은 어디서 어떻게 살까요? (대한결핵협회 모금 안내)": "2026 Christmas Seals in Korea: Where and How to Buy",
"2026 록펠러 크리스마스 트리 11월 7일 도착, 12월 2일 점등 일정 총정리": "Rockefeller Christmas Tree 2026: Arrival Nov 7, Lighting Dec 2",
"뉴욕 연말에 시동을 걸다, 크리스마스 전령 라디오 시티 로케츠 무용단 리허설": "New York Gets Ready: The Rockettes in Rehearsal",
"2026 더현대 서울 크리스마스 빌리지 11월 10일 오픈, 1차 사전예약 11월 5일·더현대Hi 앱 준비 가이드": "The Hyundai Seoul Christmas Village 2026: Reservation Guide",
"2026 롯데콘서트홀 크리스마스 콘서트 〈유키 구라모토와 친구들〉 10월 13일 티켓 오픈 안내": "Yuhki Kuramoto Christmas Concert 2026 at Lotte Concert Hall: Tickets",
"2026 크리스마스 시즌 소식 모음: 확정된 일정과 공식 발표 전 소식 정리": "Christmas 2026 News: Confirmed and Upcoming",
"Wham! 라스트 크리스마스 비하인드 스토리, 한여름 방에서 피어난 영원한 겨울 캐럴": "Wham!'s Last Christmas: A Winter Classic Born on a Summer Day",
"크리스마스 전날 밤, 200년 전 산타클로스의 전설을 바꾼 한 편의 시 이야기": "The Poem That Changed Santa Claus 200 Years Ago",
"머라이어 캐리 2026 크리스마스 투어! 런던·버밍엄·맨체스터 CHRISTMASTIME 공연 & 티켓 예매 총정리": "Mariah Carey Christmas Tour 2026: UK Shows and Tickets",
"2026 크리스마스 영화 라인업 총정리: 스크루지 극장 개봉부터 넷플릭스 신작까지! 🎬🎄": "Christmas Movies 2026: From Scrooge to Netflix",
"매일 설레는 크리스마스 실시간 카운트다운을 알려주는 곳을 소개할게요": "A Live Christmas Countdown to Enjoy Every Day",
"[한국의 첫 크리스마스] 1887년, 조선에 찾아온 첫 번째 산타클로스와 다정한 일기": "Korea's First Christmas: Santa Arrives in Joseon, 1887",
"1933년 경성 신문이 들려주는 이야기, 그 시절 ‘싼타크로스’와 성탄 원문 엿보기": "Santa Claus in a 1933 Seoul Newspaper",
"영국 고택 정원에 펼쳐진 마법, 팀 버튼의 ‘크리스마스 악몽’ 라이트 트레일 소식 (Arley Hall)": "Tim Burton's The Nightmare Before Christmas Light Trail at Arley Hall",
"[2026 코스트코 크리스마스] 9월에 미리 만나는 설렘, 추천 장식 용품 5가지": "Costco Christmas 2026: 5 Decorations Spotted in September",
"통금이 있던 시절, 크리스마스 이브의 밤은 왜 유독 특별했을까요?": "Christmas Eve in the Days of the Curfew",
"한국의 크리스마스는 언제부터 빨간 날이었을까? 🎄 80년 전 달력의 비밀": "When Did Christmas Become a Holiday in Korea?",
"\"크리스마스에 웬 추리?\" 1923년 신문에서 찾아낸 100년 전 성탄절": "A Christmas Mystery? A 100-Year-Old Holiday from 1923",
"화천 산타클로스우체국, 산타에게 편지를 보내고 크리스마스를 기다리는 곳": "Hwacheon Santa Post Office: Write to Santa",
"《폴라 익스프레스》의 역설, 크리스마스 명작이 왜 이렇게 무서울까?": "The Polar Express: Why Is a Christmas Classic So Eerie?",
"산타클로스는 어떻게 하룻밤 만에 지구를 돌까? 🎄 추진체가 있었다.": "How Does Santa Circle the Globe in One Night?",
"9월부터 크리스마스? 필리핀의 4개월 축제 ‘BER Months’ 이야기": "Christmas from September: The Philippines' BER Months",
"망치 하나로 빙산을 정복하던 추억의 팩 게임 🏔️ 아이스 클라이머 (웹에서 바로 하기)": "Retro Game: Ice Climber (Play in Your Browser)",
"BGM 자동 재생되는 추억의 고전 게임 🐧 남극탐험 (웹에서 바로 하기)": "Retro Game: Antarctic Adventure (Play in Your Browser)",
"추억의 8비트 고전 게임 ⛷️ 레트로 스키 (설치 없이 웹에서 바로 하기)": "Retro 8-bit Ski Game (Play in Your Browser)",
"❄️ 추억의 눈싸움 게임 '스노우크래프트(SnowCraft)' 무설치 웹 플레이": "SnowCraft Snowball Fight (Play in Your Browser)",
"한국의 크리스마스 시즌은 언제부터일까? 🎄": "When Does the Christmas Season Start in Korea?",
"조니 뎁 주연 크리스마스 영화 '에비니저(Ebenezer, 2026)' 출연진 및 예고편 총정리": "Ebenezer (2026) with Johnny Depp: Cast and Trailer",
"2026년 미국 크리스마스 우표 공개, 올해는 달콤한 슈가 쿠키": "US Christmas Stamps 2026: Sugar Cookies",
"[송도] 현대프리미엄아울렛 크리스마스 2025 & 주차 꿀팁 | Songdo Outlet Xmas Guide": "Hyundai Premium Outlet Songdo at Christmas 2025: Parking Tips",
"2025 제2회 경춘선 공릉숲길 크리스마스 마켓: 일정, 라인업, 주차 정보 완벽 분석": "Gongneung Forest Road Christmas Market 2025: Schedule and Parking",
"2025 성북 유러피언 크리스마스 마켓: 일정, 변경된 장소, 주차 팁 총정리": "Seongbuk European Christmas Market 2025: Schedule and New Venue",
"2025년 신세계백화점 본점 크리스마스 미디어 파사드 정보를 한눈에": "Shinsegae Main Store Media Facade 2025 at a Glance",
"2025년 제주의 크리스마스 마켓 바이나흐튼 박물관 추천해요 | 11.22~12.25 무료입장": "Jeju Weihnachten Museum Christmas Market 2025: Free Entry",
"75년을 기다린 기적 — 2025 록펠러센터 크리스마스 트리의 진짜 이야기": "The 2025 Rockefeller Tree: A 75-Year Wait",
"2025 서래마을 프렌치 크리스마스 마켓 - 한국 속 작은 유럽의 겨울": "Seorae Village French Christmas Market 2025",
"[2025 최신] 영등포 타임스퀘어 크리스마스 방문 전 필독! 포토존 & 이벤트 일정": "Times Square Yeongdeungpo Christmas 2025: Photo Spots and Events",
"2025 서울 연말 나들이 추천｜더현대서울 해리의 크리스마스 공방부터 타임스퀘어 트리까지": "Seoul Year-End Outing 2025: The Hyundai Seoul to Times Square",
"✨ 올겨울 부산이 빛으로 물든다! 민락수변공원 ‘밀락 루체 페스타’": "Millak Luce Festa: Busan's Winter Lights",
"2025 잠실 롯데월드몰 크리스마스 마켓 총정리, 똔뚜와 나탈리 레테의 스위트 홀리데이": "Lotte World Mall Christmas Market 2025",
"[예약 필독 가이드] 동화 속으로 예약 입장: 더현대 서울 '해리의 크리스마스 공방' 입장권 사수 전략": "The Hyundai Seoul 2025: How to Reserve Harry's Christmas Workshop",
"울산대공원에 '크리스마스 마켓'이 열린다고? ✨'울산의 밤'을 수놓을 낭만적인 겨울 야시장 정보 총정리!": "Ulsan Grand Park Christmas Night Market",
"영등포 타임스퀘어 크리스마스 2025": "Times Square Yeongdeungpo Christmas 2025",
"코스트코에 벌써 크리스마스가? 추석에 만난 홀리데이 장식템 미리보기! 🎄✨": "Christmas Already at Costco: Holiday Decor Preview",
"동화 속 주인공처럼✨ 일년 내내 크리스마스인 국내 여행지 5": "5 Places in Korea Where It's Christmas All Year",
"9월에 만난 코스트코 크리스마스! 멜로디 티비 실물 영접 후기": "Costco Christmas in September: The Melody TV",
"Explore Bruges & Ghent Christmas Markets Aboard a Magical CroisiEurope River Cruise": "Explore Bruges & Ghent Christmas Markets Aboard a Magical CroisiEurope River Cruise",
"캐나다 퀘벡: 1년 365일 크리스마스 마법이 펼쳐지는 곳, 라 부티크 드 노엘 드 퀘벡!": "Quebec's La Boutique de Noël: Christmas All Year",
"2월의 크리스마스: 콜롬비아 퀴나마요의 독특한 축제 이야기 (February Christmas: The Unique Festival Story of Quinamayó, Colombia)": "Christmas in February: The Festival of Quinamayó, Colombia",
"올해 크리스마스, NORAD와 함께 산타를 실시간으로 추적해보세요": "Track Santa Live with NORAD This Christmas",
"크리스마스의 대표 식물 미슬토: 유래, 역사, 그리고 사랑을 나누는 키스의 의미": "Mistletoe: History and the Meaning of the Kiss",
"예수 탄생일과 성탄절의 진실 12월 25일의 역사적 기원과 의미": "December 25: The History Behind the Date of Christmas",
"입장료 무료, 2024 로맨틱 한강 크리스마스 마켓에서 즐겁게 보내세요": "Han River Romantic Christmas Market 2024: Free Entry",
"2024 경춘선 크리스마스 마켓의 모든 정보 및 일정 보기": "Gyeongchun Line Christmas Market 2024: Schedule",
"2024 서래마을 크리스마스 장터: 가족과 함께하는 유럽 프랑스 감성 나들이": "Seorae Village Christmas Market 2024",
"여주 루덴시아 크리스마스 축제: 할인 방법으로 더 저렴하게 즐기세요!": "Yeoju Rudensia Christmas Festival: How to Save",
"타임빌라스 수원에서 만나는 환상적인 유럽 정통 크리스마스 마켓": "European Christmas Market at Time Villas Suwon",
"2024 성북구 유러피언 크리스마스 마켓 전체 일정과 참여 방법": "Seongbuk European Christmas Market 2024",
"마이클 부블레와 빙 크로스비의 마법 \"White Christmas\"": "White Christmas: Michael Bublé and Bing Crosby",
"롯데월드몰, 역대 최대 규모의 크리스마스 마켓 개장! 다양한 정보와 즐길 거리 가득! (티켓 구매 방법 안내 포함)": "Lotte World Mall's Biggest Christmas Market: Tickets and Highlights",
"🎄 롯데월드에서 스누피와 함께하는 특별한 크리스마스 축제!": "Snoopy Christmas Festival at Lotte World",
"2024 오산시 해피 산타마켓: 크리스마스의 마법 같은 순간을 경험하세요!": "Osan Happy Santa Market 2024",
"부산의 화이트 크리스마스: 아난티 트리 빌리지 방문 정보와 팁": "White Christmas in Busan: Ananti Tree Village",
"가족과 함께하는 따뜻한 연말, 시몬스 테라스의 마법 같은 크리스마스!": "A Warm Year-End at Simmons Terrace",
"구리시 2024 크리스마스트리 점등식 행사 정보 알립니다.": "Guri Christmas Tree Lighting 2024",
"대구 테마파크 이월드, 크리스마스 시즌 축제 ‘미라클 토이스토어’ 특별할인 및 혜택보기": "E-World Daegu Christmas Festival: Miracle Toy Store",
"방탄소년단 뷔, 빙 크로스비와 ‘화이트 크리스마스’ 함께 부른다": "BTS's V Sings White Christmas with Bing Crosby",
"제주 바이나흐튼 크리스마스 박물관 크리스마스마켓 오픈 정보": "Jeju Weihnachten Museum Christmas Market Opens",
"프랑스의 정취를 느끼는 청도 프로방스 크리스마스 축제, 꼭 알아야 할 행사 정보!": "Cheongdo Provence Christmas Festival",
"연말의 설렘을 미리 느끼세요! 용마루길 크리스마스 축제": "Yongmaru-gil Christmas Festival",
"록펠러 센터 크리스마스 트리의 역사와 2024 점등식 정보를 알려드릴게요": "The Rockefeller Center Tree: History and the 2024 Lighting",
"2024 더현대 서울 크리스마스 테마: '움직이는 대극장' 예약 방법 및 정보": "The Hyundai Seoul Christmas 2024: How to Reserve",
"크리스마스 덕후가 블로그를 개설합니다.": "A Christmas Fan Opens a Blog",
"레번워스 크리스마스 마을, 기차가 떠난 산골이 불빛 명소가 된 사연": "Leavenworth Christmas Village: How a Town the Railroad Left Behind Became a Village of Lights"
};
  /* TITLES END */
  /* EXTRA */
  var X = {
"캐럴을 사랑하는 평범한 남자. 좋아하는 캐럴과 일상 속 따뜻한 순간들을 기록합니다.": "An ordinary man who loves carols, writing about favorite songs and warm everyday moments.",
"🎵 12월이 아니어도 캐럴 한 곡으로 크리스마스를 즐기는 블로그입니다. 캐럴과 크리스마스 풍습의 유래, 명소·마켓·영화·라이브캠까지 일상 속 연말의 설렘을 나눌 이야기를 모읍니다.": "🎵 A blog that enjoys Christmas with a carol, even outside December: carols, traditions, markets, movies and live cams.",
"2026크리스마스": "Christmas 2026",
"냇 킹 콜": "Nat King Cole",
"독일": "Germany",
"러브 액츄얼리": "Love Actually",
"차이콥스키": "Tchaikovsky"
};
  function tr(s) {
    var t = s.trim(); if (!t || !/[가-힣✕]/.test(t)) return s;
    if (Object.prototype.hasOwnProperty.call(D, t)) return s.replace(t, D[t]);
    var m = t.match(/^지금 방송 중 (\d+)곳 · (?:눈 오는 곳 (\d+)곳 ❄|눈은 아직 없어요)$/);
    if (m) return s.replace(t, m[1] + " live now · " + (m[2] ? "snow at " + m[2] + " ❄" : "no snow yet"));
    var k = t.replace(/\s+/g, " ");
    if (Object.prototype.hasOwnProperty.call(X, k)) return s.replace(t, X[k]);
    var m = k.match(/^(\S+ )?(\d{4})년 (\d{1,2})월 (\d{1,2})일$/);
    if (m) return s.replace(t, (m[1] || "") + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[m[3] - 1] + " " + (+m[4]) + ", " + m[2]);
    m = k.match(/^(\S+ )?최신 글 (\d+)개$/);
    if (m) return s.replace(t, (m[1] || "") + "Latest " + m[2] + " posts");
    if (Object.prototype.hasOwnProperty.call(T, k)) return s.replace(t, T[k]);
    return s;
  }
  function node(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || (p.closest && p.closest(".post-body, #xl-data, h1.post-title, h3.post-title.entry-title"))) return;
      var v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }

  /* 관제실도 같은 언어로 연다 (창이 붙자마자 주소를 바꾼다) */
  function frames() {
    document.querySelectorAll('iframe[src^="https://syk1792.github.io/snow-watch/"]').forEach(function (f) {
      if (f.dataset.mexLang) return;
      f.dataset.mexLang = "1";
      f.src = "https://syk1792.github.io/snow-watch/?lang=" + lang;   // 아직 불러오기 전이라 기록이 늘지 않는다
    });
  }

  function start() {
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "mexLangBtn";
    btn.textContent = lang === "en" ? "한국어" : "English";
    btn.setAttribute("aria-label", lang === "en" ? "한국어로 보기" : "View in English");
    var css = document.createElement("style");
    css.textContent = "#mexLangBtn{position:fixed;right:16px;top:52px;z-index:9000;background:#4a0e17;color:#f5ecd9;border:1px solid #cfa874;border-radius:18px;padding:7px 14px;font:600 13px sans-serif;cursor:pointer}" + (lang === "en" ? ".mex-latest-excerpt{display:none !important}" : "") + "@media (max-width:768px){#mexLangBtn{top:auto;bottom:124px;right:10px;padding:6px 11px;font-size:12px}}";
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
