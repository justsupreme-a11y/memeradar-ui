// 패션·라이프스타일 매거진 소스 — 밈이 아니라 기사성 콘텐츠라 홈 피드에서 분리하고
// /fashion 페이지에서만 노출한다. 크롤러(memeradar/crawlers/fashion_mag.py)의 source 값과 일치해야 함.
export const FASHION_LABEL: Record<string, string> = {
  gqkorea:      "GQ Korea",
  hypebeast:    "Hypebeast KR",
  hypebeast_en: "Hypebeast EN",
  cosmopolitan: "코스모폴리탄",
  vogue:        "보그 코리아",
  elle:         "엘르 코리아",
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

// 홈 피드에서 숨기는 소스 — 운영자 판단(가독성). 과거 수집분도 함께 숨김.
export const HIDDEN_SOURCES = ["kym", "humoruniv"];

// 음악 영상(MV·가사·오디오 등) — 유튜브 카테고리 10 또는 제목 패턴. 과거 수집분(카테고리 정보 없음)은 제목으로 거름.
const MUSIC_TITLE = /official|m\/v|\bmv\b|music video|lyric|뮤직비디오|가사|playlist|플레이리스트|audio|\bost\b/i;
// 일반 유튜브 인기 차트(youtube_trending_hype)는 유머·엔터·일상(22/23/24)만 남김. 과거 수집분은 category_id가 없어 trend_category로 판단.
const MEME_YT_CATEGORY = ["22", "23", "24"];
const MEME_YT_TREND = ["entertainment", "comedy", "people"];
export function isMusicItem(m: { source: string; title: string; extra?: { category_id?: string; trend_category?: string; channel?: string; description?: string } | null }): boolean {
  if (!m.source.startsWith("youtube")) return false;
  // 음원 배급사 자동 생성 채널("- Topic") / 설명이 "Provided to YouTube by"로 시작하는 영상
  if ((m.extra?.channel || "").endsWith("- Topic") || (m.extra?.description || "").trimStart().startsWith("Provided to YouTube by")) return true;
  if (m.extra?.category_id === "10" || MUSIC_TITLE.test(m.title)) return true;
  if (m.source === "youtube_trending_hype") {
    const cid = m.extra?.category_id;
    if (cid) return !MEME_YT_CATEGORY.includes(cid);
    return !MEME_YT_TREND.includes(m.extra?.trend_category || "");
  }
  return false;
}

// 소스 표시명 — 홈과 패션레이더가 공유
export const SOURCE_LABEL: Record<string, string> = {
  gogumafarm:            "고구마팜",
  google_trends:         "구글트렌드",
  instiz:                "인스티즈",
  kym:                   "KYM",
  pannate:               "네이트판",
  theqoo:                "더쿠",
  youtube_channel_hype:  "YouTube 채널",
  youtube_meme_ch:       "YouTube 밈채널",
  youtube_trending_hype: "YouTube 트렌딩",
  humoruniv:             "웃긴대학",
  naver_datalab:         "네이버 데이터랩",
  naver_realtime:        "네이버 실검",
  giphy:                 "Giphy",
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
