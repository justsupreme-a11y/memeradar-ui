"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Wordmark from "../components/Wordmark";
import { supabase } from "@/lib/supabase";
import { FASHION_CHANNELS, FASHION_SOURCES, fashionKey, fashionLabel } from "@/lib/sources";
import FashionCard, { type FashionItem } from "../components/FashionCard";
import { enableJaTranslate, useJaStatus } from "@/lib/jaTranslate";

type Period = "3d" | "7d" | "14d";

const PERIODS: { key: Period; label: string; hours: number }[] = [
  { key: "3d",  label: "3일", hours: 72 },
  { key: "7d",  label: "1주", hours: 168 },
  { key: "14d", label: "2주", hours: 336 },
];

const tab = (active: boolean) =>
  `whitespace-nowrap border-b-2 pb-1.5 text-[13px] font-medium transition-colors ${
    active ? "border-accent text-primary" : "border-transparent text-soft hover:text-primary"
  }`;

export default function FashionPage() {
  const [items, setItems]     = useState<FashionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod]   = useState<Period>("7d");
  const [source, setSource]   = useState<string>("all");
  const jaStatus = useJaStatus();

  const load = useCallback(async () => {
    setLoading(true);
    const hours = PERIODS.find(p => p.key === period)!.hours;
    const since = new Date(Date.now() - hours * 3600 * 1000).toISOString();
    const base = () =>
      supabase
        .from("memes")
        .select("id,title,url,source,image_url,category,collected_at,extra")
        .gte("collected_at", since)
        .order("collected_at", { ascending: false })
        .limit(200);

    // 매거진은 source로, 유튜브 패션 채널은 extra.channel_name으로 각각 조회 후 병합
    const [mags, chans] = await Promise.all([
      base().in("source", FASHION_SOURCES),
      base().in("extra->>channel_name", FASHION_CHANNELS),
    ]);
    const merged = [...((mags.data as FashionItem[]) || []), ...((chans.data as FashionItem[]) || [])]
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

  // 필터 탭: 실제 데이터에 있는 출처만, 건수 많은 순
  const counts = new Map<string, { label: string; n: number }>();
  for (const i of items) {
    const k = fashionKey(i);
    const cur = counts.get(k);
    if (cur) cur.n += 1; else counts.set(k, { label: fashionLabel(i), n: 1 });
  }
  const present = Array.from(counts.entries())
    .sort((x, y) => y[1].n - x[1].n)
    .map(([key, v]) => ({ key, label: v.label, n: v.n }));
  const shown = source === "all" ? items : items.filter(i => fashionKey(i) === source);
  // 크롤러 번역이 아직 안 된 일본어 제목이 있고, 브라우저 번역 모델 다운로드에 클릭이 필요한 경우만 안내
  const hasUntranslatedJa = items.some(i => i.extra?.lang === "ja" && !i.extra?.title_ko);

  return (
    <div className="fashion-page min-h-screen bg-bg text-primary">
      <header className="flex items-center justify-between border-b border-border px-5 py-4 text-sm sm:px-8">
        <Wordmark name="패션레이더" href="/fashion" />
        <nav className="flex items-center gap-5 text-xs">
          <Link href="/fashion/weekly" className="font-semibold text-accent">주간 패션</Link>
          <Link href="/" className="text-soft hover:text-primary">밈레이더</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
        <h1 className="font-display text-[clamp(3rem,12vw,8rem)] font-black leading-[0.95] tracking-[-0.04em] text-accent">
          패션레이더
        </h1>
        <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-soft">
          국내외 패션 매거진과 패션 유튜브 채널의 최신 글·영상. 밈이 아닌 기사·영상 콘텐츠이며,
          제목과 썸네일은 원문 링크 안내용으로만 표시됨. 일본 매거진(POPEYE·BRUTUS·WWDJAPAN) 제목은 자동 번역이며 원제를 함께 표시함.
        </p>
        <Link
          href="/fashion/weekly"
          className="mt-6 inline-block bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          이번 주 세일 정보 보기
        </Link>

        <div className="mt-12 flex flex-wrap items-end gap-x-6 gap-y-3 border-b border-border pb-3">
          <div className="flex gap-5">
            {PERIODS.map(p => (
              <button key={p.key} onClick={() => setPeriod(p.key)} className={tab(period === p.key)}>
                {p.label}
              </button>
            ))}
          </div>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <button onClick={() => setSource("all")} className={tab(source === "all")}>
              전체 <span className="ml-0.5 font-normal text-dim">{items.length}</span>
            </button>
            {present.map(s => (
              <button key={s.key} onClick={() => setSource(s.key)} className={tab(source === s.key)}>
                {s.label} <span className="ml-0.5 font-normal text-dim">{s.n}</span>
              </button>
            ))}
          </div>
        </div>

        {hasUntranslatedJa && jaStatus === "needs-gesture" && (
          <button
            onClick={() => enableJaTranslate()}
            className="mt-6 text-[13px] font-semibold text-accent underline underline-offset-4"
          >
            일본어 제목 한국어로 보기
          </button>
        )}

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse motion-reduce:animate-none">
                  <div className="aspect-[4/5] w-full bg-border" />
                  <div className="mt-3 h-4 w-full bg-border" />
                  <div className="mt-2 h-4 w-2/3 bg-border" />
                </div>
              ))
            : shown.map(item => <FashionCard key={item.id} item={item} />)}
        </div>

        {!loading && shown.length === 0 && (
          <div className="mt-12 text-sm text-soft">
            이 기간에 올라온 글이 없음.{" "}
            {period !== "14d" && (
              <button onClick={() => setPeriod("14d")} className="font-semibold text-accent underline underline-offset-4">
                2주로 늘려 보기
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
