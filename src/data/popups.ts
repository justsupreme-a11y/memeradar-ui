// 주간 패션 > 성수 팝업. 출처: 위픽레터 '성수 팝업 가이드'(위픽레터가 매주 직접 선정).
// 브랜드명·기간·주소·카테고리 사실 정보만 옮기고, 이미지·소개글은 가져오지 않음. 항목마다 출처 링크 표기.
// 날짜는 KST 기준 YYYY-MM-DD. 기준일 이후 변동 가능하므로 원문 확인을 우선할 것.

export const POPUP_AS_OF = "2026-12-07";
export const POPUP_SOURCE_NAME = "위픽레터 성수 팝업 가이드";
export const POPUP_SOURCE_URL = "https://letter.wepick.kr/original/popup-guide";

export type PopupCategory = "패션" | "뷰티" | "F&B" | "캐릭터·애니" | "K-pop" | "전시·아트" | "기타";

export type Popup = {
  id: string;
  name: string;
  categories: PopupCategory[];
  start: string;
  end: string;
  address: string;
};

export const POPUPS: Popup[] = [
  { id: "calvinklein-seongsu", name: "캘빈클라인 성수 스토어", categories: ["패션"], start: "2026-05-20", end: "2026-12-31", address: "서울 성동구 성수이로 67" },
  { id: "ugg", name: "UGG 팝업", categories: ["패션"], start: "2026-11-05", end: "2026-12-30", address: "서울 성동구 연무장7길 16" },
  { id: "lmr-plyong", name: "LMR X 플뇽이 팝업 @ 서울숲", categories: ["패션"], start: "2026-11-17", end: "2026-12-13", address: "서울 성동구 서울숲4길 16-30" },
  { id: "moodinside", name: "무드인사이드 팝업", categories: ["패션"], start: "2026-11-18", end: "2026-12-27", address: "서울 성동구 아차산로 116" },
  { id: "rivernews", name: "리버뉴스 팝업", categories: ["패션"], start: "2026-12-01", end: "2026-12-28", address: "서울 성동구 연무장길 37-21" },
  { id: "ongredients-flagship", name: "온그리디언츠 플래그십 스토어", categories: ["뷰티"], start: "2026-06-05", end: "2027-05-31", address: "서울 성동구 연무장17길 2" },
  { id: "ongredients-popup", name: "온그리디언츠 팝업", categories: ["뷰티"], start: "2026-11-13", end: "2027-02-10", address: "서울 성동구 연무장길 65" },
  { id: "torriden", name: "토리든 팝업", categories: ["뷰티"], start: "2026-07-15", end: "2026-12-31", address: "서울 성동구 성수이로7가길 17" },
  { id: "longtake", name: "롱테이크 팝업", categories: ["뷰티"], start: "2026-10-01", end: "2026-12-31", address: "서울 성동구 아차산로 103" },
  { id: "zzeppy", name: "째피 팝업", categories: ["뷰티"], start: "2026-11-11", end: "2026-12-08", address: "서울 성동구 연무장3길 9" },
  { id: "2an-mauve", name: "투에이엔 팝업 : 모브 크러쉬 컬렉션", categories: ["뷰티"], start: "2026-11-11", end: "2026-12-07", address: "서울 성동구 연무장길 87" },
  { id: "kpop-goods", name: "Kpop 굿즈스토어", categories: ["캐릭터·애니", "K-pop"], start: "2026-06-01", end: "2027-12-31", address: "서울 성동구 성수이로16길 5" },
  { id: "shinramyun-factory", name: "신라면분식 더 팩토리 팝업", categories: ["F&B"], start: "2026-06-16", end: "2026-12-16", address: "서울 성동구 성수일로4길 52" },
  { id: "oldferry-donut", name: "올드페리도넛 성수", categories: ["F&B"], start: "2026-06-29", end: "2027-12-31", address: "서울 성동구 성수이로16길 5" },
  { id: "doredore", name: "도레도레 팝업", categories: ["F&B"], start: "2026-11-18", end: "2026-12-31", address: "서울 성동구 성수이로7가길 19" },
  { id: "madeby-wansoclub", name: "메이드바이 X 완소클럽 팝업 : 놀러와! 완소 디저트 타운", categories: ["F&B", "캐릭터·애니"], start: "2026-11-05", end: "2027-01-04", address: "서울 성동구 서울숲길 38" },
  { id: "playinthebox", name: "플레이인더박스 성수 팝업", categories: ["캐릭터·애니"], start: "2026-09-11", end: "2026-12-31", address: "서울 성동구 연무장길 27" },
  { id: "popcorn-tcg", name: "팝콘D스퀘어 TCG 팝업", categories: ["캐릭터·애니"], start: "2026-11-12", end: "2026-12-12", address: "서울 성동구 연무장길 37-29" },
  { id: "daewon-popcorn-open", name: "대원미디어 팝콘D스퀘어 성수 오픈 팝업", categories: ["캐릭터·애니"], start: "2026-11-12", end: "2026-12-20", address: "서울 성동구 성수동2가 316-52" },
  { id: "shinchan-exhibit", name: "짱구는 못말려 전시 : 시공간 대모험", categories: ["캐릭터·애니", "전시·아트"], start: "2026-10-17", end: "2027-01-24", address: "서울 성동구 연무장5길 9-29" },
  { id: "shinchan-interactive", name: "짱구는 못말려! 놀자! 시공간대모험 인터랙티브 체험전", categories: ["캐릭터·애니", "전시·아트"], start: "2026-10-17", end: "2027-01-24", address: "서울특별시 성동구 연무장5길 9-29" },
  { id: "hogwarts-exhibit", name: "해리포터 호그와트 특별전", categories: ["전시·아트"], start: "2026-12-17", end: "2027-06-20", address: "서울 성동구 서울숲2길 32-14" },
  { id: "taeyeon-nu", name: "태연 팝업 - NU : SPECIAL", categories: ["기타"], start: "2026-12-01", end: "2026-12-07", address: "서울 성동구 연무장길 95" },
];

export const POPUP_FILTERS: ("전체" | PopupCategory)[] = ["전체", "패션", "뷰티", "F&B", "캐릭터·애니", "전시·아트", "기타"];

// 네이버 지도 검색 링크는 주소로 생성함(원문에도 같은 형식의 링크가 있음).
export const popupMapUrl = (address: string) =>
  `https://map.naver.com/p/search/${encodeURIComponent(address)}`;
