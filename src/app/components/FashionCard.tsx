"use client";

import { useState } from "react";
import { fashionLabel } from "@/lib/sources";
import { useJaTitle } from "@/lib/jaTranslate";

export type FashionItem = {
  id: number;
  title: string;
  url: string;
  source: string;
  image_url: string | null;
  category: string | null;
  collected_at: string;
  extra: { channel_name?: string; lang?: string; magazine?: string; title_ja?: string; title_ko?: string } | null;
};

export function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const h = Math.floor(diff / 3600000);
  if (h >= 24) return `${Math.floor(h / 24)}일 전`;
  if (h > 0) return `${h}시간 전`;
  return `${Math.max(1, Math.floor(diff / 60000))}분 전`;
}

// 카드 박스 없이 이미지 + 캡션만 두는 룩북식 구성. 패션 사진에 맞춰 4:5 세로 비율.
export default function FashionCard({ item }: { item: FashionItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !!item.image_url && !imgFailed;
  // 일본 매거진: 원문 대표 이미지 핫링크, 로드 실패·이미지 없음은 매체명 타이포 카드로 대체
  const isJa = item.extra?.lang === "ja";
  // 번역 전(키 없음·실패) 항목은 title이 일본어 원문
  const serverKo = isJa && !!item.extra?.title_ko;
  // 크롤러 번역이 없으면 브라우저 내장 번역으로 즉시 한국어 표시(지원 브라우저 한정)
  const browserKo = useJaTitle(item.title, isJa && !serverKo);
  const translated = serverKo || !!browserKo;
  const title = browserKo || item.title;
  const original = item.extra?.title_ja || item.title;

  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="aspect-[4/5] w-full overflow-hidden bg-border">
        {showImage ? (
          <img
            src={item.image_url!}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : isJa ? (
          <div className="flex h-full w-full flex-col justify-between p-3">
            <span className="text-[11px] font-semibold tracking-wide text-dim">JAPAN · 원문 링크</span>
            <span className="font-display text-2xl font-black leading-none tracking-tight text-soft">
              {item.extra?.magazine || fashionLabel(item)}
            </span>
          </div>
        ) : (
          <div className="flex h-full w-full items-end p-3 text-xs text-dim">이미지 없음</div>
        )}
      </div>
      <h3 lang={isJa && !translated ? "ja" : undefined} className="mt-3 line-clamp-2 font-display text-[15px] font-bold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
        {title}
      </h3>
      {translated && (
        <p lang="ja" className="mt-1 line-clamp-1 text-[11px] text-dim">{original}</p>
      )}
      <div className="mt-1.5 flex items-baseline justify-between gap-3 text-xs text-soft">
        <span className="truncate">{fashionLabel(item)}</span>
        <span className="shrink-0 text-dim">{timeAgo(item.collected_at)}</span>
      </div>
    </a>
  );
}
