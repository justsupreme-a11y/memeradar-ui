"use client";

import Wordmark from "./components/Wordmark";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import MemeCard from "./components/MemeCard";
import MemeDrawer from "./components/Memedrawer";
import FlowChart from "./components/FlowChart";
import TextListRow from "./components/TextListRow";
import TrendTicker from "./components/TrendTicker";
import DailyPicks from "./components/DailyPicks";
import { normalizeImageUrl } from "@/lib/thumb";
import { FASHION_SOURCES, REMOVED_SOURCES, SOURCE_LABEL, isBelowSourceThreshold, isFashionItem } from "@/lib/sources";

type Meme = {
  id: number;
  title: string;
  url: string;
  source: string;
  platform: string;
  image_url: string | null;
  view_count: number;
  like_count: number;
  flow_type: string | null;
  velocity_score: number | null;
  category: string | null;
  collected_at: string;
  extra?: {
    video_id?: string;
    description?: string;
    cross_verified?: boolean;
    matched_trends?: string[];
  } | null;
};

type Tab      = "all" | "domestic" | "inflow";
type Period   = "1d" | "3d" | "7d";
type Category = "all" | "trend" | "general" | "food" | "celeb" | "fashion" | "travel" | "broadcast" | "fb";
type Sort     = "latest" | "views" | "hot";

const TABS: { key: Tab; label: string }[] = [
  { key: "all",      label: "전체" },
  { key: "domestic", label: "국내" },
  { key: "inflow",   label: "🌐 해외 유입" },
];

const PERIODS: { key: Period; label: string }[] = [
  { key: "1d", label: "오늘" },
  { key: "3d", label: "3일" },
  { key: "7d", label: "1주" },
];

const PERIOD_HOURS: Record<Period, number> = {
  "1d": 24,
  "3d": 72,
  "7d": 168,
};

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all",       label: "전체"     },
  { key: "trend",     label: "트렌드"   },
  { key: "general",   label: "일반"     },
  { key: "food",      label: "푸드"     },
  { key: "celeb",     label: "셀럽"     },
  { key: "fashion",   label: "패션"     },
  { key: "travel",    label: "여행"     },
  { key: "broadcast", label: "방송·연예" },
  { key: "fb",        label: "F&B"      },
];

const SORTS: { key: Sort; label: string }[] = [
  { key: "latest", label: "최신순" },
  { key: "views",  label: "조회순" },
  { key: "hot",    label: "🔥 핫한순" },
];


// naver(검색 API) 소스는 2026-09 제거 — sort=date 키워드 검색이라 관련성 필터가
// 없고 카페/블로그 검색 특성상 썸네일도 없어 실제 밈이 아닌 정보성 글까지 섞여 품질 미달.
// 라벨은 제거하되 크롤러 비활성화 이전 수집분은 7일 기간 필터가 지나면 자연 소멸.
const SOURCES = Object.values(SOURCE_LABEL);

// 개별 게시물이 아니라 "검색어 + 수치" 시그널인 소스 — 메인 피드(그리드/리스트)에서
// 제외하고 별도 트렌드 티커로 노출 (링크를 눌러도 콘텐츠가 없어 다른 소스와 성격이 다름)
const TREND_SOURCES = new Set(["google_trends", "naver_datalab", "naver_realtime"]);

// ── "오늘의 찐밈" 선정 가중치 (2026-11) ──────────────────────────────
// 소스를 16개나 섞다 보니 라이프스타일 매거진·일반 트렌딩 영상까지 "밈"으로
// 노출되어 정체성이 흐려진다는 피드백 반영. raw 피드 구조는 그대로 두고,
// 유머 커뮤니티·밈채널 비중 + 확산 속도 + 실시간 검색어 교차검증을 가중해
// 상위 5건만 먼저 보여주는 에디토리얼 레이어를 얹는다.
const SOURCE_FIT_WEIGHT: Record<string, number> = {
  // 진짜 밈·유머 커뮤니티
  humoruniv: 1.5, theqoo: 1.5, pannate: 1.5, instiz: 1.5,
  youtube_meme_ch: 1.5, gogumafarm: 1.3,
  // 큐레이션된 채널 하이프 — 믿을 만하지만 커뮤니티보단 한 단계 낮게
  youtube_channel_hype: 1.2,
  // 일반 유튜브 트렌딩 — 공식 MV·예고편 등 비(非)밈 콘텐츠가 섞여 있어 더 낮게
  youtube_trending_hype: 0.8,
  // 패션 매거진(gqkorea, hypebeast 등)은 2026-12 /fashion 페이지로 분리되어 홈 피드에 없음
};
const DEFAULT_FIT_WEIGHT = 0.6;

