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
} from 'lucide-react';

const CURATOR_POOL = [
  {
    id: 'munger',
    name: '찰리 멍거',
    role: '투자자 · 격자틀 사고',
    keywords: ['시스템 역설', '인센티브', '불확실성·확률', '역발상·지적 독립성'],
    summary: '복수 학문의 핵심 멘탈모델을 교차해 인센티브와 인지편향을 꿰뚫어 보는 관점.',
  },
  {
    id: 'taleb',
    name: '나심 탈레브',
    role: '확률론자 · 리스크 철학가',
    keywords: ['불확실성·확률', '시스템 역설', '현장 지식', '역발상·지적 독립성'],
    summary: '극단적 변동성(꼬리 위험), 모델 과신 경계, 현장 지식과 비대칭 리스크를 중시.',
  },
  {
    id: 'fried',
    name: '제이슨 프라이드',
    role: '소프트웨어 창업자 · 제품 설계자',
    keywords: ['적응적 설계·장인정신', '현장 지식', '역발상·지적 독립성'],
    summary: '불필요한 복잡성을 덜어내고 작은 팀·명확한 기준·침착한 실행을 추구.',
  },
  {
    id: 'bezos',
    name: '제프 베조스',
    role: '창업자 · 장기 시스템 설계자',
    keywords: ['시스템 역설', '적응적 설계·장인정신', '불확실성·확률'],
    summary: '변하지 않는 본질에 집중하고, 되돌릴 수 있는 결정과 장기 복리 구조를 설계.',
  },
  {
    id: 'sowell',
    name: '토머스 소웰',
    role: '경제학자 · 사회사상가',
    keywords: ['현장 지식', '인센티브', '역발상·지적 독립성'],
    summary: '추상적 비전보다 현장의 분산된 지식, 트레이드오프, 제도의 의도치 않은 결과를 추적.',
  },
  {
    id: 'silver',
    name: '네이트 실버',
    role: '통계학자 · 예측 분석가',
    keywords: ['불확실성·확률', '시스템 역설', '역발상·지적 독립성'],
    summary: '확률적 사고와 베이즈식 업데이트로 신호와 소음을 구분하고 예측의 한계를 인정.',
  },
  {
    id: 'rosenzweig',
    name: '필 로젠츠바이크',
    role: '경영학자 · 의사결정 연구자',
    keywords: ['불확실성·확률', '현장 지식', '역발상·지적 독립성'],
    summary: '사후 결과에 꿰맞춘 성과 신화(헤일로 효과)를 경계하고 통제 가능한 판단 과정을 분리.',
  },
  {
    id: 'morris',
    name: '이언 모리스',
    role: '역사학자 · 고고학자',
    keywords: ['에너지·문명 거시사', '시스템 역설'],
    summary: '에너지 포획과 지리·사회 발전 지표를 통해 문명과 가치관의 장기 궤적을 조망.',
  },
  {
    id: 'miyazaki',
    name: '미야자키 하야오',
    role: '애니메이션 감독 · 장인',
    keywords: ['적응적 설계·장인정신', '현장 지식', '에너지·문명 거시사'],
    summary: '손의 감각과 자연·현장의 디테일을 살려 서사와 세계관을 축적하는 장인적 태도.',
  },
];

const ANCHOR_BOOKS = [
  {
    id: 'anchor-thinking-fast-slow',
    title: '생각에 관한 생각',
    author: '대니얼 카너먼',
    keywords: ['불확실성·확률', '역발상·지적 독립성'],
  },
  {
    id: 'anchor-guns-germs-steel',
    title: '총, 균, 쇠',
    author: '재레드 다이아몬드',
    keywords: ['에너지·문명 거시사', '현장 지식'],
  },
  {
    id: 'anchor-craftsman',
    title: '장인',
    author: '리처드 세넷',
    keywords: ['적응적 설계·장인정신', '현장 지식'],
  },
  {
    id: 'anchor-signal-noise',
    title: '신호와 소음',
    author: '네이트 실버',
    keywords: ['불확실성·확률', '시스템 역설'],
  },
];

