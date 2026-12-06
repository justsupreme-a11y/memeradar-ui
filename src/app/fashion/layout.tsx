import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "패션레이더 | 밈레이더",
  description: "패션 매거진 기사와 패션 유튜브 채널 최신 모음",
};

// 패션레이더 전용 팔레트 — 밈레이더(검정+라임)와 구분되는 밝은 인디고/코발트 계열.
// 이 레이아웃이 언마운트되면(다른 페이지로 이동) 스타일도 함께 사라져 기본 팔레트로 돌아간다.
// Ice #EEF0F8 / Indigo ink #181C44 / Slate #5B6088 / Mist #CDD2EA / Cobalt #2336F0
const FASHION_THEME = `
:root {
  --font-display: "Noto Serif KR", "Nanum Myeongjo", serif;
  --font-mono: "Pretendard Variable", Pretendard, sans-serif;
  --c-bg:      238 240 248;
  --c-surface: 255 255 255;
  --c-border:  205 210 234;
  --c-muted:   148 156 200;
  --c-dim:     91 96 136;
  --c-soft:    91 96 136;
  --c-primary: 24 28 68;
  --c-accent:  35 54 240;
}
::selection { background: rgb(35 54 240); color: #fff; }
.fashion-page a:focus-visible,
.fashion-page button:focus-visible { outline: 2px solid rgb(35 54 240); outline-offset: 3px; }
`;

export default function FashionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{FASHION_THEME}</style>
      {children}
    </>
  );
}
