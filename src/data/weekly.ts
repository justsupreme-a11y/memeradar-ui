// 주간 밈 데이터. 매주 맨 앞에 새 항목을 추가한다.
export type WeeklyMeme = {
  name: string;
  status: "뜨는 중" | "정점" | "끝물";
  meaning: string;
  example: string;
  origin: string;
  brand: string;
  links: { label: string; url: string }[];
};

const goguma = {
  label: "고구마팜 11월 밈 모음",
  url: "https://gogumafarm.kr/%EC%9C%A0%ED%96%89-%EB%B0%88-%EC%86%8C%EA%B0%9C-%E2%86%90-%EC%9D%B4-%EB%B6%80%EB%B6%84-%EC%A7%84%EC%A7%9C-%EA%B0%90%EB%8F%99-2026%EB%85%84-11%EC%9B%94-%EC%B5%9C%EC%8B%A0-%EB%B0%88-%EB%AA%A8%EC%9D%8C/",
};

const hsad = {
  label: "HSAD 월간 밈 12월 편",
  url: "https://blog.hsad.co.kr/3807",
};

const careet = {
  label: "캐릿 플랫폼별 급상승 밈",
  url: "https://www.careet.net/2057",
};

export const WEEKS: { title: string; range: string; asOf: string; memes: WeeklyMeme[] }[] = [
  {
    title: "12월 3주",
    range: "12.14 ~ 12.20",
    asOf: "2026.12.20",
    memes: [
      { name: "딥웹갈비", status: "정점", meaning: "울산 갈빗집 67세 사장님이 직접 찍은 B급 홍보 릴스. 과한 밝기·노이즈 탓에 공포영화 같다며 붙은 별명(다크웹갈비)", example: "광고는 모르겠고 딥웹갈비 감성으로 갑니다", origin: "인스타그램 홍보 릴스(밝기 과다 영상 344만 회). 의자 비보잉 영상은 12/19 기준 1,110만 회", brand: "주의. 실제 가게·인물 영상 무단 사용 금지. 투박한 셀프 홍보 톤만 참고",
        links: [{ label: "트렌드어워드 #677", url: "https://maily.so/trendaword/posts/x1zg6qk5rqg" }, { label: "뉴스1 비보잉 1100만뷰", url: "https://www.news1.kr/society/general-society/6392292" }] },
      { name: "산타 ❌ 사탄 ✅", status: "뜨는 중", meaning: "기대한 것과 정반대가 왔을 때 쓰는 연말 반전 댓글", example: "크리스마스 선물 기다렸는데 산타 ❌ 사탄 ✅ (야근)", origin: "유튜버 이라경의 눈길 'Last Christmas' 쇼츠가 해외 SNS에서 재주목, 댓글 “SANTA ❌ SATAN ✅”", brand: "주의. 연말 반전 카피로만 활용. 실존 유튜버 얼굴·목소리 사용 금지",
        links: [{ label: "트렌드어워드 #678", url: "https://maily.so/trendaword/posts/xyowyp12z28" }] },
      { name: "이 마을에서는 ○○이 이장님임", status: "뜨는 중", meaning: "빈칸의 대상을 마을 이장님으로 선언하는 설정 숏폼. 반려동물·캐릭터·기업 등 무엇이든 넣음", example: "이 마을에서는 우리 집 고양이가 이장님임", origin: "해외 틱톡 @larpniverse의 'In this town' 썰 영상 번역. 허경환 버전 X 200만 회", brand: "가능. 브랜드 캐릭터·마스코트 세계관 소개에 적합. 연예인 이름 무단 사용은 지양",
        links: [{ label: "트렌드어워드 #679", url: "https://maily.so/trendaword/posts/8do7pmldogq" }] },
    ],
  },
  {
    title: "12월 2주",
    range: "12.7 ~ 12.13",
    asOf: "2026.12.13",
    memes: [
      { name: "라우럴", status: "정점", meaning: "“Louder(더 크게)”가 “라우럴”로 들린 말. 더 크게 호응해 달라는 장난스러운 외침", example: "연말 세일 시작합니다. 라우럴.", origin: "블랙핑크 지수, 11/8 SBS 인기가요 무대 전 팬 호응 유도 멘트", brand: "가능. 넷플릭스·왓챠 등 이미 사용. 무대 영상·사진은 사용 금지",
        links: [hsad, { label: "트렌드어워드 해설", url: "https://maily.so/trendaword/posts/wdr98q59olx" }] },
      { name: "난 여기서 이런 선택을 해버려", status: "뜨는 중", meaning: "별것 아닌 선택을 대단한 결단처럼 뜸 들여 말하기", example: "점심 메뉴? 난 여기서… 이런 선택을 해버려. 국밥.", origin: "웹예능 ‘예능의 기원’ 2화 (11/18 업로드)", brand: "가능. 신메뉴·추천템 소개에 적합. 원본 장면·자막 캡처는 지양", links: [careet] },
      { name: "맘마먹음이", status: "뜨는 중", meaning: "갓 태어난 아기 동물. 요즘은 좋아하는 사람의 어린 시절 사진에도 씀", example: "우리 집 고양이 맘마먹음이 시절", origin: "2024년 X 유저의 그림과 트윗, 최근 재확산", brand: "가능. 반려동물·회고 콘텐츠에 적합. 원작 그림 사용 금지", links: [hsad] },
      { name: "라면말먹", status: "뜨는 중", meaning: "라면을 국물 없이 넓은 접시에 펼쳐 말려 먹는 방식. “○○ 우유말먹”으로 변형", example: "이번 주말은 라면말먹 도전", origin: "개그맨 유영우의 “라면은 말려 먹는 거다” 발언, 최근 재화제", brand: "가능. 식품·F&B 레시피 콘텐츠. 드라이기 사용 등 안전 문제 있는 연출은 제외", links: [hsad] },
      { name: "POV: 빌런인데 ~일 때", status: "뜨는 중", meaning: "자신을 빌런으로 설정해 등장한 뒤 이미지가 무너지는 반전 숏폼", example: "POV: 빌런인데 월요일 아침일 때", origin: "숏폼 포맷 (최초 게시물 미확인)", brand: "가능. 사내·브랜드 캐릭터 숏폼에 적합. 특정 국가·억양 희화화는 금지", links: [hsad] },
    ],
  },
  {
    title: "12월 1주",
    range: "11.30 ~ 12.6",
    asOf: "2026.12.06",
    memes: [
      { name: "곶감 챌린지", status: "뜨는 중", meaning: "“곧 감”을 “곶감”으로 바꾼 말장난 + 짧은 춤", example: "거의 다 왔어? 미안 이제 곶감", origin: "크리에이터 왜요쌤의 10/26 유튜브 쇼츠", brand: "가능. 지각·출발 상황에 가볍게. 음원 이용 조건 확인",
        links: [{ label: "캐치밈 해설", url: "https://catchmeme.com/memes/rqjcm7af-%EA%B3%B6%EA%B0%90-%EC%B1%8C%EB%A6%B0%EC%A7%80" }] },
      { name: "오늘 밤 바나나 54000개", status: "정점", meaning: "뭔가를 잔뜩 먹거나 하겠다는 과장 선언", example: "오늘 밤 붕어빵 54000개를 먹을 거야", origin: "AI와의 대화 캡처 (X, 8/27 게시)", brand: "가능. 과식·음주를 부추기는 맥락은 제외",
        links: [{ label: "인크로스 해설", url: "https://incross.com/ko/insight/report.asp?mode=view&page=1&pageSize=12&serboardsort=&searchStr=&idx=31141" }, goguma] },
      { name: "회사에 와졌어", status: "뜨는 중", meaning: "자각 없이 어느새 그 장소·상황에 도착해 있음", example: "눈 떠보니 연말에 와졌어", origin: "커뮤니티 연애 상담 글의 대화, X에서 확산", brand: "주의. 개인 대화가 원형이므로 원문 캡처 사용 금지", links: [goguma] },
      { name: "어차피 오늘 울려고 했음", status: "뜨는 중", meaning: "감동받아 놓고 원래 울 예정이었다며 센 척", example: "마침 오늘 울려고 했음", origin: "릴스 댓글 문화 (최초 게시물 미확인)", brand: "주의. 사고·추모 콘텐츠에는 사용 금지", links: [goguma] },
      { name: "“말하고” 이 부분 진짜 감동", status: "뜨는 중", meaning: "사소한 한 부분을 콕 집어 과하게 감동", example: "‘무료배송’ ← 이 부분 진짜 감동", origin: "죠지의 노래에 맞춘 댄스 릴스 댓글", brand: "가능. 혜택·디테일 강조에 적합. 가사 인용 지양", links: [goguma] },
    ],
  },
];