const KOREAN_BOOKS_DB = [
  {
    id: 'kr-1',
    title: '가치관의 탄생',
    author: '이언 모리스',
    translator: '김명남',
    publisher: '반니',
    year: 2016,
    status: '출간됨',
    goodreadsRating: 4.24,
    shelves: ['history', 'anthropology', 'macro-trends'],
    keywords: ['에너지·문명 거시사', '시스템 역설'],
    curators: ['morris', 'munger'],
    reason: '에너지 포획 방식이 인간의 도덕·평등·제도를 어떻게 바꾸었는지 거시적으로 추적합니다.',
    excerpt: '인간의 가치관은 하늘에서 떨어진 추상이 아니라 생존과 에너지 환경에 적응하며 형성된다.',
  },
  {
    id: 'kr-2',
    title: '신호와 소음',
    author: '네이트 실버',
    translator: '이건',
    publisher: '더퀘스트',
    year: 2013,
    status: '출간됨',
    goodreadsRating: 4.05,
    shelves: ['probability', 'statistics', 'decision-making'],
    keywords: ['불확실성·확률', '역발상·지적 독립성'],
    curators: ['silver', 'taleb'],
    reason: '방대한 데이터 속에서 진짜 신호를 가려내고 예측의 오차 범위를 정직하게 다루는 확률적 사고서입니다.',
    excerpt: '가장 훌륭한 예측가는 정답을 맞히는 사람이 아니라 자신이 무엇을 모르는지 아는 사람이다.',
  },
  {
    id: 'kr-3',
    title: '헤일로 이펙트',
    author: '필 로젠츠바이크',
    translator: '이진원',
    publisher: '부키',
    year: 2008,
    status: '출간됨',
    goodreadsRating: 3.98,
    shelves: ['management', 'psychology', 'strategy'],
    keywords: ['불확실성·확률', '현장 지식', '역발상·지적 독립성'],
    curators: ['rosenzweig', 'munger', 'sowell'],
    reason: '기업 성과가 나온 뒤 사후적으로 만들어지는 성공 신화를 걷어내고 의사결정 본질을 짚습니다.',
    excerpt: '성과가 좋다고 해서 전략이나 문화가 처음부터 완벽했다고 단정하는 것은 착각이다.',
  },
  {
    id: 'kr-4',
    title: '비전의 충돌',
    author: '토머스 소웰',
    translator: '김이재',
    publisher: '폴리테이아',
    year: 2015,
    status: '출간됨',
    goodreadsRating: 4.31,
    shelves: ['economics', 'philosophy', 'politics'],
    keywords: ['현장 지식', '인센티브', '역발상·지적 독립성'],
    curators: ['sowell', 'munger'],
    reason: '인간 본성과 사회 질서에 대한 상반된 비전이 정책과 논쟁을 어떻게 가르는지 명쾌하게 해부합니다.',
    excerpt: '비전은 검증 가능한 가설이기보다 우리가 세상을 이해하는 출발점이다.',
  },
  {
    id: 'kr-5',
    title: '리워크',
    author: '제이슨 프라이드 · 데이비드 하이네마이어 핸슨',
    translator: '박세령',
    publisher: '한국경제신문i',
    year: 2010,
    status: '출간됨',
    goodreadsRating: 4.02,
    shelves: ['business', 'productivity', 'design'],
    keywords: ['적응적 설계·장인정신', '역발상·지적 독립성'],
    curators: ['fried', 'bezos'],
    reason: '거창한 계획과 비대해진 회의 대신 작고 단단한 실행과 본질적 제품 설계를 강조합니다.',
    excerpt: '일시적인 열광보다 매일 반복할 수 있는 작고 현실적인 습관이 만든다.',
  },
  {
    id: 'kr-6',
    title: '무엇이 재앙을 만드는가',
    author: '찰스 페로',
    translator: '이창신',
    publisher: '알에이치코리아',
    year: 2013,
    status: '절판/희귀',
    goodreadsRating: 4.31,
    shelves: ['systems-thinking', 'risk', 'engineering'],
    keywords: ['시스템 역설', '불확실성·확률', '현장 지식'],
    curators: ['taleb', 'silver', 'bezos'],
    reason: '촘촘하게 얽힌 복합 시스템에서는 예상 밖의 연쇄 오류가 구조적으로 발생할 수 있음을 보여줍니다.',
    excerpt: '복잡성과 결합도가 높아질수록 실패는 예외가 아니라 시스템의 일부가 된다.',
  },
  {
    id: 'kr-7',
    title: '출발점',
    author: '미야자키 하야오',
    translator: '김은정',
    publisher: '대원씨아이',
    year: 2002,
    status: '절판/희귀',
    goodreadsRating: 4.28,
    shelves: ['animation', 'craft', 'essays'],
    keywords: ['적응적 설계·장인정신', '현장 지식', '에너지·문명 거시사'],
    curators: ['miyazaki', 'fried'],
    reason: '작품 구상과 현장 제작 과정에서 겪은 고민, 손의 감각과 시대 인식을 담은 에세이집입니다.',
    excerpt: '지금 이 시대에 무엇을 그려야 하는지는 책상 위보다 현장에서 더 선명해진다.',
  },
];