// youtube_trending_hype은 일반 인기차트라 공식 뮤비·게임/영화 예고편이 섞임 —
// "밈"으로 보기 어려운 이 패턴은 오늘의 찐밈 후보에서 1차로 제외
const NON_MEME_TITLE_PATTERN = /official|m\/v|\bmv\b|music video|trailer|예고편|뮤직비디오|티저|teaser/i;

// 스켈레톤 카드 — 그리드 카드와 동일한 비율(썸네일 + 텍스트)로 레이아웃 시프트 방지
function SkeletonCard() {
  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden animate-pulse">
      <div className="w-full aspect-[4/3] bg-border" />
      <div className="px-3 py-2.5 space-y-2">
        <div className="h-3.5 bg-border rounded w-full" />
        <div className="h-3.5 bg-border rounded w-2/3" />
        <div className="h-3 bg-border rounded w-1/3 mt-1" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [memes, setMemes]             = useState<Meme[]>([]);
  const [loading, setLoading]         = useState(true);
  const [tab, setTab]                 = useState<Tab>("all");
  const [period, setPeriod]           = useState<Period>("1d");
  const [category, setCategory]       = useState<Category>("all");
  const [sort, setSort]               = useState<Sort>("latest");
  const [search, setSearch]           = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  // 모바일에서 텍스트 리스트가 그리드 전체 아래에 있어 도달까지 스크롤이
  // 지나치게 길어지는 문제 — 뷰 자체를 탭으로 분리 (데스크톱은 기존 스택 유지)
  const [mobileView, setMobileView] = useState<"image" | "text">("image");

  const fetchMemes = useCallback(async () => {
    setLoading(true);

    const since = new Date(
      Date.now() - PERIOD_HOURS[period] * 60 * 60 * 1000
    ).toISOString();

    // 정렬 컬럼 결정 — 핫한순은 클라이언트에서 velocity_score로 처리
    const orderCol  = sort === "views" ? "view_count" : "collected_at";
    const ascending = false;

    let query = supabase
      .from("memes")
      .select("*")
      .gte("collected_at", since)
      // 패션 매거진 기사는 /fashion 페이지로 분리 — 이전 수집분도 여기서 제외
      .not("source", "in", `(${FASHION_SOURCES.join(",")})`)
      // KYM·Giphy는 2026-12 수집 중단 — 이전 수집분도 피드에서 제외
      .not("source", "in", `(${REMOVED_SOURCES.join(",")})`)
      .order(orderCol, { ascending })
      .limit(200);

    if (tab === "domestic") {
      query = query.eq("platform", "domestic");
    } else if (tab === "inflow") {
      query = query.eq("flow_type", "inflow");
    }

    if (category !== "all") {
      query = query.eq("category", category);
    }

    const { data } = await query;
    // 인코딩이 깨진 제목(U+FFFD)은 노출하지 않음
    // 패션 채널(유튜브)은 /fashion으로 분리 — 채널명 기준이라 클라이언트에서 제외
    setMemes(
      (data || [])
        .filter(m => !m.title.includes("\uFFFD") && !isFashionItem(m) && !isBelowSourceThreshold(m))
        // 웃대 thumb.php → 원본, 기본 이미지 → null (thumb.ts 참고)
        .map(m => ({ ...m, image_url: normalizeImageUrl(m.image_url) }))
    );
    setLastUpdated(new Date().toLocaleTimeString("ko-KR"));
    setLoading(false);
  }, [tab, period, category, sort]);

  useEffect(() => { fetchMemes(); }, [fetchMemes]);

  // 트렌드 시그널(검색어+수치)과 실제 콘텐츠(게시물·짤·영상)를 분리
  const trendMemes   = memes.filter(m => TREND_SOURCES.has(m.source));
  const contentMemes = memes.filter(m => !TREND_SOURCES.has(m.source));

  const filtered = contentMemes
    .filter(m => search ? m.title.toLowerCase().includes(search.toLowerCase()) : true)
    .sort((a, b) => {
      if (sort === "hot") return (b.velocity_score || 0) - (a.velocity_score || 0);
      return 0; // latest/views는 Supabase에서 이미 정렬됨
    });

  // 썸네일 유무로 그리드(이미지)와 리스트(텍스트)를 분리 —
  // 썸네일 없는 항목이 그리드에 섞이면 빈 박스가 대량으로 노출되는 문제 방지
  const withImage = filtered.filter(m => !!m.image_url);
  const textOnly  = filtered.filter(m => !m.image_url);

  const trendTop = [...trendMemes]
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .slice(0, 16);

  // velocity_score 최대값 기준 1~5 등급 계산
  const maxVelocity = Math.max(...memes.map(m => m.velocity_score || 0), 1);
  const velocityGrade = (score: number | null): number => {
    if (!score || maxVelocity === 0) return 0;
    return Math.ceil((score / maxVelocity) * 5);
  };

  // ── 오늘의 찐밈 Top 5 산출 ──
  // 점수 = 소스 적합도 가중치 × 정규화된 확산 속도 × 교차검증 보너스.
  // search 중에는 혼선 방지를 위해 숨기고(아래 렌더에서 처리), 현재 탭/기간/
  // 카테고리 필터가 적용된 contentMemes 기준으로 계산해 필터와 일관되게 동작.
  const dailyPickCandidates = contentMemes
    .filter(m => !(m.source === "youtube_trending_hype" && NON_MEME_TITLE_PATTERN.test(m.title)))
    .map(m => {
      const weight = SOURCE_FIT_WEIGHT[m.source] ?? DEFAULT_FIT_WEIGHT;
      const normVelocity = maxVelocity > 0 ? (m.velocity_score || 0) / maxVelocity : 0;
      const crossBonus = m.extra?.cross_verified ? 1.3 : 1.0;
      return { meme: m, fitScore: weight * normVelocity * crossBonus };
    })
    .sort((a, b) => b.fitScore - a.fitScore);

  // 소스당 최대 2개 캡 — 유튜브 두 소스가 수집량의 절반 이상이라 캡 없으면
  // Top 5가 전부 유튜브로 채워져 "큐레이션"의 의미가 없어짐
  const dailyPicks: Meme[] = [];
  const dailyPickSourceCount: Record<string, number> = {};
  for (const { meme } of dailyPickCandidates) {
    const cnt = dailyPickSourceCount[meme.source] || 0;
    if (cnt >= 2) continue;
    dailyPicks.push(meme);
    dailyPickSourceCount[meme.source] = cnt + 1;
    if (dailyPicks.length >= 5) break;
  }
  // 소스 다양성이 부족해 캡만으로 5개를 못 채운 경우, 점수순으로 나머지 채움
  if (dailyPicks.length < 5) {
    for (const { meme } of dailyPickCandidates) {
      if (dailyPicks.includes(meme)) continue;
      dailyPicks.push(meme);
      if (dailyPicks.length >= 5) break;
    }
  }

  const stats = {
    total:  memes.length,
    domestic: memes.filter(m => m.platform === "domestic").length,
    inflow: memes.filter(m => m.flow_type === "inflow").length,
  };

  return (
    <div className="min-h-screen bg-bg text-primary">

      {/* 헤더 */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 bg-bg z-10">
        <div className="flex items-center gap-3">
          <Wordmark name="밈레이더" href="/" />
          <span className="flex items-center gap-1.5 text-xs text-dim font-mono">
            <span className="live-dot w-1.5 h-1.5 rounded-full bg-indep inline-block" />
            LIVE
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-dim font-mono">
          <a href="/weekly" className="text-indep hover:underline whitespace-nowrap">주간 밈</a>
          <a href="/fashion" className="hover:text-primary whitespace-nowrap">패션레이더</a>
          <span className="hidden sm:inline">업데이트 {lastUpdated}</span>
          <button
            onClick={fetchMemes}
            className="px-3 py-1 border border-border rounded whitespace-nowrap text-soft hover:border-muted hover:text-primary transition-colors"
          >
            새로고침
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* ── 서비스 설명 + 수집 현황 (2026-12 정돈: 통계·차트·소스 목록은 접어서 보존, 첫 화면은 콘텐츠부터) ── */}
        <details className="group/status mb-6">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none select-none text-xs font-mono text-dim hover:text-soft transition-colors">
            <span className="truncate">국내외 커뮤니티·SNS·검색어 실시간 수집 · {stats.total}건</span>
            <span className="flex-shrink-0">
              수집 현황 <span className="inline-block transition-transform group-open/status:rotate-180">▾</span>
            </span>
          </summary>

          <div className="mt-4 flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {SOURCES.map(s => (
                <span key={s} className="text-[11px] font-mono px-2 py-0.5 border border-border rounded-md text-dim">
                  {s}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "전체 수집",  value: stats.total,    color: "#e8e8e8" },
                { label: "국내",       value: stats.domestic, color: "#10b981" },
                { label: "해외 유입",  value: stats.inflow,   color: "#3b82f6" },
              ].map(s => (
                <div key={s.label} className="bg-surface border border-border rounded-xl p-4">
                  <div className="text-xs text-dim font-mono mb-1">{s.label}</div>
                  <div className="text-2xl font-mono font-light" style={{ color: s.color }}>
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-surface border border-border rounded-xl p-4">
              <div className="text-xs text-dim font-mono mb-3">소스별 수집 현황</div>
              <FlowChart memes={memes} />
            </div>
          </div>
        </details>

        {/* 실시간 트렌드 키워드 — 검색어+수치 시그널, 콘텐츠 피드와 분리 */}
        {!loading && <TrendTicker items={trendTop} />}

        {/* 오늘의 찐밈 — raw 피드 전체를 훑지 않아도 되는 에디토리얼 큐레이션 레이어.
            검색 중에는 혼선 방지를 위해 숨김 */}
        {!loading && !search && (
          <DailyPicks
            picks={dailyPicks}
            sourceLabel={s => SOURCE_LABEL[s] || s}
            velocityGrade={velocityGrade}
            onClick={setSelectedMeme}
          />
        )}

        {/* 탭 */}
        <div className="flex gap-1 mb-3 bg-surface border border-border rounded-xl p-1">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2 text-xs font-mono rounded-lg transition-all ${
                tab === t.key
                  ? "bg-border text-primary"
                  : "text-dim hover:text-soft"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 카테고리 + 기간 + 정렬 */}
        <div className="flex flex-col gap-2 mb-4">

          {/* 카테고리 */}
          <div className="flex gap-1 bg-surface border border-border rounded-xl p-1 overflow-x-auto no-scrollbar">
            {CATEGORIES.map(c => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all whitespace-nowrap ${
                  category === c.key
                    ? "bg-border text-primary"
                    : "text-dim hover:text-soft"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

        <div className="flex gap-2 flex-wrap">
            {/* 기간 */}
            <div className="flex gap-1 bg-surface border border-border rounded-xl p-1">
              {PERIODS.map(p => (
                <button
                  key={p.key}
                  onClick={() => setPeriod(p.key)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    period === p.key
                      ? "bg-border text-primary"
                      : "text-dim hover:text-soft"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* 정렬 */}
            <div className="flex gap-1 bg-surface border border-border rounded-xl p-1">
              {SORTS.map(s => (
                <button
                  key={s.key}
                  onClick={() => setSort(s.key)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    sort === s.key
                      ? "bg-border text-primary"
                      : "text-dim hover:text-soft"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 검색 */}
        <input
          type="text"
          placeholder="밈 제목 검색..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm font-mono text-soft placeholder-muted focus:outline-none focus:border-muted mb-4 transition-colors"
        />

        {/* 밈 목록 — 썸네일 있는 소스는 그리드, 없는 소스는 텍스트 리스트로 분리 */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <span className="text-3xl">📭</span>
            <p className="text-sm text-dim font-mono">
              {search ? `"${search}"에 해당하는 밈이 없습니다` : "아직 수집된 데이터가 없습니다"}
            </p>
            <p className="text-xs text-dim font-mono opacity-60">
              크롤러가 주기적으로 데이터를 수집합니다
            </p>
          </div>
        ) : (
          <>
            {/* 모바일 전용 이미지/텍스트 뷰 전환 — 데스크톱은 두 섹션 모두 스택 노출되므로 불필요 */}
            {withImage.length > 0 && textOnly.length > 0 && (
              <div className="flex gap-1 mb-4 bg-surface border border-border rounded-xl p-1 sm:hidden">
                {(
                  [
                    { key: "image" as const, label: `이미지 · ${withImage.length}` },
                    { key: "text"  as const, label: `텍스트 · ${textOnly.length}` },
                  ]
                ).map(v => (
                  <button
                    key={v.key}
                    onClick={() => setMobileView(v.key)}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg transition-all ${
                      mobileView === v.key
                        ? "bg-border text-primary"
                        : "text-dim hover:text-soft"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            )}

            {withImage.length > 0 && (
              <div
                className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 ${
                  mobileView === "text" ? "hidden sm:grid" : ""
                }`}
              >
                {withImage.map((meme, i) => (
                  <MemeCard
                    key={meme.id}
                    meme={meme}
                    index={i}
                    sourceLabel={SOURCE_LABEL[meme.source] || meme.source}
                    velocityGrade={velocityGrade(meme.velocity_score)}
                    onClick={() => setSelectedMeme(meme)}
                  />
                ))}
              </div>
            )}

            {textOnly.length > 0 && (
              <div
                className={`${withImage.length > 0 ? "sm:mt-8" : ""} ${
                  mobileView === "image" ? "hidden sm:block" : ""
                }`}
              >
                <div className="text-xs text-dim font-mono mb-2">
                  텍스트 게시물 · {textOnly.length}건
                </div>
                <div className="flex flex-col gap-2">
                  {textOnly.map(meme => (
                    <TextListRow
                      key={meme.id}
                      meme={meme}
                      sourceLabel={SOURCE_LABEL[meme.source] || meme.source}
                      onClick={() => setSelectedMeme(meme)}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* 드로어 */}
      <MemeDrawer
        meme={selectedMeme}
        sourceLabel={selectedMeme ? (SOURCE_LABEL[selectedMeme.source] || selectedMeme.source) : ""}
        velocityGrade={selectedMeme ? velocityGrade(selectedMeme.velocity_score) : 0}
        onClose={() => setSelectedMeme(null)}
      />
    </div>
  );
}
