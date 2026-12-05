import Link from "next/link";

const LINKS = [
  ["/about", "소개"],
  ["/editorial", "편집 원칙"],
  ["/takedown", "정정·삭제 요청"],
  ["/privacy", "개인정보처리방침"],
  ["/terms", "이용약관"],
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-6 flex flex-wrap justify-center gap-4 text-xs text-soft">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} className="hover:text-primary">{label}</Link>
      ))}
    </footer>
  );
}
