import type { Metadata } from "next";
import Link from "next/link";
import Wordmark from "../components/Wordmark";
import { WEEKS } from "@/data/weekly";

export const metadata: Metadata = {
  title: "주간 밈 | 밈레이더",
  description: "이번 주 써도 되는 밈 5개",
};

const LIME = "#C8FF3D";

const STATUS_STYLE = {
  "뜨는 중": { mark: "▲", className: "bg-[#C8FF3D] text-black" },
  "정점": { mark: "●", className: "bg-white text-black" },
  "끝물": { mark: "▼", className: "border border-soft text-soft" },
} as const;

export default function WeeklyPage() {
  const week = WEEKS[0];
  return (
    <div className="min-h-screen">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <Wordmark name="밈레이더" href="/" />
        <nav className="flex items-center gap-4 text-xs font-mono text-soft">
          <Link href="/" className="hover:text-primary">실시간 피드</Link>
          <Link href="/fashion" className="hover:text-primary">패션레이더</Link>
        </nav>
      </header>
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-bold leading-snug sm:text-4xl">{week.title}<br />써도 되는 밈 <span style={{ color: LIME }}>{week.memes.length}개</span></h1>
        <p className="mt-3 text-sm text-soft">{week.range} · {week.asOf} 기준 · 상태와 브랜드 사용은 에디터 판단</p>
        <ol className="mt-6 space-y-4">
          {week.memes.map((m, i) => (
            <li key={m.name} className="bg-surface border border-border rounded-xl p-5">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLE[m.status].className}`}>{STATUS_STYLE[m.status].mark} {m.status}</span>
                <span className="text-sm font-mono text-soft">0{i + 1}</span>
              </div>
              <h2 className="mt-4 rounded-lg px-4 py-6 text-center text-2xl font-black text-black break-keep" style={{ background: LIME }}>{m.name}</h2>
              <dl className="mt-4 space-y-3 text-[15px] leading-relaxed">
                {[["뜻", m.meaning], ["사용 예시", m.example], ["유래", m.origin], ["브랜드 사용", m.brand]].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-20 shrink-0 text-soft">{k}</dt>
                    <dd className="min-w-0 text-primary break-keep">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                {m.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-inflow hover:underline">{l.label} ↗</a>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
