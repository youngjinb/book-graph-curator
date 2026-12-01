import React, { useMemo, useState } from 'react';
import {
  Plus,
  Download,
  FileSpreadsheet,
  Search,
  Trash2,
  Edit3,
  Check,
  X,
  RotateCcw,
  ArrowLeft,
  BookOpen,
  Users,
  GitBranch,
  Sparkles,
  CheckCircle2,
  BookmarkCheck,
} from 'lucide-react';
import { ALL_KEYWORDS, PRESETS } from './data/booksData';
import {
  extractDistinctiveAnchorBooks,
  extractKeywordsFromSeeds,
  matchAndRouteBooks,
} from './utils/matchingEngine';

const EDITION_OPTIONS = [
  { value: true, label: '번역서 있음 (이용자 노출)' },
  { value: false, label: '미출간 원서 (출판사 검토)' },
];
const PRIORITY_OPTIONS = ['1순위', '2순위', '일반'];

const PRIORITY_STYLE = {
  '1순위': 'bg-rose-50 text-rose-700 border-rose-200 font-semibold',
  '2순위': 'bg-amber-50 text-amber-800 border-amber-200 font-medium',
  '일반': 'bg-stone-100 text-stone-600 border-stone-200',
};

export default function EditorialWorkbench({
  books,
  setBooks,
  curators,
  setCurators,
  onResetStorage,
  onExitEditorial,
}) {
  const [activeTab, setActiveTab] = useState('routing');

  const [simCurators, setSimCurators] = useState(['munger', 'taleb', 'sowell']);
  const [simAnchors, setSimAnchors] = useState([]);
  const [simQuery, setSimQuery] = useState('');
  const [simExcludeOwn, setSimExcludeOwn] = useState(true);

  const anchorCandidates = useMemo(
    () => extractDistinctiveAnchorBooks(books, 6, 0),
    [books]
  );

  const simKeywords = useMemo(
    () =>
      extractKeywordsFromSeeds({
        selectedCurators: simCurators,
        selectedAnchors: simAnchors,
        customQuery: simQuery,
        curators,
        books,
      }),
    [simCurators, simAnchors, simQuery, curators, books]
  );

  const { publicMatches: simPublic, editorialCandidates: simUntranslated } = useMemo(
    () =>
      matchAndRouteBooks({
        books,
        selectedCurators: simCurators,
        selectedAnchors: simAnchors,
        extractedKeywords: simKeywords,
        customQuery: simQuery,
        excludeOwnBooks: simExcludeOwn,
      }),
    [books, simCurators, simAnchors, simKeywords, simQuery, simExcludeOwn]
  );

  const toggleSimCurator = (id) => {
    setSimCurators((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSimAnchor = (id) => {
    setSimAnchors((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const updatePriority = (bookId, newPriority) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, priority: newPriority } : b))
    );
  };

  const [tableSearch, setTableSearch] = useState('');
  const [editionFilter, setEditionFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const [editingBookId, setEditingBookId] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [bookForm, setBookForm] = useState({
    title: '',
    originalTitle: '',
    author: '',
    translator: '',
    publisher: '',
    year: new Date().getFullYear(),
    hasKoreanEdition: false,
    status: '미출간',
    priority: '1순위',
    goodreadsRating: 4.2,
    keywords: ['시스템 역설'],
    curators: [],
    shelvesText: '',
    reason: '',
    excerpt: '',
  });

  const [showCuratorForm, setShowCuratorForm] = useState(false);
  const [curatorForm, setCuratorForm] = useState({
    id: '',
    name: '',
    role: '',
    keywords: ['역발상·지적 독립성'],
    summary: '',
  });

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (editionFilter === 'KOREAN' && !b.hasKoreanEdition) return false;
      if (editionFilter === 'UNTRANSLATED' && b.hasKoreanEdition) return false;
      if (priorityFilter !== 'ALL' && (b.priority || '일반') !== priorityFilter) return false;
      if (tableSearch.trim()) {
        const q = tableSearch.toLowerCase();
        const hay = `${b.id} ${b.title} ${b.originalTitle || ''} ${b.author} ${b.publisher} ${b.keywords.join(' ')} ${b.reason}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [books, editionFilter, priorityFilter, tableSearch]);

  const openNewBookForm = (defaultUntranslated = true) => {
    setEditingBookId(null);
    setBookForm({
      title: '',
      originalTitle: '',
      author: '',
      translator: '',
      publisher: defaultUntranslated ? '원서 (미출간)' : '',
      year: new Date().getFullYear(),
      hasKoreanEdition: !defaultUntranslated,
      status: defaultUntranslated ? '미출간' : '출간됨',
      priority: defaultUntranslated ? '1순위' : '일반',
      goodreadsRating: 4.2,
      keywords: ['시스템 역설'],
      curators: [],
      shelvesText: '',
      reason: '',
      excerpt: '',
    });
    setShowBookForm(true);
  };

  const openEditBookForm = (book) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.title,
      originalTitle: book.originalTitle || '',
      author: book.author,
      translator: book.translator || '',
      publisher: book.publisher || '',
      year: book.year || 2024,
      hasKoreanEdition: Boolean(book.hasKoreanEdition),
      status: book.status || (book.hasKoreanEdition ? '출간됨' : '미출간'),
      priority: book.priority || '일반',
      goodreadsRating: book.goodreadsRating || 4.0,
      keywords: [...(book.keywords || [])],
      curators: [...(book.curators || [])],
      shelvesText: (book.shelves || []).join(', '),
      reason: book.reason || '',
      excerpt: book.excerpt || '',
    });
    setShowBookForm(true);
  };

  const toggleFormArrayItem = (field, value) => {
    setBookForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((x) => x !== value)
          : [...prev[field], value],
      };
    });
  };

  const handleSaveBook = (e) => {
    e.preventDefault();
    if (!bookForm.title.trim() || !bookForm.author.trim()) return;

    const shelves = bookForm.shelvesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const resolvedStatus = bookForm.hasKoreanEdition
      ? bookForm.status === '절판/희귀'
        ? '절판/희귀'
        : '출간됨'
      : '미출간';

    if (editingBookId) {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === editingBookId
            ? {
                ...b,
                title: bookForm.title.trim(),
                originalTitle: bookForm.originalTitle.trim() || bookForm.title.trim(),
                author: bookForm.author.trim(),
                translator: bookForm.translator.trim(),
                publisher: bookForm.publisher.trim(),
                year: Number(bookForm.year) || 2024,
                hasKoreanEdition: Boolean(bookForm.hasKoreanEdition),
                status: resolvedStatus,
                priority: bookForm.priority,
                goodreadsRating: Number(bookForm.goodreadsRating) || 4.0,
                keywords: bookForm.keywords.length > 0 ? bookForm.keywords : ['역발상·지적 독립성'],
                curators: bookForm.curators,
                shelves: shelves.length > 0 ? shelves : ['nonfiction'],
                reason: bookForm.reason.trim(),
                excerpt: bookForm.excerpt.trim(),
              }
            : b
        )
      );
    } else {
      const prefix = bookForm.hasKoreanEdition ? 'kr' : 'en';
      const nextNum =
        books.reduce((max, b) => {
          const m = String(b.id).match(new RegExp(`^${prefix}-(\\d+)$`));
          return m ? Math.max(max, Number(m[1])) : max;
        }, 0) + 1;

      const newBook = {
        id: `${prefix}-${nextNum}`,
        title: bookForm.title.trim(),
        originalTitle: bookForm.originalTitle.trim() || bookForm.title.trim(),
        author: bookForm.author.trim(),
        translator: bookForm.translator.trim(),
        publisher: bookForm.publisher.trim() || (bookForm.hasKoreanEdition ? '미상' : '원서'),
        year: Number(bookForm.year) || 2024,
        hasKoreanEdition: Boolean(bookForm.hasKoreanEdition),
        status: resolvedStatus,
        priority: bookForm.priority,
        goodreadsRating: Number(bookForm.goodreadsRating) || 4.0,
        shelves: shelves.length > 0 ? shelves : ['nonfiction'],
        keywords: bookForm.keywords.length > 0 ? bookForm.keywords : ['역발상·지적 독립성'],
        curators: bookForm.curators,
        reason: bookForm.reason.trim() || '핵심 사유 키워드와 연결된 큐레이션 도서입니다.',
        excerpt: bookForm.excerpt.trim() || '',
      };
      setBooks((prev) => [newBook, ...prev]);
    }
    setShowBookForm(false);
    setEditingBookId(null);
  };

  const handleDeleteBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleSaveCurator = (e) => {
    e.preventDefault();
    if (!curatorForm.name.trim()) return;
    const rawId =
      curatorForm.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') ||
      `curator-${Date.now().toString().slice(-4)}`;

    if (curators.some((c) => c.id === rawId)) {
      alert('이미 존재하는 추천자 ID입니다.');
      return;
    }

    setCurators((prev) => [
      ...prev,
      {
        id: rawId,
        name: curatorForm.name.trim(),
        role: curatorForm.role.trim() || '사상가 · 실천가',
        keywords: curatorForm.keywords.length > 0 ? curatorForm.keywords : ['역발상·지적 독립성'],
        summary: curatorForm.summary.trim() || '',
      },
    ]);
    setCuratorForm({
      id: '',
      name: '',
      role: '',
      keywords: ['역발상·지적 독립성'],
      summary: '',
    });
    setShowCuratorForm(false);
  };

  const downloadBooksDataJs = () => {
    const fileContent =
      `export const ALL_KEYWORDS = ${JSON.stringify(ALL_KEYWORDS, null, 2)};

` +
      `export const CURATOR_POOL = ${JSON.stringify(curators, null, 2)};

` +
      `export const MASTER_BOOKS_DB = ${JSON.stringify(books, null, 2)};

` +
      `export const PRESETS = ${JSON.stringify(PRESETS, null, 2)};
`;

    const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'booksData.js';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadCsv = () => {
    const headers = [
      'ID',
      '번역서유무',
      '상태',
      '출판검토우선순위',
      '제목',
      '원서제목',
      '저자',
      '출판사',
      '연도',
      'Goodreads평점',
      '사고키워드',
      '연결추천자',
      '추천이유',
    ];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = books.map((b) => [
      b.id,
      b.hasKoreanEdition ? '번역서 있음' : '미출간 원서',
      b.status,
      b.priority || '일반',
      b.title,
      b.originalTitle || '',
      b.author,
      b.publisher || '',
      b.year || '',
      b.goodreadsRating || '',
      (b.keywords || []).join(' | '),
      (b.curators || [])
        .map((cid) => curators.find((c) => c.id === cid)?.name || cid)
        .join(' | '),
      b.reason || '',
    ]);

    const csvString =
      '\uFEFF' +
      [headers.map(escapeCsv).join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `book-graph-master-db-${books.length}books.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const counts = useMemo(() => {
    return {
      total: books.length,
      korean: books.filter((b) => b.hasKoreanEdition).length,
      untranslated: books.filter((b) => !b.hasKoreanEdition).length,
    };
  }, [books]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="border-b border-stone-300 bg-stone-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              EDITORIAL WORKBENCH · 내부 편집자 모드 (?mode=editorial)
            </div>
            <h1 className="font-editorial mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              추천자 시드 추출 &amp; 출판 차기작 검토 워크벤치
            </h1>
            <p className="mt-0.5 text-xs text-stone-300">
              전체 풀 <strong>{counts.total}권</strong> (한국어 번역서 <strong>{counts.korean}권</strong> · 미출간 원서 <strong>{counts.untranslated}권</strong>)을 추천자·앵커 조합으로 일괄 추출해 분기합니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={downloadCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-600 bg-stone-800 px-3 py-2 text-xs font-medium text-stone-100 hover:bg-stone-700"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
              엑셀(.csv) 내보내기
            </button>
            <button
              onClick={downloadBooksDataJs}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300"
            >
              <Download className="h-3.5 w-3.5" />
              booksData.js 내려받기
            </button>
            <button
              onClick={onExitEditorial}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-600 bg-transparent px-3 py-2 text-xs font-medium text-stone-200 hover:bg-stone-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              일반 큐레이터 화면
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('routing')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'routing'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              시드 추출 → 번역서 · 차기작 분기 보기
            </button>
            <button
              onClick={() => setActiveTab('books')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'books'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              전체 도서 마스터 표 ({books.length}권)
            </button>
            <button
              onClick={() => setActiveTab('curators')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'curators'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              추천자 풀 ({curators.length}명)
            </button>
          </div>

          <button
            onClick={onResetStorage}
            className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-2.5 py-1 text-[11px] text-stone-500 hover:bg-stone-100 hover:text-stone-800"
          >
            <RotateCcw className="h-3 w-3" />
            원본 DB로 초기화
          </button>
        </div>

        {activeTab === 'routing' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-stone-900">
                    1단계 · 추천자 &amp; 변별력 앵커 도서 조합 선택
                  </h2>
                  <p className="text-xs text-stone-500">
                    선택한 조합으로 전체 DB에서 결이 맞는 책을 뽑은 뒤, 아래 좌측(번역서 있음 → 이용자 노출)과 우측(미출간 원서 → 출판사 차기작 검토)으로 자동 분기합니다.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => {
                        setSimCurators(p.curators);
                        setSimAnchors(p.anchorIds || []);
                        setSimQuery(p.query);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:border-stone-400"
                    >
                      <Sparkles className="h-3 w-3 text-amber-600" />
                      {p.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSimExcludeOwn((prev) => !prev)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                      simExcludeOwn
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-100 text-stone-600'
                    }`}
                  >
                    본인 저서 제외 {simExcludeOwn ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {curators.map((c) => {
                  const active = simCurators.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => toggleSimCurator(c.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      {c.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-3">
                <span className="text-[11px] font-semibold text-stone-500">변별력 앵커 도서:</span>
                {anchorCandidates.map((a) => {
                  const active = simAnchors.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      onClick={() => toggleSimAnchor(a.id)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? 'border-indigo-700 bg-indigo-700 text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {a.title} ({a.author})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="space-y-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-sm lg:col-span-6">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">
                        번역서 있음 · 일반 이용자 노출 ({simPublic.length}권)
                      </h3>
                      <p className="text-[11px] text-stone-500">
                        현재 조건에서 서비스 방문자에게 추천 결과로 보여지는 도서입니다.
                      </p>
                    </div>
                  </div>
                </div>

                {simPublic.length === 0 ? (
                  <p className="py-8 text-center text-xs text-stone-400">
                    위에서 추천자나 앵커 도서를 선택하면 매칭된 한국어 번역서가 표시됩니다.
                  </p>
                ) : (
                  <div className="max-h-[560px] space-y-2 overflow-y-auto pr-1">
                    {simPublic.map((book) => (
                      <div
                        key={book.id}
                        className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-editorial font-bold text-stone-900">{book.title}</span>
                            <span className="ml-1.5 text-[11px] text-stone-500">
                              · {book.author} ({book.publisher}, {book.year})
                            </span>
                          </div>
                          <span className="shrink-0 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                            {book.matchPercent}%
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-stone-600">{book.reason}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {book.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded bg-white px-1.5 py-0.5 text-[10px] text-stone-600 border border-stone-200"
                            >
                              #{kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 rounded-xl border-2 border-indigo-200 bg-indigo-50/30 p-4 shadow-sm lg:col-span-6">
                <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
                  <div className="flex items-center gap-2">
                    <BookmarkCheck className="h-4 w-4 text-indigo-700" />
                    <div>
                      <h3 className="text-sm font-bold text-indigo-950">
                        번역서 미출간 · 출판사 차기작 검토 후보 ({simUntranslated.length}권)
                      </h3>
                      <p className="text-[11px] text-indigo-800/80">
                        같은 추천자·키워드 조합에 걸렸지만 국내 미출간이라 일반 화면에서는 숨겨진 원서입니다.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('books');
                      openNewBookForm(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-700 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-800"
                  >
                    <Plus className="h-3 w-3" />
                    원서 추가
                  </button>
                </div>

                {simUntranslated.length === 0 ? (
                  <p className="py-8 text-center text-xs text-indigo-900/50">
                    선택한 조합과 일치하는 미출간 원서 후보가 없거나, 아직 시드를 선택하지 않았습니다.
                  </p>
                ) : (
                  <div className="max-h-[560px] space-y-2.5 overflow-y-auto pr-1">
                    {simUntranslated.map((book) => (
                      <div
                        key={book.id}
                        className="rounded-lg border border-indigo-200 bg-white p-3.5 text-xs shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-editorial text-sm font-bold text-stone-900">
                                {book.title}
                              </span>
                              <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800">
                                국내 미출간
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-stone-500">
                              {book.author} · {book.publisher} ({book.year}) · Goodreads ★ {book.goodreadsRating}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-stone-800">
                              일치도 {book.matchPercent}%
                            </span>
                            <select
                              value={book.priority || '일반'}
                              onChange={(e) => updatePriority(book.id, e.target.value)}
                              className={`rounded border px-1.5 py-0.5 text-[11px] ${
                                PRIORITY_STYLE[book.priority || '일반']
                              }`}
                              title="출판 검토 우선순위 즉시 변경"
                            >
                              {PRIORITY_OPTIONS.map((pr) => (
                                <option key={pr} value={pr}>{pr}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-stone-700">{book.reason}</p>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
                          <div className="flex flex-wrap gap-1">
                            {book.keywords.map((kw) => (
                              <span
                                key={kw}
                                className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-700"
                              >
                                #{kw}
                              </span>
                            ))}
                          </div>
                          <span className="text-[11px] text-stone-400">
                            추천자:{' '}
                            {book.curators
                              .map((cid) => curators.find((c) => c.id === cid)?.name || cid)
                              .join(', ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'books' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
                  <input
                    type="text"
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    placeholder="제목, 원서명, 저자, 키워드 검색..."
                    className="w-64 rounded-lg border border-stone-300 bg-stone-50 py-1.5 pl-8 pr-3 text-xs focus:border-stone-800 focus:bg-white focus:outline-none"
                  />
                </div>

                <select
                  value={editionFilter}
                  onChange={(e) => setEditionFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700"
                >
                  <option value="ALL">전체 DB ({counts.total}권)</option>
                  <option value="KOREAN">번역서 있음 · 이용자 노출 ({counts.korean}권)</option>
                  <option value="UNTRANSLATED">미출간 원서 · 출판 검토 ({counts.untranslated}권)</option>
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700"
                >
                  <option value="ALL">검토 우선순위: 전체</option>
                  {PRIORITY_OPTIONS.map((pr) => (
                    <option key={pr} value={pr}>{pr}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openNewBookForm(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  미출간 원서 추가
                </button>
                <button
                  onClick={() => openNewBookForm(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  한국 번역서 추가
                </button>
              </div>
            </div>

            {showBookForm && (
              <form
                onSubmit={handleSaveBook}
                className="rounded-xl border-2 border-stone-800 bg-white p-5 shadow-md"
              >
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <h3 className="text-sm font-bold text-stone-900">
                    {editingBookId ? `도서 수정 (${editingBookId})` : '새 도서 등록'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowBookForm(false)}
                    className="rounded-lg p-1 text-stone-400 hover:bg-stone-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">표시 제목 *</label>
                    <input
                      required
                      type="text"
                      value={bookForm.title}
                      onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                      placeholder="예: Filters Against Folly"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">저자 *</label>
                    <input
                      required
                      type="text"
                      value={bookForm.author}
                      onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                      placeholder="예: 개릿 하딘"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">출판사 · 연도</label>
                    <div className="mt-1 flex gap-1.5">
                      <input
                        type="text"
                        value={bookForm.publisher}
                        onChange={(e) => setBookForm({ ...bookForm, publisher: e.target.value })}
                        placeholder="출판사"
                        className="w-2/3 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="number"
                        value={bookForm.year}
                        onChange={(e) => setBookForm({ ...bookForm, year: e.target.value })}
                        className="w-1/3 rounded-lg border border-stone-300 px-2 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">번역서 유무 · 우선순위 · 평점</label>
                    <div className="mt-1 flex gap-1.5">
                      <select
                        value={String(bookForm.hasKoreanEdition)}
                        onChange={(e) =>
                          setBookForm({
                            ...bookForm,
                            hasKoreanEdition: e.target.value === 'true',
                          })
                        }
                        className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs"
                      >
                        {EDITION_OPTIONS.map((opt) => (
                          <option key={String(opt.value)} value={String(opt.value)}>
                            {opt.value ? '번역서 있음' : '미출간 원서'}
                          </option>
                        ))}
                      </select>
                      <select
                        value={bookForm.priority}
                        onChange={(e) => setBookForm({ ...bookForm, priority: e.target.value })}
                        className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs"
                      >
                        {PRIORITY_OPTIONS.map((pr) => (
                          <option key={pr} value={pr}>{pr}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        step="0.01"
                        min="1"
                        max="5"
                        value={bookForm.goodreadsRating}
                        onChange={(e) => setBookForm({ ...bookForm, goodreadsRating: e.target.value })}
                        className="w-16 rounded-lg border border-stone-300 px-2 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[11px] font-semibold text-stone-600">사고 키워드</label>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {ALL_KEYWORDS.map((kw) => {
                      const active = bookForm.keywords.includes(kw);
                      return (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => toggleFormArrayItem('keywords', kw)}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                            active
                              ? 'border-stone-900 bg-stone-900 text-white'
                              : 'border-stone-200 bg-stone-50 text-stone-700'
                          }`}
                        >
                          {kw}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[11px] font-semibold text-stone-600">연결 추천자</label>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {curators.map((c) => {
                      const active = bookForm.curators.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleFormArrayItem('curators', c.id)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                            active
                              ? 'border-indigo-700 bg-indigo-700 text-white'
                              : 'border-stone-200 bg-stone-50 text-stone-700'
                          }`}
                        >
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">추천·검토 코멘트</label>
                    <input
                      type="text"
                      value={bookForm.reason}
                      onChange={(e) => setBookForm({ ...bookForm, reason: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">발췌 문장 &amp; Goodreads 태그</label>
                    <div className="mt-1 flex gap-1.5">
                      <input
                        type="text"
                        value={bookForm.excerpt}
                        onChange={(e) => setBookForm({ ...bookForm, excerpt: e.target.value })}
                        placeholder="발췌 문장"
                        className="w-2/3 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={bookForm.shelvesText}
                        onChange={(e) => setBookForm({ ...bookForm, shelvesText: e.target.value })}
                        placeholder="risk, systems"
                        className="w-1/3 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBookForm(false)}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {editingBookId ? '수정 저장' : 'DB 표에 추가'}
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-xl border border-stone-300 bg-white shadow-sm">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-300 bg-stone-100 text-[11px] font-bold text-stone-700">
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">ID</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">분기 구분</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">우선순위</th>
                    <th className="min-w-[190px] border-r border-stone-200 px-3 py-2.5">제목</th>
                    <th className="min-w-[140px] border-r border-stone-200 px-3 py-2.5">저자</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">출판사 (연도)</th>
                    <th className="min-w-[200px] border-r border-stone-200 px-3 py-2.5">사고 키워드</th>
                    <th className="min-w-[160px] border-r border-stone-200 px-3 py-2.5">연결 추천자</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5 text-right">평점</th>
                    <th className="whitespace-nowrap px-3 py-2.5 text-center">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredBooks.map((book) => (
                    <tr
                      key={book.id}
                      className={
                        book.hasKoreanEdition
                          ? 'hover:bg-stone-50'
                          : 'bg-indigo-50/35 hover:bg-indigo-50/70'
                      }
                    >
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2 font-mono text-[11px] text-stone-500">
                        {book.id}
                      </td>
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2">
                        {book.hasKoreanEdition ? (
                          <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                            번역서 있음 ({book.status})
                          </span>
                        ) : (
                          <span className="inline-block rounded-full border border-indigo-200 bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800">
                            미출간 원서 (차기작 검토)
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[10px] ${
                            PRIORITY_STYLE[book.priority || '일반']
                          }`}
                        >
                          {book.priority || '일반'}
                        </span>
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2 font-semibold text-stone-900">
                        {book.title}
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2 text-stone-700">
                        {book.author}
                      </td>
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2 text-stone-500">
                        {book.publisher} ({book.year})
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2">
                        <div className="flex flex-wrap gap-1">
                          {(book.keywords || []).map((kw) => (
                            <span
                              key={kw}
                              className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-700"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2 text-[11px] text-stone-600">
                        {(book.curators || [])
                          .map((cid) => curators.find((c) => c.id === cid)?.name || cid)
                          .join(', ')}
                      </td>
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2 text-right font-mono text-[11px] text-stone-700">
                        {Number(book.goodreadsRating || 0).toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => openEditBookForm(book)}
                            className="rounded p-1 text-stone-500 hover:bg-stone-200 hover:text-stone-900"
                            title="수정"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBook(book.id)}
                            className="rounded p-1 text-stone-400 hover:bg-rose-100 hover:text-rose-700"
                            title="삭제"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'curators' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-stone-600">
                현재 <strong>{curators.length}명</strong>의 사상가·실천가가 등록되어 있습니다.
              </p>
              <button
                onClick={() => setShowCuratorForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800"
              >
                <Plus className="h-3.5 w-3.5" />
                새 추천자 추가
              </button>
            </div>

            {showCuratorForm && (
              <form
                onSubmit={handleSaveCurator}
                className="rounded-xl border-2 border-stone-800 bg-white p-5 shadow-md"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">이름 *</label>
                    <input
                      required
                      type="text"
                      value={curatorForm.name}
                      onChange={(e) => setCuratorForm({ ...curatorForm, name: e.target.value })}
                      placeholder="예: 닉 슬립"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">영문 ID (선택)</label>
                    <input
                      type="text"
                      value={curatorForm.id}
                      onChange={(e) => setCuratorForm({ ...curatorForm, id: e.target.value })}
                      placeholder="예: sleep"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">역할·관점 키워드</label>
                    <input
                      type="text"
                      value={curatorForm.role}
                      onChange={(e) => setCuratorForm({ ...curatorForm, role: e.target.value })}
                      placeholder="예: 투자자 · 규모의 경제 공유"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[11px] font-semibold text-stone-600">핵심 사고 키워드</label>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {ALL_KEYWORDS.map((kw) => {
                      const active = curatorForm.keywords.includes(kw);
                      return (
                        <button
                          key={kw}
                          type="button"
                          onClick={() =>
                            setCuratorForm((prev) => ({
                              ...prev,
                              keywords: active
                                ? prev.keywords.filter((x) => x !== kw)
                                : [...prev.keywords, kw],
                            }))
                          }
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                            active
                              ? 'border-stone-900 bg-stone-900 text-white'
                              : 'border-stone-200 bg-stone-50 text-stone-700'
                          }`}
                        >
                          {kw}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block text-[11px] font-semibold text-stone-600">사유 요약</label>
                  <input
                    type="text"
                    value={curatorForm.summary}
                    onChange={(e) => setCuratorForm({ ...curatorForm, summary: e.target.value })}
                    placeholder="핵심 사유 방식 한 줄 정리"
                    className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                  />
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCuratorForm(false)}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    추천자 추가
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-xl border border-stone-300 bg-white shadow-sm">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-300 bg-stone-100 text-[11px] font-bold text-stone-700">
                    <th className="border-r border-stone-200 px-3 py-2.5">ID</th>
                    <th className="border-r border-stone-200 px-3 py-2.5">이름</th>
                    <th className="border-r border-stone-200 px-3 py-2.5">역할 · 관점</th>
                    <th className="border-r border-stone-200 px-3 py-2.5">핵심 사고 키워드</th>
                    <th className="px-3 py-2.5">요약</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {curators.map((c) => (
                    <tr key={c.id} className="hover:bg-amber-50/40">
                      <td className="border-r border-stone-200 px-3 py-2 font-mono text-[11px] text-stone-500">
                        {c.id}
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2 font-semibold text-stone-900">
                        {c.name}
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2 text-stone-600">
                        {c.role}
                      </td>
                      <td className="border-r border-stone-200 px-3 py-2">
                        <div className="flex flex-wrap gap-1">
                          {c.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-700"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-2 text-stone-600">{c.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
