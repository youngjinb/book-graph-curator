import React, { useMemo, useState } from 'react';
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
  Eye,
  EyeOff,
  SlidersHorizontal,
  Info,
  UserX,
} from 'lucide-react';
import { CURATOR_POOL, MASTER_BOOKS_DB, PRESETS } from './data/booksData';

const STATUS_BADGE = {
  '출간됨': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '절판/희귀': 'bg-amber-50 text-amber-800 border-amber-200',
  '미출간': 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

const MATCH_TYPE_BADGE = {
  verified: {
    label: '검증된 추천',
    className: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  own_book: {
    label: '본인 저작',
    className: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  axis_match: {
    label: '사고 축 일치',
    className: 'bg-stone-100 text-stone-700 border-stone-200',
  },
};

const QUERY_AXIS_RULES = [
  { axis: '불확실성·확률', terms: ['확률', '통계', '불확실', '리스크', '위험', '예측', '베이즈'] },
  { axis: '인센티브·제도', terms: ['인센티브', '제도', '관료', '규제', '유인', '시장', '거버넌스'] },
  { axis: '시스템·복잡계', terms: ['시스템', '복잡', '연쇄', '네트워크', '플라이휠', '피드백'] },
  { axis: '현장·실무 지식', terms: ['현장', '실무', '비전', '단순', '작은', '실행', '설계', '장인'] },
  { axis: '장기 복리·해자', terms: ['복리', '해자', '장기', '자본', '진입장벽', '내구성'] },
  { axis: '문명·거시 궤적', terms: ['역사', '문명', '에너지', '거시', '지리', '전환'] },
  { axis: '지적 독립·역발상', terms: ['역발상', '독립', '편향', '반증', '제1원칙', '회의'] },
];

const V2_WEIGHTS = {
  verifiedCurator: 5.0,
  boostKeyword: 3.0,
  keyword: 2.0,
  anchorOverlap: 2.0,
  queryToken: 1.5,
};

function isCuratorOwnBook(book, curator) {
  if (!book || !curator) return false;
  if (Array.isArray(book.ownBookCurators) && book.ownBookCurators.includes(curator.id)) {
    return true;
  }
  if (Array.isArray(curator.ownBookIds) && curator.ownBookIds.includes(book.id)) {
    return true;
  }
  const author = (book.author || '').toLowerCase();
  const name = (curator.name || '').trim().toLowerCase();
  if (name && author.includes(name)) return true;
  const aliases = Array.isArray(curator.aliases) ? curator.aliases : [];
  return aliases.some((al) => al && author.includes(String(al).toLowerCase()));
}

function hasVerifiedEndorsement(book, curatorId) {
  if (!book || !curatorId) return false;
  if (Array.isArray(book.unverifiedCurators) && book.unverifiedCurators.includes(curatorId)) {
    return false;
  }
  if (Array.isArray(book.verifiedCurators) && book.verifiedCurators.includes(curatorId)) {
    return true;
  }
  const ev = book.curatorEvidence;
  if (ev && typeof ev === 'object') {
    const entry = Array.isArray(ev)
      ? ev.find((item) => item?.curatorId === curatorId)
      : ev[curatorId];
    if (entry && (entry.sourceUrl || entry.url || entry.source || entry.note || entry.quote)) {
      return true;
    }
  }
  return false;
}

function evaluateBookMatchesV2({
  books = [],
  activeCuratorObjs = [],
  selectedAnchorObjs = [],
  selectedCurators = [],
  customQuery = '',
  extractedKeywords = [],
  keywordModes = {},
  statusFilter = 'ALL',
  minMatchPercent = 0,
  excludeCuratorBooks = false,
}) {
  const hasSelection =
    selectedCurators.length > 0 ||
    selectedAnchorObjs.length > 0 ||
    customQuery.trim().length > 0;

  if (!hasSelection) return [];

  const anchorKeywords = new Set(
    selectedAnchorObjs.flatMap((b) => b.keywords || [])
  );

  const excludedKeywords = Object.entries(keywordModes)
    .filter(([, mode]) => mode === 'exclude')
    .map(([kw]) => kw);

  const boostedKeywords = Object.entries(keywordModes)
    .filter(([, mode]) => mode === 'boost')
    .map(([kw]) => kw);

  const normalKeywords = extractedKeywords
    .map((item) => (typeof item === 'string' ? item : item.keyword))
    .filter((kw) => !boostedKeywords.includes(kw) && !excludedKeywords.includes(kw));

  const queryTokens = customQuery
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const maxPossibleScore = Math.max(
    1,
    selectedCurators.length * V2_WEIGHTS.verifiedCurator +
      boostedKeywords.length * V2_WEIGHTS.boostKeyword +
      Math.min(normalKeywords.length, 4) * V2_WEIGHTS.keyword +
      (selectedAnchorObjs.length > 0 ? V2_WEIGHTS.anchorOverlap : 0) +
      queryTokens.length * V2_WEIGHTS.queryToken
  );

  return books
    .filter((book) => {
      if (book.hasKoreanEdition === false) return false;
      if (statusFilter !== 'ALL' && book.status !== statusFilter) return false;

      const bookKws = book.keywords || [];
      if (excludedKeywords.some((ex) => bookKws.includes(ex))) return false;

      if (
        excludeCuratorBooks &&
        activeCuratorObjs.some((curator) => isCuratorOwnBook(book, curator))
      ) {
        return false;
      }

      return true;
    })
    .map((book) => {
      const bookKws = book.keywords || [];
      const candidateCurators = Array.from(
        new Set([...(book.verifiedCurators || []), ...(book.curators || [])])
      );

      const verifiedCuratorIds = selectedCurators.filter(
        (cid) => candidateCurators.includes(cid) && hasVerifiedEndorsement(book, cid)
      );

      const matchedOwnCurators = activeCuratorObjs.filter((curator) =>
        isCuratorOwnBook(book, curator)
      );

      const boostMatches = bookKws.filter((kw) => boostedKeywords.includes(kw));
      const keywordMatches = bookKws.filter((kw) => normalKeywords.includes(kw));
      const anchorMatches = bookKws.filter((kw) => anchorKeywords.has(kw));

      const haystack = `${book.title || ''} ${book.author || ''} ${book.reason || ''} ${bookKws.join(' ')} ${(book.focusTags || []).join(' ')} ${(book.shelves || []).join(' ')}`.toLowerCase();
      const queryMatches = queryTokens.filter((token) => haystack.includes(token));

      let matchType = 'axis_match';
      if (verifiedCuratorIds.length > 0) {
        matchType = 'verified';
      } else if (matchedOwnCurators.length > 0) {
        matchType = 'own_book';
      }

      const relevancePoints =
        verifiedCuratorIds.length * V2_WEIGHTS.verifiedCurator +
        boostMatches.length * V2_WEIGHTS.boostKeyword +
        keywordMatches.length * V2_WEIGHTS.keyword +
        (anchorMatches.length > 0 ? V2_WEIGHTS.anchorOverlap : 0) +
        queryMatches.length * V2_WEIGHTS.queryToken;

      const matchPercent =
        relevancePoints > 0
          ? Math.min(100, Math.round((relevancePoints / maxPossibleScore) * 100))
          : 0;

      const tieBreaker =
        relevancePoints > 0 ? relevancePoints + ((book.goodreadsRating || 4.0) - 3.8) * 0.2 : 0;

      const totalMatchedKeywords = boostMatches.length + keywordMatches.length;
      const overlapSummaryParts = [];
      if (verifiedCuratorIds.length > 0) overlapSummaryParts.push(`검증 추천 ${verifiedCuratorIds.length}`);
      if (matchedOwnCurators.length > 0) overlapSummaryParts.push(`본인 저작`);
      if (totalMatchedKeywords > 0) overlapSummaryParts.push(`사고 축 ${totalMatchedKeywords}`);

      return {
        ...book,
        matchType,
        verifiedCuratorIds,
        matchedOwnCurators,
        curatorMatches: verifiedCuratorIds.length,
        keywordMatches: totalMatchedKeywords,
        relevancePoints,
        matchPercent,
        tieBreaker,
        overlapSummary: overlapSummaryParts.join(' · ') || '검색어 일치',
      };
    })
    .filter((book) => book.relevancePoints > 0 && book.matchPercent >= minMatchPercent)
    .sort((a, b) => {
      if (b.tieBreaker !== a.tieBreaker) return b.tieBreaker - a.tieBreaker;
      return b.verifiedCuratorIds.length - a.verifiedCuratorIds.length;
    });
}

export default function BookGraphCurator() {
  const [selectedCurators, setSelectedCurators] = useState([]);
  const [selectedAnchors, setSelectedAnchors] = useState([]);
  const [customQuery, setCustomQuery] = useState('');
  const [keywordModes, setKeywordModes] = useState({}); // 'boost' | 'exclude'
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [activeBook, setActiveBook] = useState(null);
  const [showFocusTags, setShowFocusTags] = useState(true);
  const [minMatchPercent, setMinMatchPercent] = useState(30);
  const [excludeCuratorBooks, setExcludeCuratorBooks] = useState(false);

  const visibleBooksPool = useMemo(() => {
    return MASTER_BOOKS_DB.filter((b) => b.hasKoreanEdition !== false);
  }, []);

  const anchorBooks = useMemo(() => {
    const pickedIds = ['kr-14', 'kr-40', 'kr-172', 'kr-11', 'kr-17'];
    const found = pickedIds
      .map((id) => visibleBooksPool.find((b) => b.id === id))
      .filter(Boolean);
    return found.length > 0 ? found : visibleBooksPool.slice(0, 4);
  }, [visibleBooksPool]);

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
      const c = CURATOR_POOL.find((x) => x.id === cid);
      (c?.keywords || []).forEach((kw) => {
        counts[kw] = (counts[kw] || 0) + 1;
      });
    });
    selectedAnchors.forEach((aid) => {
      const a = anchorBooks.find((x) => x.id === aid);
      (a?.keywords || []).forEach((kw) => {
        counts[kw] = (counts[kw] || 0) + 1;
      });
    });

    if (customQuery.trim()) {
      const q = customQuery.toLowerCase();
      QUERY_AXIS_RULES.forEach(({ axis, terms }) => {
        if (terms.some((t) => q.includes(t))) {
          counts[axis] = (counts[axis] || 0) + 1;
        }
      });
    }

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([keyword, count]) => ({ keyword, count }));
  }, [selectedCurators, selectedAnchors, customQuery, anchorBooks]);

  const activeCuratorObjs = useMemo(() => {
    return CURATOR_POOL.filter((c) => selectedCurators.includes(c.id));
  }, [selectedCurators]);

  const selectedAnchorObjs = useMemo(() => {
    return anchorBooks.filter((b) => selectedAnchors.includes(b.id));
  }, [anchorBooks, selectedAnchors]);

  const rankedBooks = useMemo(() => {
    return evaluateBookMatchesV2({
      books: visibleBooksPool,
      activeCuratorObjs,
      selectedAnchorObjs,
      selectedCurators,
      customQuery,
      extractedKeywords,
      keywordModes,
      statusFilter,
      minMatchPercent,
      excludeCuratorBooks,
    });
  }, [
    visibleBooksPool,
    activeCuratorObjs,
    selectedAnchorObjs,
    selectedCurators,
    customQuery,
    extractedKeywords,
    keywordModes,
    statusFilter,
    minMatchPercent,
    excludeCuratorBooks,
  ]);

  const applyPreset = (preset) => {
    setSelectedCurators(preset.curators || []);
    setSelectedAnchors(preset.anchorIds || preset.anchors || []);
    setCustomQuery(preset.query || '');
    setKeywordModes({});
  };

  const resetAll = () => {
    setSelectedCurators([]);
    setSelectedAnchors([]);
    setCustomQuery('');
    setKeywordModes({});
    setStatusFilter('ALL');
    setMinMatchPercent(30);
    setExcludeCuratorBooks(false);
  };

  const getCuratorNames = (ids = []) =>
    ids
      .map((id) => CURATOR_POOL.find((c) => c.id === id)?.name)
      .filter(Boolean);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                <Compass className="h-3.5 w-3.5" />
                사유 기반 도서 큐레이션 프로토타입
              </div>
              <h1 className="font-editorial mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                인물·도서 시드에서 추출하는 한국 도서 추천 엔진
              </h1>
              <p className="mt-1 text-sm text-stone-600">
                선택한 사상가·실천가나 기준 도서에서 공통 사고 축을 뽑아 국내 출간 도서와 매칭합니다.
              </p>
            </div>
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              초기화
            </button>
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
                  placeholder="예: 확률, 인센티브, 현장, 복리, 규제..."
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2 pl-9 pr-3 text-sm focus:border-stone-700 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-700">
                  인물 풀 ({selectedCurators.length}명 선택 / 전체 {CURATOR_POOL.length}명)
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setExcludeCuratorBooks((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                      excludeCuratorBooks
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <UserX className="h-3 w-3" />
                    {excludeCuratorBooks ? '본인 책 제외 중' : '본인 책 포함 중'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFocusTags((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                      showFocusTags
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : 'border-stone-200 bg-stone-50 text-stone-500 hover:bg-stone-100'
                    }`}
                  >
                    {showFocusTags ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    {showFocusTags ? '고유 태그 포함' : '고유 태그 미포함'}
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {CURATOR_POOL.map((curator) => {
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

              {showFocusTags &&
                activeCuratorObjs.some((c) => Array.isArray(c.focusTags) && c.focusTags.length > 0) && (
                  <div className="mt-3 rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 text-xs">
                    <div className="font-semibold text-amber-900 mb-1.5">선택 인물 고유 관점 태그 (선택)</div>
                    <div className="space-y-1">
                      {activeCuratorObjs
                        .filter((c) => Array.isArray(c.focusTags) && c.focusTags.length > 0)
                        .map((c) => (
                          <div key={c.id} className="flex flex-wrap items-center gap-1">
                            <span className="font-medium text-stone-700 mr-1">{c.name}:</span>
                            {c.focusTags.map((ft) => (
                              <span
                                key={ft}
                                className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-900"
                              >
                                #{ft}
                              </span>
                            ))}
                          </div>
                        ))}
                    </div>
                  </div>
                )}
            </div>

            <div className="mt-5">
              <span className="mb-2 block text-xs font-semibold text-stone-700">
                기준 앵커 도서 ({selectedAnchors.length}권 선택)
              </span>
              <div className="space-y-2">
                {anchorBooks.map((book) => {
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
                          {book.author}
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
              STEP 02 · 추출된 공통 사고 축 (클릭하여 강조·제외)
            </div>
            <p className="mt-1 text-xs text-stone-500">
              1회 클릭: <strong className="text-indigo-700">강조</strong> · 2회 클릭: <strong className="text-rose-700">제외</strong> · 3회 클릭: 기본
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {extractedKeywords.length === 0 ? (
                <p className="text-xs text-stone-400">인물이나 도서, 검색어를 선택하면 공통 사고 축이 추출됩니다.</p>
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
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-stone-700" />
                <h2 className="text-sm font-bold text-stone-900">
                  STEP 03 · 매칭된 한국 도서 ({rankedBooks.length}권)
                </h2>
              </div>

              <label className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 text-xs text-stone-700">
                <SlidersHorizontal className="h-3.5 w-3.5 text-stone-500" />
                <span>일치도 마지노선</span>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={minMatchPercent}
                  onChange={(e) => setMinMatchPercent(Number(e.target.value))}
                  className="w-20 accent-stone-900"
                />
                <span className="font-bold text-stone-900">{minMatchPercent}%+</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Filter className="mr-1 h-3.5 w-3.5 text-stone-400" />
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

          <div className="rounded-xl border border-stone-200/90 bg-stone-100/70 px-4 py-2.5 text-xs leading-relaxed text-stone-600">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-500" />
              <div>
                <span className="font-semibold text-stone-800">매칭 기준 안내: </span>
                현재 <strong>일치도 {minMatchPercent}% 이상</strong>인 도서만 표시합니다. 실제 추천 기록이 확인된 <strong>검증된 추천</strong>과 <strong>사고 축 일치</strong>·<strong>본인 저작</strong>을 구분해 계산하며, 키워드 <strong>강조</strong> 시 가산점이 더해지고 <strong>제외</strong> 시 해당 키워드 도서가 빠집니다.
                {excludeCuratorBooks && (
                  <>
                    {' '}
                    선택한 추천자 <strong>본인 책은 제외</strong> 중입니다.
                  </>
                )}
              </div>
            </div>
          </div>

          {!hasAnySelection ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center">
              <p className="text-sm font-medium text-stone-600">
                왼쪽 STEP 01에서 인물이나 기준 도서를 선택하거나 관심 주제를 입력해 보세요.
              </p>
              <p className="mt-1 text-xs text-stone-400">
                선택한 시드의 공통 사고 축과 일치하는 한국 도서만 이곳에 나타납니다.
              </p>
            </div>
          ) : rankedBooks.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center">
              <p className="text-sm font-medium text-stone-600">
                현재 일치도 마지노선({minMatchPercent}%+)과 필터 조건에 맞는 도서가 없습니다.
              </p>
              <p className="mt-1 text-xs text-stone-400">
                마지노선을 낮추거나 인물을 추가·변경해 보세요.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {rankedBooks.map((book) => {
                const matchBadge = MATCH_TYPE_BADGE[book.matchType] || MATCH_TYPE_BADGE.axis_match;
                const verifiedNames = getCuratorNames(book.verifiedCuratorIds);

                return (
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
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${matchBadge.className}`}
                          >
                            {book.matchType === 'verified' && verifiedNames.length > 0
                              ? `${matchBadge.label} · ${verifiedNames.join(', ')}`
                              : matchBadge.label}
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

                    {book.reason && (
                      <p className="mt-3 text-sm leading-relaxed text-stone-700">{book.reason}</p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {(book.keywords || []).map((kw) => (
                          <span
                            key={kw}
                            className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700"
                          >
                            #{kw}
                          </span>
                        ))}
                        {showFocusTags &&
                          Array.isArray(book.focusTags) &&
                          book.focusTags.map((ft) => (
                            <span
                              key={ft}
                              className="rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-medium text-amber-900"
                            >
                              #{ft}
                            </span>
                          ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500">
                        상세 보기 <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {activeBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_BADGE[activeBook.status] || 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {activeBook.status}
                  </span>
                  {activeBook.matchType && (
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        (MATCH_TYPE_BADGE[activeBook.matchType] || MATCH_TYPE_BADGE.axis_match).className
                      }`}
                    >
                      {(MATCH_TYPE_BADGE[activeBook.matchType] || MATCH_TYPE_BADGE.axis_match).label}
                    </span>
                  )}
                </div>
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

            {activeBook.excerpt && (
              <blockquote className="font-editorial mt-4 rounded-xl border-l-4 border-stone-800 bg-stone-50 p-3.5 text-sm italic leading-relaxed text-stone-700">
                “{activeBook.excerpt}”
              </blockquote>
            )}

            {activeBook.reason && (
              <p className="mt-4 text-sm leading-relaxed text-stone-700">{activeBook.reason}</p>
            )}

            {Array.isArray(activeBook.verifiedCurators) && activeBook.verifiedCurators.length > 0 && (
              <div className="mt-4">
                <div className="text-xs font-semibold text-stone-500">검증된 추천 인물</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {getCuratorNames(activeBook.verifiedCurators).map((name) => (
                    <span
                      key={name}
                      className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {showFocusTags && Array.isArray(activeBook.focusTags) && activeBook.focusTags.length > 0 && (
              <div className="mt-4">
                <div className="text-xs font-semibold text-stone-500">고유 관점 태그 (선택)</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {activeBook.focusTags.map((ft) => (
                    <span
                      key={ft}
                      className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900"
                    >
                      #{ft}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(activeBook.shelves) && activeBook.shelves.length > 0 && (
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
            )}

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
