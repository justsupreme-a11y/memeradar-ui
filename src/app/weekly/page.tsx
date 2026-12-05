import type { Metadata } from "next";
import Link from "next/link";
import { WEEKS } from "@/data/weekly";

export const metadata: Metadata = {
  title: "주간 밈 | 밈레이더",
  description: "이번 주 써도 되는 밈 5개",
};

export default function WeeklyPage() {
  const week = WEEKS[0];
  return (
    <div className="min-h-screen">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-lg tracking-tight">밈레이더</span>
        <Link href="/" className="text-xs font-mono text-soft hover:text-primary">실시간 피드 →</Link>
      </header>
      <main className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold">{week.title} 밈 {week.memes.length}</h1>
        <p className="mt-1 text-sm text-dim font-mono">{week.range} · {week.asOf} 기준 · 상태와 브랜드 사용은 에디터 판단</p>
        <ol className="mt-6 space-y-4">
          {week.memes.map((m, i) => (
            <li key={m.name} className="bg-surface border border-border rounded-xl p-5">
              <p className="text-xs font-mono text-dim">0{i + 1} · {m.status}</p>
              <h2 className="mt-1 text-lg font-bold">{m.name}</h2>
              <dl className="mt-3 space-y-2 text-sm">
                {[["뜻", m.meaning], ["사용 예시", m.example], ["유래", m.origin], ["브랜드 사용", m.brand]].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-20 shrink-0 text-dim">{k}</dt>
                    <dd className="text-soft">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-mono">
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
