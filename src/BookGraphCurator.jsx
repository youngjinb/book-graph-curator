import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Sparkles,
  Tag,
  User,
  Layers,
  ExternalLink,
  X,
  Plus,
  Check,
  Filter,
  Compass,
  RotateCcw,
  RefreshCw,
  Table2,
} from 'lucide-react';
import {
  CURATOR_POOL as INITIAL_CURATORS,
  KOREAN_BOOKS_DB as INITIAL_BOOKS,
  PRESETS,
} from './data/booksData';
import EditorialWorkbench from './EditorialWorkbench';

const STORAGE_BOOKS_KEY = 'bgc_editorial_books_v6';
const STORAGE_CURATORS_KEY = 'bgc_editorial_curators_v6';

const STATUS_BADGE = {
  '출간됨': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '절판/희귀': 'bg-amber-50 text-amber-800 border-amber-200',
};

const AUTHOR_NAME_TO_CURATOR_ID = {
  '찰리 멍거': 'munger',
  '나심 니콜라스 탈레브': 'taleb',
  '나심 탈레브': 'taleb',
  '제이슨 프라이드': 'fried',
  '제프 베조스': 'bezos',
  '토머스 소웰': 'sowell',
  '네이트 실버': 'silver',
  '필 로젠츠바이크': 'rosenzweig',
  '이언 모리스': 'morris',
  '나발 라비칸트': 'naval',
  '일론 머스크': 'musk',
  '존 콜리슨': 'collison',
};

function isBookWrittenBySelectedCurator(book, selectedCurators) {
  if (selectedCurators.length === 0) return false;
  const normalized = book.author.split('·')[0].trim();
  const matchedCuratorId =
    AUTHOR_NAME_TO_CURATOR_ID[normalized] || AUTHOR_NAME_TO_CURATOR_ID[book.author.trim()];
  return Boolean(matchedCuratorId && selectedCurators.includes(matchedCuratorId));
}

function extractDistinctiveAnchorBooks(books, count = 5, offset = 0) {
  const total = books.length;
  if (total === 0) return [];

  const scored = books
    .filter((b) => b.status === '출간됨' && b.keywords.length >= 2)
    .map((candidate) => {
      const overlappingBooks = books.filter(
        (other) =>
          other.id !== candidate.id &&
          other.keywords.some((kw) => candidate.keywords.includes(kw))
      ).length;
      const overlapRatio = overlappingBooks / Math.max(1, total - 1);
      const selectivityScore = Math.max(0, 1 - Math.abs(overlapRatio - 0.38) * 2.2);
      const keywordBreadth = Math.min(1, candidate.keywords.length / 3);
      const curatorBridge = Math.min(1, candidate.curators.length / 4);
      const qualityBonus = Math.max(0, (candidate.goodreadsRating - 3.9) * 0.5);

      const anchorScore =
        selectivityScore * 4.0 +
        curatorBridge * 2.5 +
        keywordBreadth * 2.0 +
        qualityBonus;

      return {
        ...candidate,
        overlapRatio,
        anchorScore,
      };
    })
    .sort((a, b) => b.anchorScore - a.anchorScore);

  const pool = scored.slice(0, Math.max(count * 3, 15));
  if (pool.length === 0) return [];
  const rotated = [...pool.slice(offset % pool.length), ...pool.slice(0, offset % pool.length)];

  const picked = [];
  const usedPrimaryKeywords = new Set();

  for (const book of rotated) {
    if (picked.length >= count) break;
    const primaryKw = book.keywords[0];
    if (!usedPrimaryKeywords.has(primaryKw)) {
      picked.push(book);
      usedPrimaryKeywords.add(primaryKw);
    }
  }

  for (const book of rotated) {
    if (picked.length >= count) break;
    if (!picked.some((p) => p.id === book.id)) {
      picked.push(book);
    }
  }

  return picked;
}

