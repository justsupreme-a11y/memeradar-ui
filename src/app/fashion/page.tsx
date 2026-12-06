"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { FASHION_CHANNELS, FASHION_LABEL, FASHION_SOURCES, fashionLabel } from "@/lib/sources";

type Item = {
  id: number;
  title: string;
  url: string;
  source: string;
  image_url: string | null;
  collected_at: string;
  extra: { channel_name?: string } | null;
};

type Period = "3d" | "7d" | "14d";

const PERIODS: { key: Period; label: string; hours: number }[] = [
  { key: "3d",  label: "3일", hours: 72 },
  { key: "7d",  label: "1주", hours: 168 },
  { key: "14d", label: "2주", hours: 336 },
];

function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const h = Math.floor(diff / 3600000);
  if (h >= 24) return `${Math.floor(h / 24)}일 전`;
  if (h > 0) return `${h}시간 전`;
  return `${Math.max(1, Math.floor(diff / 60000))}분 전`;
}

function FashionCard({ item }: { item: Item }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !!item.image_url && !imgFailed;
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-surface border border-border hover:border-muted rounded-xl overflow-hidden transition-colors"
    >
      <div className="w-full aspect-[4/3] bg-bg overflow-hidden">
        {showImage ? (
          <img
            src={item.image_url!}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl opacity-60">👗</div>
        )}
      </div>
      <div className="flex flex-col flex-1 px-3 py-2.5 gap-1.5">
        <p className="text-sm text-primary leading-snug line-clamp-3">{item.title}</p>
        <div className="mt-auto flex items-center gap-1 text-[11px] font-mono text-dim">
          <span className="truncate">{fashionLabel(item)}</span>
          <span className="text-border">·</span>
          <span className="flex-shrink-0">{timeAgo(item.collected_at)}</span>
        </div>
      </div>
    </a>
  );
}

export default function FashionPage() {
  const [items, setItems]     = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod]   = useState<Period>("7d");
  const [source, setSource]   = useState<string>("all");

  const load = useCallback(async () => {
    setLoading(true);
    const hours = PERIODS.find(p => p.key === period)!.hours;
    const since = new Date(Date.now() - hours * 3600 * 1000).toISOString();
    const base = () =>
      supabase
        .from("memes")
        .select("id,title,url,source,image_url,collected_at,extra")
        .gte("collected_at", since)
        .order("collected_at", { ascending: false })
        .limit(200);

    // 매거진은 source로, 유튜브 패션 채널은 extra.channel_name으로 각각 조회 후 병합
    const [mags, chans] = await Promise.all([
      base().in("source", FASHION_SOURCES),
      base().in("extra->>channel_name", FASHION_CHANNELS),
    ]);
    const merged = [...((mags.data as Item[]) || []), ...((chans.data as Item[]) || [])]
      .sort((a, b) => b.collected_at.localeCompare(a.collected_at));

    // 인코딩 깨진 제목 제외 + 동일 URL 중복 제거
    const seen = new Set<string>();
    const clean = merged.filter(m => {
      if (m.title.includes("�") || seen.has(m.url)) return false;
      seen.add(m.url);
      return true;
    });
    setItems(clean);
    setLoading(false);
  }, [period]);

  useEffect(() => { load(); }, [load]);

  // 필터 키: 매거진은 source, 유튜브 패션 채널은 채널명
  const keyOf = (i: Item) =>
    FASHION_CHANNELS.includes(i.extra?.channel_name || "") ? `ch:${i.extra!.channel_name}` : i.source;
  const present = [
    ...FASHION_SOURCES.filter(s => items.some(i => keyOf(i) === s)).map(s => ({ key: s, label: FASHION_LABEL[s] })),
    ...FASHION_CHANNELS.filter(c => items.some(i => keyOf(i) === `ch:${c}`)).map(c => ({ key: `ch:${c}`, label: `YouTube · ${c}` })),
  ];
  const shown = source === "all" ? items : items.filter(i => keyOf(i) === source);

  const chip = (active: boolean) =>
    `px-3 py-1.5 text-xs font-mono rounded-lg border whitespace-nowrap transition-colors ${
      active ? "bg-border text-primary border-muted" : "border-border text-dim hover:text-soft"
    }`;

  return (
    <div className="min-h-screen bg-bg text-primary">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 bg-bg z-10">
        <span className="font-mono text-lg tracking-tight whitespace-nowrap">패션레이더</span>
        <div className="flex items-center gap-4 text-xs font-mono text-dim">
          <Link href="/weekly" className="text-indep hover:underline whitespace-nowrap">주간 밈</Link>
          <Link href="/" className="hover:text-primary whitespace-nowrap">← 밈레이더</Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-black">패션레이더</h1>
        <p className="mt-2 text-sm text-soft leading-relaxed">
          국내외 패션·라이프스타일 매거진 기사와 패션 유튜브 채널 영상 모음. 밈이 아닌 기사·영상 콘텐츠이며,
          제목과 썸네일은 원문 링크 안내용으로만 표시됨.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {PERIODS.map(p => (
            <button key={p.key} onClick={() => setPeriod(p.key)} className={chip(period === p.key)}>
              {p.label}
            </button>
          ))}
          <span className="mx-1 h-4 w-px bg-border" />
          <button onClick={() => setSource("all")} className={chip(source === "all")}>전체</button>
          {present.map(s => (
            <button key={s.key} onClick={() => setSource(s.key)} className={chip(source === s.key)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-surface border border-border rounded-xl overflow-hidden animate-pulse">
                  <div className="w-full aspect-[4/3] bg-border" />
                  <div className="px-3 py-2.5 space-y-2">
                    <div className="h-3.5 bg-border rounded w-full" />
                    <div className="h-3.5 bg-border rounded w-2/3" />
                  </div>
                </div>
              ))
            : shown.map(item => <FashionCard key={item.id} item={item} />)}
        </div>

        {!loading && shown.length === 0 && (
          <p className="mt-10 text-sm text-dim font-mono text-center">해당 기간에 수집된 기사가 없음</p>
        )}
      </main>
    </div>
  );
}
