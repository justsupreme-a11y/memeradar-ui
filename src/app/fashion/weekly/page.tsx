"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Wordmark from "../../components/Wordmark";
import { supabase } from "@/lib/supabase";
import { FASHION_CHANNELS, FASHION_SOURCES } from "@/lib/sources";
import FashionCard, { type FashionItem } from "../../components/FashionCard";
import PopupSection from "../../components/PopupSection";
import {
  SALES, SALE_AS_OF, daysBetween, fmtRange, saleStatus, type Sale,
} from "@/data/weeklyFashion";

const kstToday = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

function SaleRow({ s, today }: { s: Sale; today: string }) {
  const st = saleStatus(s, today);
  const badge =
    st === "ongoing"
      ? `D-${daysBetween(today, s.end)}`
      : st === "upcoming"
      ? `${daysBetween(today, s.start)}일 후 시작`
      : "종료";
  return (
    <li className="grid gap-x-6 gap-y-1 border-t border-border py-5 sm:grid-cols-[9.5rem_1fr_auto]">
      <div>
        <p className="text-sm font-semibold tabular-nums">{fmtRange(s)}</p>
        <p className={`mt-0.5 text-xs ${st === "ongoing" ? "font-semibold text-accent" : "text-soft"}`}>{badge}</p>
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug">
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-accent decoration-2 underline-offset-4 hover:underline"
          >
            {s.name}
          </a>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-soft">{s.note}</p>
        {s.caveat && <p className="mt-1 text-xs text-dim">확인 필요: {s.caveat}</p>}
        <p className="mt-1.5 text-xs text-dim">{s.kind}, 출처 {s.source}</p>
      </div>
      <p className="text-sm font-semibold sm:text-right">{s.discount}</p>
    </li>
  );
}

function Group({ title, rows, today, empty }: { title: string; rows: Sale[]; today: string; empty?: string }) {
  return (
    <section className="mt-14">
      <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">
        {title} <span className="ml-1 text-base font-medium text-dim">{rows.length}</span>
      </h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-soft">{empty}</p>
      ) : (
        <ul className="mt-4">
          {rows.map(s => <SaleRow key={s.id} s={s} today={today} />)}
        </ul>
      )}
    </section>
  );
}

export default function FashionWeeklyPage() {
  const [today] = useState(kstToday);
  const [picks, setPicks] = useState<FashionItem[]>([]);

  useEffect(() => {
    (async () => {
      const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
      const base = () =>
        supabase
          .from("memes")
          .select("id,title,url,source,image_url,category,collected_at,extra")
          .gte("collected_at", since)
          .not("image_url", "is", null)
          .order("collected_at", { ascending: false })
          .limit(60);
      const [mags, chans] = await Promise.all([
        base().in("source", FASHION_SOURCES),
        base().in("extra->>channel_name", FASHION_CHANNELS),
      ]);
      const all = [...((mags.data as FashionItem[]) || []), ...((chans.data as FashionItem[]) || [])]
        .filter(m => !m.title.includes("�"))
        .sort((a, b) => b.collected_at.localeCompare(a.collected_at));
      // 출처가 한쪽으로 쏠리지 않도록 출처별 최대 2건, 총 8건
      const per = new Map<string, number>();
      const seen = new Set<string>();
      const out: FashionItem[] = [];
      for (const m of all) {
        const k = m.extra?.channel_name ? `ch:${m.extra.channel_name}` : m.source;
        if (seen.has(m.url) || (per.get(k) || 0) >= 2) continue;
        seen.add(m.url);
        per.set(k, (per.get(k) || 0) + 1);
        out.push(m);
        if (out.length >= 8) break;
      }
      setPicks(out);
    })();
  }, []);

  const by = (st: "ongoing" | "upcoming" | "ended") =>
    SALES.filter(s => saleStatus(s, today) === st).sort((a, b) =>
      st === "ended" ? b.end.localeCompare(a.end)
        : st === "upcoming" ? a.start.localeCompare(b.start)
        : a.end.localeCompare(b.end)
    );

  return (
    <div className="fashion-page min-h-screen bg-bg text-primary">
      <header className="flex items-center justify-between border-b border-border px-5 py-4 text-sm sm:px-8">
        <Wordmark name="패션레이더" href="/fashion" />
        <nav className="flex items-center gap-5 text-xs">
          <Link href="/fashion/weekly" className="font-semibold text-accent">주간 패션</Link>
          <Link href="/" className="text-soft hover:text-primary">밈레이더</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-5 pb-20 pt-6 sm:px-8">
        <h1 className="font-display text-[clamp(2.75rem,10vw,6rem)] font-black leading-[0.95] tracking-[-0.04em] text-accent">
          주간 패션
        </h1>
        <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-soft">
          이번 주 패션 콘텐츠와 브랜드·플랫폼 세일 일정을 한 페이지로 정리. 세일 정보는 {SALE_AS_OF} 기준이며,
          행사 조건은 수시로 바뀌므로 링크의 공식 안내를 우선 확인할 것.
        </p>

        <Group title="진행 중인 세일" rows={by("ongoing")} today={today} empty="현재 진행 중인 세일 정보 없음." />
        <Group title="곧 시작하는 세일" rows={by("upcoming")} today={today} empty="예정된 세일 정보 없음." />

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">이번 주 패션 콘텐츠</h2>
          <p className="mt-2 text-sm text-soft">최근 7일간 수집된 매거진 기사와 영상. 출처별 최대 2건.</p>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
            {picks.map(i => <FashionCard key={i.id} item={i} />)}
          </div>
        </section>

        <PopupSection today={today} />

        <Group title="최근 종료된 세일" rows={by("ended")} today={today} />

        <p className="mt-14 border-t border-border pt-5 text-xs leading-relaxed text-dim">
          세일 정보는 각 브랜드·플랫폼 공식 안내와 언론 보도를 바탕으로 정리함.
          할인율은 &lsquo;최대&rsquo; 기준으로 품목별로 다르고, 재고·참여 브랜드는 변동될 수 있음.
        </p>
      </main>
    </div>
  );
}
