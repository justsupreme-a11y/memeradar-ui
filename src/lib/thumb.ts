// 썸네일 URL 정규화 — 소스별로 "의미 없는 썸네일"을 걸러내고 해상도를 올린다.
//
// 웃긴대학: 목록 썸네일이 timg.humoruniv.com/thumb.php?url=<원본>&SIZE=80x60 형태라
//   120x90 저해상도이고, 아직 검수 대기(pdswait) 이미지는 흰 바탕 학사모 기본 이미지로 내려온다.
//   → url 파라미터의 원본 이미지 주소로 바꿔 쓴다 (원본은 외부 사이트에서도 로드됨, 2026-12-07 확인).
// 기본 이미지(no_image·blank·data:)는 썸네일이 없는 것으로 본다 → 텍스트 카드로 노출.
const NO_IMAGE_PATTERN = /no_image|noimage|blank\.gif|spacer\.gif|^data:/i;

export function normalizeImageUrl(url?: string | null): string | null {
  if (!url) return null;
  let u = url.trim();
  if (!u) return null;

  if (u.includes("humoruniv.com/thumb.php")) {
    const m = u.match(/[?&]url=([^&]+)/);
    if (m) {
      let inner = m[1];
      try { inner = decodeURIComponent(inner); } catch { /* 이미 디코딩된 값 */ }
      u = inner.replace(/\?SIZE=[^&]*$/i, "").replace(/(https?:\/\/[^/]+)\/\/+/, "$1/");
    }
  }

  if (NO_IMAGE_PATTERN.test(u)) return null;
  return u;
}
