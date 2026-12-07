// 주간 패션 > 브랜드 세일 정보. 기준일 이후 변동 가능하므로 링크의 공식 안내를 우선 확인할 것.
// 날짜는 KST 기준 YYYY-MM-DD. 상태(진행 중/예정/종료)는 페이지에서 오늘 날짜로 계산.

export const SALE_AS_OF = "2026-12-07";

export type SaleKind = "백화점" | "온라인 플랫폼" | "브랜드" | "오프라인";

export type Sale = {
  id: string;
  name: string;
  kind: SaleKind;
  start: string;
  end: string;
  discount: string;
  note: string;
  source: string;
  url: string;
  // 일부 정보를 확인하지 못한 경우 표기
  caveat?: string;
};

export const SALES: Sale[] = [
  {
    id: "uniqlo-kanshasai-26",
    name: "유니클로 감사제 (2탄)",
    kind: "브랜드",
    start: "2026-11-27",
    end: "2026-12-10",
    discount: "겨울 인기 상품 특별가",
    note: "1탄 11/27~12/3, 2탄 12/4~12/10. 히트텍·퍼프테크·후리스·캐시미어 등. 10만원 이상 구매 시 사은품(선착순).",
    source: "유니클로 공식 보도자료",
    url: "https://www.uniqlo.com/kr/corp/pressrelease/2026/11/_uniqlo_kanshasai_26FW.html",
    caveat: "2탄 품목은 일부만 사전 공개됨. 상세 품목·가격은 공식 페이지 확인 필요",
  },
  {
    id: "abcmart-black-26",
    name: "ABC마트 블랙ABC데이",
    kind: "브랜드",
    start: "2026-11-13",
    end: "2026-12-10",
    discount: "최대 70%",
    note: "나이키·아디다스·뉴발란스·푸마·반스 등 150여 개 브랜드 신발·의류. 전국 매장과 아트닷컴 동시 진행.",
    source: "연합뉴스",
    url: "https://www.newstong.co.kr/view3.aspx?seq=14813258",
  },
  {
    id: "musinsa-archive-26",
    name: "무신사 오프라인 아카이브 세일",
    kind: "오프라인",
    start: "2026-11-20",
    end: "2026-12-17",
    discount: "최대 70%",
    note: "5개 매장이 각기 다른 브랜드의 시즌오프·이월 상품을 판매. 매장별 참여 브랜드와 할인율이 다름.",
    source: "무신사 매거진",
    url: "https://www.musinsa.com/content/1566699932019111639",
    caveat: "매장별 세부 브랜드·할인율은 링크에서 확인 필요",
  },
  {
    id: "29cm-holiday-offline-26",
    name: "29CM 홀리데이 오프라인 혜택",
    kind: "오프라인",
    start: "2026-12-01",
    end: "2026-12-27",
    discount: "혜택 내용 확인 필요",
    note: "29CM 전 매장 대상 홀리데이 한정 혜택.",
    source: "29CM",
    url: "https://www.29cm.co.kr/content/category-collection/2026/11/pre-holiday",
    caveat: "혜택 상세는 확인하지 못함",
  },
  {
    id: "shinsegae-eos-26",
    name: "신세계백화점 엔드 오브 시즌",
    kind: "백화점",
    start: "2026-12-12",
    end: "2026-12-29",
    discount: "최대 50%",
    note: "남녀 패션·스포츠·아동·잡화·리빙 370여 개 브랜드. 앱에서 제휴카드로 행사 패션 브랜드 당일 30만원 이상 결제 시 1.5만원 쿠폰.",
    source: "ZDNet Korea",
    url: "https://zdnet.co.kr/view/?no=20261110090057",
  },
  {
    id: "lotte-winter-26",
    name: "롯데백화점 2026 겨울 정기 세일",
    kind: "백화점",
    start: "2026-12-13",
    end: "2026-12-29",
    discount: "최대 50%",
    note: "패션·아웃도어·키즈 등 400여 개 브랜드. 올해 마지막 정기 세일.",
    source: "연합뉴스 (위키트리 재인용)",
    url: "https://www.wikitree.co.kr/articles/1173596",
  },
  {
    id: "hyundai-the-sale-26",
    name: "현대백화점 더 세일",
    kind: "백화점",
    start: "2026-12-13",
    end: "2026-12-29",
    discount: "최대 60%",
    note: "패션·리빙·스포츠 200여 개 브랜드의 FW 시즌 상품. 패딩·코트 등 아우터 물량을 전년보다 최대 20% 이상 확대.",
    source: "이투데이",
    url: "https://www.etoday.co.kr/news/view/2645977",
  },
  {
    id: "wconcept-kids-26",
    name: "W컨셉 키즈 원더랜드",
    kind: "온라인 플랫폼",
    start: "2026-12-02",
    end: "2026-12-10",
    discount: "최대 70%",
    note: "300여 개 키즈 브랜드의 겨울 패션·토이·유아용품. 성인 패션 행사가 아님.",
    source: "뉴스핌",
    url: "https://www.newspim.com/news/view/20261202000037",
  },
  {
    id: "ably-holiday-26",
    name: "에이블리 홀리데이",
    kind: "온라인 플랫폼",
    start: "2026-12-07",
    end: "2026-12-15",
    discount: "전 상품 최대 13% 쿠폰",
    note: "3,800여 마켓 참여. 홀리데이 쿠폰팩(전 상품 최대 13%, 뷰티·라이프 10%), 인기 패션 상품 최대 20% 쿠폰, 3일 단위 '연말룩 타임 특가' 3회.",
    source: "핀포인트뉴스",
    url: "https://www.pinpointnews.co.kr/news/articleView.html?idxno=511540",
  },
  {
    id: "29cm-footwear-club-2612",
    name: "29CM 풋웨어클럽",
    kind: "온라인 플랫폼",
    start: "2026-12-03",
    end: "2026-12-10",
    discount: "최대 60%",
    note: "스니커즈·로퍼·부츠 등 슈즈 기획전. 14% 상품 쿠폰(최대 1.7만원), 15만원 이상 2.5만원 장바구니 쿠폰. 쿠폰은 참여 상품만 적용.",
    source: "29CM 기획전 페이지",
    url: "https://www.29cm.co.kr/content/category-collection/2026/12/footwear-club",
    caveat: "기간은 쿠폰 사용 기간(12/3 10:00~12/10 09:59) 기준. 행사 전체 기간은 확인 필요",
  },
  {
    id: "ably-ebf-26",
    name: "에이블리 에블프",
    kind: "온라인 플랫폼",
    start: "2026-11-17",
    end: "2026-12-03",
    discount: "최대 93%",
    note: "2,000여 입점사 참여.",
    source: "연합뉴스·PPSS",
    url: "https://www.ppss.kr/news/articleView.html?idxno=321178",
  },
  {
    id: "zigzag-ebf-26",
    name: "지그재그 겨울 직잭팟",
    kind: "온라인 플랫폼",
    start: "2026-11-16",
    end: "2026-12-02",
    discount: "최대 99%",
    note: "가을·겨울 신상품과 인기 상품 대상.",
    source: "연합뉴스·PPSS",
    url: "https://www.ppss.kr/news/articleView.html?idxno=321178",
  },
  {
    id: "musinsa-mujinjang-26",
    name: "무신사 무진장 26 겨울 블랙프라이데이",
    kind: "온라인 플랫폼",
    start: "2026-11-22",
    end: "2026-12-02",
    discount: "최대 80%",
    note: "약 4,800개 브랜드 참여.",
    source: "무신사 매거진",
    url: "https://www.musinsa.com/content/1569521073297955688",
  },
];

export type SaleStatus = "ongoing" | "upcoming" | "ended";

export function saleStatus(s: Sale, today: string): SaleStatus {
  if (s.end < today) return "ended";
  if (s.start > today) return "upcoming";
  return "ongoing";
}

// "11/27 – 12/10" 형태
export function fmtRange(s: Sale) {
  const f = (d: string) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
  return `${f(s.start)} – ${f(s.end)}`;
}

export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}
