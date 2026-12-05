import Link from "next/link";

export type Section = { h: string; p: string[] };

export default function DocPage({ title, sections }: { title: string; sections: Section[] }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-mono text-lg tracking-tight">밈레이더</Link>
        <Link href="/" className="text-xs font-mono text-soft hover:text-primary">실시간 피드 →</Link>
      </header>
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-soft">시행일 2026.12.06 · 운영: 밈레이더 운영자</p>
        {sections.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="text-base font-bold">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mt-2 text-[15px] leading-relaxed text-soft break-keep">{t}</p>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