export default function BookGraphCurator() {
  const [isEditorialMode, setIsEditorialMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('mode') === 'editorial';
  });

  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BOOKS;
  });

  const [curators, setCurators] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CURATORS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CURATORS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(books));
    } catch {
      // ignore
    }
  }, [books]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURATORS_KEY, JSON.stringify(curators));
    } catch {
      // ignore
    }
  }, [curators]);

  const resetStorage = () => {
    localStorage.removeItem(STORAGE_BOOKS_KEY);
    localStorage.removeItem(STORAGE_CURATORS_KEY);
    setBooks(INITIAL_BOOKS);
    setCurators(INITIAL_CURATORS);
  };

  const enterEditorialMode = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', 'editorial');
    window.history.replaceState({}, '', url);
    setIsEditorialMode(true);
  };

  const exitEditorialMode = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('mode');
    window.history.replaceState({}, '', url);
    setIsEditorialMode(false);
  };

  // Public books exclude internal '미출간 검토' items
  const publicBooks = useMemo(
    () => books.filter((b) => b.status !== '미출간 검토'),
    [books]
  );

  const [selectedCurators, setSelectedCurators] = useState([]);
  const [selectedAnchors, setSelectedAnchors] = useState([]);
  const [customQuery, setCustomQuery] = useState('');
  const [keywordModes, setKeywordModes] = useState({});
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [excludeOwnBooks, setExcludeOwnBooks] = useState(true);
  const [anchorRotation, setAnchorRotation] = useState(0);
  const [activeBook, setActiveBook] = useState(null);

  const dynamicAnchorBooks = useMemo(
    () => extractDistinctiveAnchorBooks(publicBooks, 5, anchorRotation),
    [publicBooks, anchorRotation]
  );

  const hasAnySelection =
    selectedCurators.length > 0 ||
    selectedAnchors.length > 0 ||
    customQuery.trim().length > 0;

  const toggleCurator = (id) => {
    setSelectedCurators((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAnchor = (id) => {
    setSelectedAnchors((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const cycleKeywordMode = (kw) => {
    setKeywordModes((prev) => {
      const current = prev[kw] || 'normal';
      const next = current === 'normal' ? 'boost' : current === 'boost' ? 'exclude' : 'normal';
      return { ...prev, [kw]: next };
    });
  };

  const extractedKeywords = useMemo(() => {
    const counts = {};
    selectedCurators.forEach((cid) => {
      const c = curators.find((x) => x.id === cid);
      c?.keywords.forEach((kw) => {
        counts[kw] = (counts[kw] || 0) + 1;
      });
    });
    selectedAnchors.forEach((aid) => {
      const a = publicBooks.find((x) => x.id === aid);
      a?.keywords.forEach((kw) => {
        counts[kw] = (counts[kw] || 0) + 1;
      });
    });

    if (customQuery.trim()) {
      const q = customQuery.toLowerCase();
      if (q.includes('확률') || q.includes('통계') || q.includes('불확실') || q.includes('리스크')) {
        counts['불확실성·확률'] = (counts['불확실성·확률'] || 0) + 1;
      }
      if (q.includes('시스템') || q.includes('복잡') || q.includes('연쇄')) {
        counts['시스템 역설'] = (counts['시스템 역설'] || 0) + 1;
      }
      if (q.includes('인센티브') || q.includes('제도') || q.includes('관료')) {
        counts['인센티브'] = (counts['인센티브'] || 0) + 1;
      }
      if (q.includes('현장') || q.includes('실무') || q.includes('비전')) {
        counts['현장 지식'] = (counts['현장 지식'] || 0) + 1;
      }
      if (q.includes('설계') || q.includes('장인') || q.includes('단순') || q.includes('작은')) {
        counts['적응적 설계·장인정신'] = (counts['적응적 설계·장인정신'] || 0) + 1;
      }
      if (q.includes('역사') || q.includes('문명') || q.includes('에너지')) {
        counts['에너지·문명 거시사'] = (counts['에너지·문명 거시사'] || 0) + 1;
      }
      if (q.includes('역발상') || q.includes('독립') || q.includes('편향')) {
        counts['역발상·지적 독립성'] = (counts['역발상·지적 독립성'] || 0) + 1;
      }
    }

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([keyword, count]) => ({ keyword, count }));
  }, [selectedCurators, selectedAnchors, customQuery, curators, publicBooks]);

  const rankedBooks = useMemo(() => {
    if (!hasAnySelection) return [];

    const excluded = Object.entries(keywordModes)
      .filter(([, mode]) => mode === 'exclude')
      .map(([kw]) => kw);

    const boosted = Object.entries(keywordModes)
      .filter(([, mode]) => mode === 'boost')
      .map(([kw]) => kw);

    const activeKeywords = extractedKeywords.map((ek) => ek.keyword);
    const queryTerms = customQuery.trim()
      ? customQuery.toLowerCase().split(/\s+/).filter(Boolean)
      : [];

    const maxPossiblePoints = Math.max(
      1,
      selectedCurators.length * 3.0 +
        activeKeywords.length * 1.5 +
        boosted.length * 2.2 +
        queryTerms.length * 1.5
    );

    return publicBooks
      .filter((book) => {
        if (selectedAnchors.includes(book.id)) return false;
        if (statusFilter !== 'ALL' && book.status !== statusFilter) return false;
        if (excluded.some((ex) => book.keywords.includes(ex))) return false;
        if (excludeOwnBooks && isBookWrittenBySelectedCurator(book, selectedCurators)) return false;
        return true;
      })
      .map((book) => {
        const curatorMatches = book.curators.filter((c) => selectedCurators.includes(c)).length;
        const keywordMatches = book.keywords.filter((k) => activeKeywords.includes(k)).length;
        const boostBonus = book.keywords.filter((k) => boosted.includes(k)).length * 2.2;

        let queryBonus = 0;
        if (queryTerms.length > 0) {
          const haystack = `${book.title} ${book.author} ${book.reason} ${book.keywords.join(' ')} ${book.shelves.join(' ')}`.toLowerCase();
          queryTerms.forEach((t) => {
            if (haystack.includes(t)) queryBonus += 1.5;
          });
        }

        const relevancePoints = curatorMatches * 3.0 + keywordMatches * 1.5 + boostBonus + queryBonus;
        const matchPercent =
          relevancePoints > 0
            ? Math.min(100, Math.round((relevancePoints / maxPossiblePoints) * 100))
            : 0;
        const tieBreaker =
          relevancePoints > 0 ? relevancePoints + (book.goodreadsRating - 3.8) * 0.2 : 0;

        const overlapSummaryParts = [];
        if (curatorMatches > 0) overlapSummaryParts.push(`인물 ${curatorMatches}`);
        if (keywordMatches > 0) overlapSummaryParts.push(`키워드 ${keywordMatches}`);

        return {
          ...book,
          curatorMatches,
          keywordMatches,
          relevancePoints,
          matchPercent,
          tieBreaker,
          overlapSummary: overlapSummaryParts.join(' · ') || '검색어 일치',
        };
      })
      .filter((book) => book.relevancePoints > 0)
      .sort((a, b) => b.tieBreaker - a.tieBreaker);
  }, [
    hasAnySelection,
    selectedCurators,
    selectedAnchors,
    extractedKeywords,
    keywordModes,
    statusFilter,
    customQuery,
    excludeOwnBooks,
    publicBooks,
  ]);

  const applyPreset = (preset) => {
    setSelectedCurators(preset.curators);
    setSelectedAnchors(preset.anchorIds || []);
    setCustomQuery(preset.query);
    setKeywordModes({});
  };

  const resetAll = () => {
    setSelectedCurators([]);
    setSelectedAnchors([]);
    setCustomQuery('');
    setKeywordModes({});
    setStatusFilter('ALL');
    setExcludeOwnBooks(true);
  };

  if (isEditorialMode) {
    return (
      <EditorialWorkbench
        books={books}
        setBooks={setBooks}
        curators={curators}
        setCurators={setCurators}
        onResetStorage={resetStorage}
        onExitEditorial={exitEditorialMode}
      />
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                <Compass className="h-3.5 w-3.5" />
                사유 기반 도서 큐레이션 · DB {publicBooks.length}권 탑재
              </div>
              <h1 className="font-editorial mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                인물·도서 시드에서 추출하는 한국 도서 추천 엔진
              </h1>
              <p className="mt-1 text-sm text-stone-600">
                선택한 사상가·실천가나 기준 도서에서 사고 키워드를 뽑아 국내 출간 도서 {publicBooks.length}권 풀과 Goodreads 맥락에 매칭합니다.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={enterEditorialMode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-600 hover:border-stone-400 hover:text-stone-900"
                title="엑셀형 DB 관리 워크벤치 열기 (?mode=editorial)"
              >
                <Table2 className="h-3.5 w-3.5" />
                DB 표 관리
              </button>
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                초기화
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-stone-500">추천 조합 프리셋:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-100"
              >
                <Sparkles className="h-3 w-3 text-amber-600" />
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left: Step 01 & Step 02 */}
        <section className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <User className="h-4 w-4 text-stone-700" />
              STEP 01 · 기준 인물 &amp; 기준 도서 선택
            </div>

            <div className="mt-3">
              <label className="text-xs font-medium text-stone-600">관심 주제·질문 자유 입력</label>
              <div className="relative mt-1">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="예: 확률, 관료제, 장인정신, 작은 조직..."
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2 pl-9 pr-3 text-sm focus:border-stone-700 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700">
                  인물 풀 ({selectedCurators.length}명 선택)
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {curators.map((curator) => {
                  const active = selectedCurators.includes(curator.id);
                  return (
                    <button
                      key={curator.id}
                      onClick={() => toggleCurator(curator.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      {curator.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-700">
                  변별력 기반 앵커 도서 ({selectedAnchors.length}권 선택)
                </span>
                <button
                  type="button"
                  onClick={() => setAnchorRotation((prev) => prev + 1)}
                  className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-stone-600 hover:bg-stone-100"
                  title="DB 변별력 상위 후보군에서 다른 조합 보기"
                >
                  <RefreshCw className="h-3 w-3" />
                  다른 앵커 보기
                </button>
              </div>
              <div className="space-y-2">
                {dynamicAnchorBooks.map((book) => {
                  const active = selectedAnchors.includes(book.id);
                  return (
                    <button
                      key={book.id}
                      onClick={() => toggleAnchor(book.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{book.title}</div>
                        <div className={active ? 'text-stone-300' : 'text-stone-500'}>
                          {book.author} · #{book.keywords[0]}
                        </div>
                      </div>
                      {active ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4 text-stone-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 02: Dynamic Keywords */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              <Tag className="h-4 w-4 text-stone-700" />
              STEP 02 · 추출된 사고 키워드 (클릭하여 강조·제외)
            </div>
            <p className="mt-1 text-xs text-stone-500">
              1회 클릭: <strong className="text-indigo-700">강조(×1.75)</strong> · 2회 클릭: <strong className="text-rose-700">제외</strong> · 3회 클릭: 기본
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {extractedKeywords.length === 0 ? (
                <p className="text-xs text-stone-400">인물이나 도서, 검색어를 선택하면 키워드가 추출됩니다.</p>
              ) : (
                extractedKeywords.map(({ keyword, count }) => {
                  const mode = keywordModes[keyword] || 'normal';
                  const styleClass =
                    mode === 'boost'
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : mode === 'exclude'
                      ? 'border-rose-300 bg-rose-50 text-rose-700 line-through'
                      : 'border-stone-200 bg-stone-100 text-stone-800';

                  return (
                    <button
                      key={keyword}
                      onClick={() => cycleKeywordMode(keyword)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${styleClass}`}
                    >
                      <span>{keyword}</span>
                      <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[10px]">
                        {mode === 'boost' ? '강조' : mode === 'exclude' ? '제외' : count}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Right: Step 03 Matched Books */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-stone-700" />
              <h2 className="text-sm font-bold text-stone-900">
                STEP 03 · 매칭된 한국 도서 ({rankedBooks.length}권)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setExcludeOwnBooks((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  excludeOwnBooks
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                본인 저서 제외 {excludeOwnBooks ? 'ON' : 'OFF'}
              </button>

              <Filter className="ml-1 mr-0.5 h-3.5 w-3.5 text-stone-400" />
              {['ALL', '출간됨', '절판/희귀'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    statusFilter === st
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {st === 'ALL' ? '전체' : st}
                </button>
              ))}
            </div>
          </div>

          {!hasAnySelection ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center">
              <p className="text-sm font-medium text-stone-600">
                왼쪽 STEP 01에서 인물이나 기준 도서를 선택하거나 관심 주제를 입력해 보세요.
              </p>
              <p className="mt-1 text-xs text-stone-400">
                선택한 시드의 사고 키워드와 일치하는 한국 도서만 이곳에 나타납니다.
              </p>
            </div>
          ) : rankedBooks.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center">
              <p className="text-sm font-medium text-stone-600">
                현재 선택한 조건과 필터에 일치하는 도서가 없습니다.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {rankedBooks.map((book) => (
                <article
                  key={book.id}
                  onClick={() => setActiveBook(book)}
                  className="cursor-pointer rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-stone-400"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-editorial text-base font-bold text-stone-900">{book.title}</h3>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                            STATUS_BADGE[book.status] || 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {book.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {book.author} · {book.publisher} ({book.year}) · Goodreads ★ {book.goodreadsRating}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-editorial inline-block rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-bold text-stone-800">
                        일치도 {book.matchPercent}%
                      </span>
                      <div className="mt-1 text-[11px] text-stone-500">{book.overlapSummary}</div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-stone-700">{book.reason}</p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {book.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500">
                      상세 보기 <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {activeBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    STATUS_BADGE[activeBook.status] || 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {activeBook.status}
                </span>
                <h3 className="font-editorial mt-2 text-xl font-bold text-stone-900">{activeBook.title}</h3>
                <p className="text-xs text-stone-500">
                  {activeBook.author} · {activeBook.publisher} ({activeBook.year}) · Goodreads ★{' '}
                  {activeBook.goodreadsRating}
                </p>
              </div>
              <button
                onClick={() => setActiveBook(null)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <blockquote className="font-editorial mt-4 rounded-xl border-l-4 border-stone-800 bg-stone-50 p-3.5 text-sm italic leading-relaxed text-stone-700">
              “{activeBook.excerpt}”
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-stone-700">{activeBook.reason}</p>

            <div className="mt-4">
              <div className="text-xs font-semibold text-stone-500">Goodreads Shelves 태그</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {activeBook.shelves.map((sh) => (
                  <span
                    key={sh}
                    className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs text-stone-600"
                  >
                    {sh}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setActiveBook(null)}
                className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
