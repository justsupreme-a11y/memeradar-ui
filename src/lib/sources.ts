// 패션·라이프스타일 매거진 소스 — 밈이 아니라 기사성 콘텐츠라 홈 피드에서 분리하고
// /fashion 페이지에서만 노출한다. 크롤러(memeradar/crawlers/fashion_mag.py)의 source 값과 일치해야 함.
export const FASHION_LABEL: Record<string, string> = {
  gqkorea:      "GQ Korea",
  hypebeast:    "Hypebeast KR",
  hypebeast_en: "Hypebeast EN",
  cosmopolitan: "코스모폴리탄",
  vogue:        "보그 코리아",
  elle:         "엘르 코리아",
  // 일본 매거진 (crawlers/japan_fashion.py) — RSS 제목·링크·날짜만 수집, 이미지 없음
  popeye:       "POPEYE",
  brutus:       "BRUTUS",
  wwdjapan:     "WWDJAPAN",
};

export const FASHION_SOURCES = Object.keys(FASHION_LABEL);

// 패션 채널 — 소스는 youtube_channel_hype(extra.channel_name에 채널명 저장)라
// 소스가 아니라 채널명으로 분리한다. 크롤러 MEME_CHANNELS의 name 값과 일치해야 함.
export const FASHION_CHANNELS = ["호호시", "봄태규", "옆집언니최실장"];

type WithExtra = { source: string; category?: string | null; extra?: { channel_name?: string } | null };

// 패션레이더 대상: 패션 매거진 소스 / 패션 유튜브 채널.
// category=fashion은 제목 키워드 자동 분류라 오분류가 있어(예: 카리나 산타복 밈) 기준에서 제외 — 홈에 남김.
export function isFashionItem(m: WithExtra): boolean {
  return FASHION_SOURCES.includes(m.source) || FASHION_CHANNELS.includes(m.extra?.channel_name || "");
}

// 2026-12 수집 중단 소스(KYM·Giphy) — 크롤러에서 제거됨. 기존 수집분은 DB에 남아 있으므로
// 피드 쿼리에서 제외해 노출하지 않는다 (데이터 삭제는 별도 판단).
export const REMOVED_SOURCES = ["kym", "giphy"];

// 2026-12부터 웃긴대학은 조회수 5000 이상, 유튜브는 10000 이상만 수집 —
// 이전 수집분 중 기준 미만 건도 홈 피드에서 노출 제외
export const HUMORUNIV_MIN_VIEWS = 5000;
export const YOUTUBE_MIN_VIEWS = 10000;
export function isBelowSourceThreshold(m: { source: string; view_count?: number | null }): boolean {
  const views = m.view_count || 0;
  if (m.source === "humoruniv") return views < HUMORUNIV_MIN_VIEWS;
  if (m.source.startsWith("youtube_")) return views < YOUTUBE_MIN_VIEWS;
  return false;
}

// 소스 표시명 — 홈과 패션레이더가 공유
export const SOURCE_LABEL: Record<string, string> = {
  gogumafarm:            "고구마팜",
  google_trends:         "구글트렌드",
  instiz:                "인스티즈",
  pannate:               "네이트판",
  theqoo:                "더쿠",
  youtube_channel_hype:  "YouTube 채널",
  youtube_meme_ch:       "YouTube 밈채널",
  youtube_trending_hype: "YouTube 트렌딩",
  humoruniv:             "웃긴대학",
  naver_datalab:         "네이버 데이터랩",
  naver_realtime:        "네이버 실검",
};

export function fashionLabel(m: WithExtra): string {
  const ch = m.extra?.channel_name;
  if (ch && FASHION_CHANNELS.includes(ch)) return `YouTube · ${ch}`;
  return FASHION_LABEL[m.source] || SOURCE_LABEL[m.source] || m.source;
}

// 필터 키: 패션 채널은 채널명, 그 외는 source
export function fashionKey(m: WithExtra): string {
  const ch = m.extra?.channel_name;
  return ch && FASHION_CHANNELS.includes(ch) ? `ch:${ch}` : m.source;
}

// 썸네일 없는 카드의 배경 톤 — 출처별로 고정해 텍스트 카드도 출처가 한눈에 구분되게 한다.
// 채도를 낮춘 단색 위주로, 다크 배경에서 과하게 튀지 않도록 카드에서 저농도로 사용.
export const SOURCE_TONE: Record<string, string> = {
  theqoo:                "#3b82f6",
  instiz:                "#a855f7",
  pannate:               "#ec4899",
  humoruniv:             "#f97316",
  gogumafarm:            "#eab308",
  youtube_channel_hype:  "#ef4444",
  youtube_meme_ch:       "#ef4444",
  youtube_trending_hype: "#ef4444",
};
export const DEFAULT_TONE = "#6b6b6b";
