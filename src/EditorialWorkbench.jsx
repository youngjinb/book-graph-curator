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
} from 'lucide-react';
import { ALL_KEYWORDS } from './data/booksData';

const STATUS_OPTIONS = ['출간됨', '절판/희귀', '미출간 검토'];
const PRIORITY_OPTIONS = ['1순위', '2순위', '일반'];

const STATUS_STYLE = {
  '출간됨': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '절판/희귀': 'bg-amber-50 text-amber-800 border-amber-200',
  '미출간 검토': 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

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
  const [activeTab, setActiveTab] = useState('books'); // 'books' | 'curators'
  const [tableSearch, setTableSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  // Book form state (Add or Edit)
  const [editingBookId, setEditingBookId] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    translator: '',
    publisher: '',
    year: new Date().getFullYear(),
    status: '출간됨',
    priority: '일반',
    goodreadsRating: 4.1,
    keywords: ['불확실성·확률'],
    curators: [],
    shelvesText: '',
    reason: '',
    excerpt: '',
  });

  // Curator form state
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
      if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
      if (priorityFilter !== 'ALL' && (b.priority || '일반') !== priorityFilter) return false;
      if (tableSearch.trim()) {
        const q = tableSearch.toLowerCase();
        const hay = `${b.id} ${b.title} ${b.author} ${b.publisher} ${b.keywords.join(' ')} ${b.reason}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [books, statusFilter, priorityFilter, tableSearch]);

  const openNewBookForm = () => {
    setEditingBookId(null);
    setBookForm({
      title: '',
      author: '',
      translator: '',
      publisher: '',
      year: new Date().getFullYear(),
      status: '출간됨',
      priority: '일반',
      goodreadsRating: 4.1,
      keywords: ['불확실성·확률'],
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
      author: book.author,
      translator: book.translator || '',
      publisher: book.publisher || '',
      year: book.year || 2024,
      status: book.status || '출간됨',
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

    if (editingBookId) {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === editingBookId
            ? {
                ...b,
                title: bookForm.title.trim(),
                author: bookForm.author.trim(),
                translator: bookForm.translator.trim(),
                publisher: bookForm.publisher.trim(),
                year: Number(bookForm.year) || 2024,
                status: bookForm.status,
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
      const nextNum =
        books.reduce((max, b) => {
          const m = String(b.id).match(/^kr-(\d+)$/);
          return m ? Math.max(max, Number(m[1])) : max;
        }, 0) + 1;

      const newBook = {
        id: `kr-${nextNum}`,
        title: bookForm.title.trim(),
        author: bookForm.author.trim(),
        translator: bookForm.translator.trim(),
        publisher: bookForm.publisher.trim() || '미상',
        year: Number(bookForm.year) || 2024,
        status: bookForm.status,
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
    const publicPresets = [
      {
        label: '레버리지 · 인센티브 · 지적 독립성',
        curators: ['naval', 'munger', 'sowell'],
        anchorIds: ['kr-10', 'kr-4'],
        query: '인센티브와 독립성',
      },
      {
        label: '물리 시스템 · 현장 엔지니어링',
        curators: ['musk', 'collison', 'bezos'],
        anchorIds: ['kr-15', 'kr-18'],
        query: '시스템과 현장 설계',
      },
      {
        label: '비대칭 리스크 · 확률 · 문명 거시사',
        curators: ['taleb', 'morris', 'silver'],
        anchorIds: ['kr-7', 'kr-1'],
        query: '확률과 시스템 역설',
      },
    ];

    const fileContent =
      `export const ALL_KEYWORDS = ${JSON.stringify(ALL_KEYWORDS, null, 2)};

` +
      `export const CURATOR_POOL = ${JSON.stringify(curators, null, 2)};

` +
      `export const KOREAN_BOOKS_DB = ${JSON.stringify(books, null, 2)};

` +
      `export const PRESETS = ${JSON.stringify(publicPresets, null, 2)};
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
      '제목',
      '저자',
      '역자',
      '출판사',
      '발행연도',
      '상태',
      '내부우선순위',
      'Goodreads평점',
      '사고키워드',
      '연결추천자',
      '추천이유',
    ];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = books.map((b) => [
      b.id,
      b.title,
      b.author,
      b.translator || '',
      b.publisher || '',
      b.year || '',
      b.status,
      b.priority || '일반',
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
    a.download = `book-graph-db-${books.length}books.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const countsByStatus = useMemo(() => {
    return {
      total: books.length,
      published: books.filter((b) => b.status === '출간됨').length,
      rare: books.filter((b) => b.status === '절판/희귀').length,
      candidate: books.filter((b) => b.status === '미출간 검토').length,
    };
  }, [books]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      {/* Top Editorial Bar */}
      <header className="border-b border-stone-300 bg-stone-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              EDITORIAL WORKBENCH · 내부 편집자 모드 (?mode=editorial)
            </div>
            <h1 className="font-editorial mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              도서 · 추천자 DB 워크벤치 (총 {countsByStatus.total}권 · 추천자 {curators.length}명)
            </h1>
            <p className="mt-0.5 text-xs text-stone-300">
              입력·수정한 내용은 브라우저에 자동 임시 저장되며, 우측 버튼으로 <code className="text-amber-300">booksData.js</code> 또는 엑셀용 <code className="text-amber-300">.csv</code>로 내려받을 수 있습니다.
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
        {/* Sub-tabs & Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('books')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'books'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              도서 테이블 ({books.length}권)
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
              추천자 테이블 ({curators.length}명)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600">
            <span>출간됨: <strong>{countsByStatus.published}</strong></span>
            <span>절판/희귀: <strong>{countsByStatus.rare}</strong></span>
            <span className="text-indigo-700">미출간 검토: <strong>{countsByStatus.candidate}</strong></span>
            <button
              onClick={onResetStorage}
              className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-2.5 py-1 text-[11px] text-stone-500 hover:bg-stone-100 hover:text-stone-800"
              title="브라우저 임시 편집 내역을 지우고 원본 파일 데이터로 되돌립니다"
            >
              <RotateCcw className="h-3 w-3" />
              원본 DB로 초기화
            </button>
          </div>
        </div>

        {activeTab === 'books' ? (
          <>
            {/* Filter & Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
                  <input
                    type="text"
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    placeholder="제목, 저자, 출판사, 키워드 검색..."
                    className="w-64 rounded-lg border border-stone-300 bg-stone-50 py-1.5 pl-8 pr-3 text-xs focus:border-stone-800 focus:bg-white focus:outline-none"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700"
                >
                  <option value="ALL">상태: 전체</option>
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700"
                >
                  <option value="ALL">우선순위: 전체</option>
                  {PRIORITY_OPTIONS.map((pr) => (
                    <option key={pr} value={pr}>{pr}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={openNewBookForm}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800"
              >
                <Plus className="h-3.5 w-3.5" />
                새 도서 추가
              </button>
            </div>

            {/* Add / Edit Book Form */}
            {showBookForm && (
              <form
                onSubmit={handleSaveBook}
                className="rounded-xl border-2 border-stone-800 bg-white p-5 shadow-md"
              >
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <h3 className="text-sm font-bold text-stone-900">
                    {editingBookId ? `도서 수정 (${editingBookId})` : '새 도서 등록 (표 & 추천 엔진에 즉시 누적)'}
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
                    <label className="block text-[11px] font-semibold text-stone-600">도서 제목 *</label>
                    <input
                      required
                      type="text"
                      value={bookForm.title}
                      onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                      placeholder="예: 어리석음을 거르는 필터"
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
                    <label className="block text-[11px] font-semibold text-stone-600">상태 · 내부 우선순위 · 평점</label>
                    <div className="mt-1 flex gap-1.5">
                      <select
                        value={bookForm.status}
                        onChange={(e) => setBookForm({ ...bookForm, status: e.target.value })}
                        className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>{st}</option>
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
                  <label className="block text-[11px] font-semibold text-stone-600">사고 키워드 선택</label>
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
                  <label className="block text-[11px] font-semibold text-stone-600">연결 추천자 선택</label>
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
                    <label className="block text-[11px] font-semibold text-stone-600">추천 이유 (큐레이션 코멘트)</label>
                    <input
                      type="text"
                      value={bookForm.reason}
                      onChange={(e) => setBookForm({ ...bookForm, reason: e.target.value })}
                      placeholder="이 책이 어떤 사유 맥락에서 중요한지 한 문장 요약"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600">핵심 문장 발췌 & Goodreads 태그(쉼표 구분)</label>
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

            {/* Excel-style Spreadsheet Table */}
            <div className="overflow-x-auto rounded-xl border border-stone-300 bg-white shadow-sm">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-300 bg-stone-100 text-[11px] font-bold text-stone-700">
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">ID</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">상태</th>
                    <th className="whitespace-nowrap border-r border-stone-200 px-3 py-2.5">우선순위</th>
                    <th className="min-w-[180px] border-r border-stone-200 px-3 py-2.5">제목</th>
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
                    <tr key={book.id} className="hover:bg-amber-50/40">
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2 font-mono text-[11px] text-stone-500">
                        {book.id}
                      </td>
                      <td className="whitespace-nowrap border-r border-stone-200 px-3 py-2">
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                            STATUS_STYLE[book.status] || 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {book.status}
                        </span>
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
        ) : (
          /* Curators Table Tab */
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
