"use client";

// 일본어 제목 → 한국어, 브라우저 내장 Translator API(Chrome 138+ 데스크톱) 사용.
// 크롤러 번역(extra.title_ko)이 아직 없는 항목에만 쓰는 즉시 폴백. 기기 내 모델이라 키·외부 전송 없음.
// 미지원 브라우저(모바일·Safari·Firefox)에서는 아무것도 하지 않고 원문을 그대로 둔다.

import { useEffect, useState, useSyncExternalStore } from "react";

type TranslatorLike = { translate: (text: string) => Promise<string> };
type TranslatorStatic = {
  availability: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<string>;
  create: (o: { sourceLanguage: string; targetLanguage: string }) => Promise<TranslatorLike>;
};

// unsupported: API 없음 / needs-gesture: 모델 다운로드에 사용자 클릭 필요 / ready: 사용 가능
export type JaStatus = "checking" | "unsupported" | "needs-gesture" | "ready";

const PAIR = { sourceLanguage: "ja", targetLanguage: "ko" };
let status: JaStatus = "checking";
let translator: TranslatorLike | null = null;
let started = false;
const listeners = new Set<() => void>();
const cache = new Map<string, Promise<string>>();

function setStatus(s: JaStatus) {
  status = s;
  listeners.forEach(l => l());
}

function api(): TranslatorStatic | null {
  if (typeof self === "undefined") return null;
  return ((self as unknown as { Translator?: TranslatorStatic }).Translator) ?? null;
}

async function init() {
  if (started) return;
  started = true;
  const T = api();
  if (!T) return setStatus("unsupported");
  try {
    const a = await T.availability(PAIR);
    if (a === "available") {
      translator = await T.create(PAIR);
      setStatus("ready");
    } else if (a === "downloadable" || a === "downloading") {
      setStatus("needs-gesture");
    } else {
      setStatus("unsupported");
    }
  } catch {
    setStatus("unsupported");
  }
}

// 클릭 핸들러 안에서 호출(사용자 활성화 필요) — 모델 다운로드 후 사용 가능
export async function enableJaTranslate() {
  const T = api();
  if (!T) return;
  try {
    translator = await T.create(PAIR);
    setStatus("ready");
  } catch {
    setStatus("unsupported");
  }
}

export function useJaStatus(): JaStatus {
  useEffect(() => { init(); }, []);
  return useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => status,
    () => "checking" as JaStatus,
  );
}

// 번역 결과(없으면 null). 같은 제목은 한 번만 번역.
export function useJaTitle(text: string, enabled: boolean): string | null {
  const s = useJaStatus();
  const [out, setOut] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled || s !== "ready" || !translator) return;
    let alive = true;
    if (!cache.has(text)) cache.set(text, translator.translate(text).catch(() => ""));
    cache.get(text)!.then(r => { if (alive && r) setOut(r); });
    return () => { alive = false; };
  }, [text, enabled, s]);
  return out;
}
