import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "패션레이더 | 밈레이더",
  description: "패션 매거진 기사와 패션 유튜브 채널 최신 모음",
};

export default function FashionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
