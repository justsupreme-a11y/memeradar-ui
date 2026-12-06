import Link from "next/link";

// 밈레이더·패션레이더 공통 로고. 레이더 점(액센트 색)은 두 사이트가 한 가족임을 보여 주는 공통 요소.
export default function Wordmark({ name, href }: { name: string; href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-primary">
      <span aria-hidden className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/25" />
      {name}
    </Link>
  );
}
