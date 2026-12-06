import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "패션 | 밈레이더",
  description: "패션·라이프스타일 매거진 최신 기사 모음",
};

export default function FashionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
