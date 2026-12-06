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
export const FASHION_CHANNELS = ["호호시", "봄태규"];

type WithExtra = { source: string; extra?: { channel_name?: string } | null };

export function isFashionItem(m: WithExtra): boolean {
  return FASHION_SOURCES.includes(m.source) || FASHION_CHANNELS.includes(m.extra?.channel_name || "");
}

export function fashionLabel(m: WithExtra): string {
  const ch = m.extra?.channel_name;
  if (ch && FASHION_CHANNELS.includes(ch)) return `YouTube · ${ch}`;
  return FASHION_LABEL[m.source] || m.source;
}
