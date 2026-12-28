// 주간 패션 > 브랜드 세일 정보. 기준일 이후 변동 가능하므로 링크의 공식 안내를 우선 확인할 것.
// 날짜는 KST 기준 YYYY-MM-DD. 상태(진행 중/예정/종료)는 페이지에서 오늘 날짜로 계산.

export const SALE_AS_OF = "2026-12-28";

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
    id: "musinsa-offline-seasonoff-26",
    name: "무신사 오프라인 26 겨울 시즌오프",
    kind: "오프라인",
    start: "2026-12-24",
    end: "2027-01-10",
    discount: "균일가 존 최대 75%",
    note: "무신사 오프라인 스토어 대상. 등급별 8~14% 장바구니 쿠폰(10만원 이상, 최대 3만원), 10만원 이상 상품 1만원 쿠폰(1차 12/24~1/1, 2차 1/2~1/10). 아카이브 세일 12/18~1/14 별도 진행(일부 매장 최대 75%).",
    source: "무신사 매거진",
    url: "https://www.musinsa.com/content/1580032490973868997",
    caveat: "매장·브랜드별 할인율은 링크에서 확인 필요",
  },
  {
    id: "hyundai-overseas-fw-off-26",
    name: "현대백화점 해외패션 F/W 시즌오프",
    kind: "백화점",
    start: "2026-12-24",
    end: "2027-01-17",
    discount: "10~50%",
    note: "해외패션 50여 개 브랜드 F/W 상품. 토템·아워레가시 12/24, 피어오브갓·르메르·꼼데가르송·이세이미야키·아미 1/2부터. 압구정본점 등 전국 점포.",
    source: "아시아경제·세계일보",
    url: "https://www.segye.com/newsView/20261224512236",
    caveat: "종료일은 '1월 중순'으로만 공지됨. H.Point 적립 종료일(1/17) 기준 표기, 브랜드별 종료일 확인 필요",
  },
  {
    id: "ssgmall-yearend-26",
    name: "신세계몰 굿바이 2026, 헬로 신세계",
    kind: "온라인 플랫폼",
    start: "2026-12-21",
    end: "2026-12-27",
    discount: "최대 75%",
    note: "K2·아이더 겨울 아우터 최대 75%, 방한화(어그·크록스·베어파우) 최대 55%, 보브 겨울 의류 최대 50%. 막스마라·파라점퍼스 등 프리미엄 아우터 포함. 1만원 이상 7%(백화점몰 8%) 무제한 쿠폰.",
    source: "뉴스핌",
    url: "https://www.newspim.com/news/view/20261221000076",
    caveat: "행사카드 청구할인 세부 조건은 확인 필요",
  },
  {
    id: "musinsa-yearend-26",
    name: "무신사 2026 연말 결산 빅세일",
    kind: "온라인 플랫폼",
    start: "2026-12-07",
    end: "2026-12-17",
    discount: "소개 상품 40~70%",
    note: "12/7 11:00~12/17 11:00. 무진장 블프 시그니처특가 앙코르 포함(나이키 외 14개 브랜드, 무진장 때와 같거나 낮은 가격).",
    source: "무신사 매거진",
    url: "https://www.musinsa.com/content/1577142824235332368",
    caveat: "행사 전체 할인율은 공지에 없음",
  },
  {
    id: "ssfshop-yearend-26",
    name: "SSF SHOP 연말결산",
    kind: "온라인 플랫폼",
    start: "2026-12-11",
    end: "2026-12-21",
    discount: "15% 무제한 쿠폰팩, 최대 90% 결산 특가",
    note: "같은 기간 토스페이(최대 6천원)·카카오페이(15만원 이상 5천원) 즉시 할인.",
    source: "SSF SHOP 이벤트 목록",
    url: "https://www.ssfshop.com/event/list",
    caveat: "참여 브랜드·상품은 이벤트 페이지 확인 필요",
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