const PRESETS = [
  {
    label: '확률 · 리스크 · 현실 직시',
    curators: ['munger', 'taleb', 'silver'],
    anchors: ['anchor-thinking-fast-slow'],
    query: '확률과 불확실성',
  },
  {
    label: '작은 시스템 · 장인적 설계',
    curators: ['fried', 'bezos', 'miyazaki'],
    anchors: ['anchor-craftsman'],
    query: '단순함과 설계',
  },
  {
    label: '제도 · 인센티브 · 거시사',
    curators: ['sowell', 'morris', 'rosenzweig'],
    anchors: ['anchor-guns-germs-steel'],
    query: '인센티브와 문명',
  },
];

const STATUS_BADGE = {
  '출간됨': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '절판/희귀': 'bg-amber-50 text-amber-800 border-amber-200',
};

export default function BookGraphCurator() {
  const [selectedCurators, setSelectedCurators] = useState([]);
  const [selectedAnchors, setSelectedAnchors] = useState([]);
  const [customQuery, setCustomQuery] = useState('');
  const [keywordModes, setKeywordModes] = useState({}); // 'boost' | 'exclude'
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [activeBook, setActiveBook] = useState(null);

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
      c?.keywords.forEach((kw) => {
        counts[kw] = (counts[kw] || 0) + 1;
      });
    });
    selectedAnchors.forEach((aid) => {
      const a = ANCHOR_BOOKS.find((x) => x.id === aid);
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
  }, [selectedCurators, selectedAnchors, customQuery]);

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

    return KOREAN_BOOKS_DB.filter((book) => {
      if (statusFilter !== 'ALL' && book.status !== statusFilter) return false;
      if (excluded.some((ex) => book.keywords.includes(ex))) return false;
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
  }, [hasAnySelection, selectedCurators, extractedKeywords, keywordModes, statusFilter, customQuery]);

  const applyPreset = (preset) => {
    setSelectedCurators(preset.curators);
    setSelectedAnchors(preset.anchors);
    setCustomQuery(preset.query);
    setKeywordModes({});
  };

  const resetAll = () => {
    setSelectedCurators([]);
    setSelectedAnchors([]);
    setCustomQuery('');
    setKeywordModes({});
    setStatusFilter('ALL');
  };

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
                선택한 사상가·실천가나 기준 도서에서 사고 키워드를 뽑아 국내 출간 도서와 Goodreads 맥락에 매칭합니다.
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
            </div>

            <div className="mt-5">
              <span className="mb-2 block text-xs font-semibold text-stone-700">
                기준 앵커 도서 ({selectedAnchors.length}권 선택)
              </span>
              <div className="space-y-2">
                {ANCHOR_BOOKS.map((book) => {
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
