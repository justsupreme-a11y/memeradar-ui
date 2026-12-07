"use client";

import { useState } from "react";
import { SOURCE_TONE, DEFAULT_TONE } from "@/lib/sources";

// 카드 정보 위계 (2026-12 정돈):
//  썸네일 = 이미지만, 오버레이 뱃지는 최소화 (순위·급상승만)
//  본문   = 제목 2줄 + 메타 1줄 (출처 · 시간 · 조회)
// 흐름(유입/역수출)·교차검증은 메타 줄 텍스트로 내려 이미지 위를 깨끗하게 유지.
const FLOW_META: Record<string, { label: string; color: string; tooltip: string }> = {
  inflow: { label: "해외 유입", color: "#3b82f6", tooltip: "해외에서 국내로 유입된 트렌드" },
  export: { label: "역수출",   color: "#f97316", tooltip: "국내에서 해외로 역수출된 밈" },
  // independent(국내 독립)는 기본값이라 표시하지 않음
};

type Props = {
  meme: {
    id: number;
    title: string;
    url: string;
    source: string;
    image_url?: string | null;
    view_count: number;
    like_count: number;
    flow_type: string | null;
    category?: string | null;
    collected_at: string;
    extra?: { cross_verified?: boolean; matched_trends?: string[] } | null;
  };
  index: number;
  sourceLabel: string;
  velocityGrade: number;
  showRank?: boolean;
  onClick: () => void;
};

function compactNumber(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, "")}만`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}천`;
  return n.toLocaleString();
}

function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h > 24) return `${Math.floor(h / 24)}일 전`;
  if (h > 0)  return `${h}시간 전`;
  return `${m}분 전`;
}

export default function MemeCard({ meme, index, sourceLabel, velocityGrade, showRank, onClick }: Props) {
  const [copied, setCopied]       = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const flow = FLOW_META[meme.flow_type || ""] || null;
  const tone = SOURCE_TONE[meme.source] || DEFAULT_TONE;
  const showImage = !!meme.image_url && !imgFailed;
  const matchedTrends = meme.extra?.matched_trends || [];
  const crossVerified = !!meme.extra?.cross_verified && matchedTrends.length > 0;
  const hot = velocityGrade >= 4;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(meme.url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div
      onClick={onClick}
      className="group flex flex-col bg-surface border border-border hover:border-muted rounded-xl overflow-hidden transition-colors fade-up cursor-pointer"
      style={{ animationDelay: `${Math.min(index, 24) * 20}ms` }}
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden flex-shrink-0 bg-bg">
        {showImage ? (
          // 커뮤니티 짤은 세로로 긴 캡처가 많아 상단 기준으로 크롭 (제목·첫 컷이 위에 있음)
          <img
            src={meme.image_url!}
            alt={meme.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          // 썸네일 없는 글 — 빈 박스/이모지 대신 제목 자체를 커버로 쓰는 텍스트 카드
          <div
            className="w-full h-full flex flex-col justify-end p-3"
            style={{ background: `linear-gradient(160deg, ${tone}33 0%, ${tone}0d 60%, transparent 100%)` }}
          >
            <span className="text-[10px] font-mono mb-1.5" style={{ color: tone }}>
              {sourceLabel}
            </span>
            <p className="text-[15px] sm:text-base font-semibold text-primary leading-snug line-clamp-3 break-keep">
              {meme.title}
            </p>
          </div>
        )}

        {showRank && (
          <span className="absolute top-2 left-2 text-[11px] font-mono w-5 h-5 flex items-center justify-center rounded-full bg-black/70 text-primary leading-none">
            {index + 1}
          </span>
        )}

        {hot && (
          <span
            className="absolute top-2 right-2 text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-black/70 text-export leading-none"
            title={`확산 속도 ${velocityGrade}/5`}
          >
            🔥 급상승
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 px-3 py-2.5 gap-1.5">
        {showImage && (
          <p className="text-sm text-primary group-hover:text-white transition-colors leading-snug line-clamp-2 min-h-[2.5em] break-keep">
            {meme.title}
          </p>
        )}

        <div className="flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-1 text-[11px] font-mono text-dim min-w-0">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: tone }} />
            <span className="truncate">{sourceLabel}</span>
            <span className="text-muted flex-shrink-0">·</span>
            <span className="flex-shrink-0">{timeAgo(meme.collected_at)}</span>
            {meme.view_count > 0 && (
              <>
                <span className="text-muted flex-shrink-0">·</span>
                <span className="flex-shrink-0">{compactNumber(meme.view_count)}</span>
              </>
            )}
          </div>
          <button
            onClick={handleCopy}
            className="flex-shrink-0 text-[11px] font-mono w-6 h-6 flex items-center justify-center rounded-md text-dim hover:text-primary hover:bg-border transition-colors"
            title="링크 복사"
          >
            {copied ? "✓" : "🔗"}
          </button>
        </div>

        {(flow || crossVerified) && (
          <div className="flex items-center gap-2 text-[10px] font-mono">
            {flow && <span style={{ color: flow.color }} title={flow.tooltip}>{flow.label}</span>}
            {crossVerified && (
              <span className="text-cyan-400" title={`실시간 검색어 "${matchedTrends.join(", ")}"와 동시 포착`}>
                검색어 동시 포착
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
