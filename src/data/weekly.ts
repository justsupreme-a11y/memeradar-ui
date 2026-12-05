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

export const WEEKS: { title: string; range: string; asOf: string; memes: WeeklyMeme[] }[] = [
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
