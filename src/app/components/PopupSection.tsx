"use client";

import { useState } from "react";
import { daysBetween } from "@/data/weeklyFashion";
import {
  POPUPS, POPUP_AS_OF, POPUP_FILTERS, POPUP_SOURCE_NAME, POPUP_SOURCE_URL, popupMapUrl, type Popup,
} from "@/data/popups";

const fmt = (d: string) => `${Number(d.slice(5, 7))}.${Number(d.slice(8, 10))}`;

function status(p: Popup, today: string) {
  if (today > p.end) return { key: "ended" as const, badge: "종료" };
  if (today < p.start) return { key: "upcoming" as const, badge: `${daysBetween(today, p.start)}일 후 오픈` };
  const left = daysBetween(today, p.end);
  return { key: "ongoing" as const, badge: left <= 7 ? `종료까지 ${left}일` : "진행 중" };
}

export default function PopupSection({ today }: { today: string }) {
  const [filter, setFilter] = useState<(typeof POPUP_FILTERS)[number]>("패션");

  const rows = POPUPS
    .filter(p => status(p, today).key !== "ended")
    .filter(p => filter === "전체" || p.categories.includes(filter))
    .sort((a, b) => a.end.localeCompare(b.end));

  return (
    <section className="mt-14">
      <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">
        성수 팝업 <span className="ml-1 text-base font-medium text-dim">{rows.length}</span>
      </h2>
      <p className="mt-2 text-sm text-soft">
        성수동에서 열리는 팝업스토어. {POPUP_AS_OF} 기준이며, 정보는{" "}
        <a href={POPUP_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-accent underline-offset-4">
          {POPUP_SOURCE_NAME}
        </a>
        를 바탕으로 정리함. 운영 시간과 상세 내용은 원문과 각 브랜드 안내를 확인할 것.
      </p>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2" role="tablist" aria-label="팝업 카테고리">
        {POPUP_FILTERS.map(f => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap border-b-2 pb-1.5 text-[13px] font-medium transition-colors ${
              filter === f ? "border-accent text-primary" : "border-transparent text-soft hover:text-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-soft">해당 카테고리의 진행·예정 팝업 정보 없음.</p>
      ) : (
        <ul className="mt-2">
          {rows.map(p => {
            const st = status(p, today);
            return (
              <li key={p.id} className="grid gap-x-6 gap-y-1 border-t border-border py-4 sm:grid-cols-[9.5rem_1fr]">
                <div>
                  <p className="text-sm font-semibold tabular-nums">{fmt(p.start)} – {fmt(p.end)}</p>
                  <p className={`mt-0.5 text-xs ${st.key === "ongoing" && st.badge !== "진행 중" ? "font-semibold text-accent" : "text-soft"}`}>
                    {st.badge}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug">{p.name}</h3>
                  <p className="mt-1 text-sm text-soft">
                    <a
                      href={popupMapUrl(p.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="decoration-accent underline-offset-4 hover:underline"
                    >
                      {p.address}
                    </a>
                  </p>
                  <p className="mt-1 text-xs text-dim">
                    {p.categories.join(" · ")}, 출처{" "}
                    <a href={POPUP_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {POPUP_SOURCE_NAME}
                    </a>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
