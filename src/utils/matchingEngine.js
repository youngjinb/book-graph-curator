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

export function isBookWrittenBySelectedCurator(book, selectedCurators) {
  if (selectedCurators.length === 0) return false;
  const normalized = book.author.split('·')[0].split('(')[0].trim();
  const matchedCuratorId =
    AUTHOR_NAME_TO_CURATOR_ID[normalized] || AUTHOR_NAME_TO_CURATOR_ID[book.author.trim()];
  return Boolean(matchedCuratorId && selectedCurators.includes(matchedCuratorId));
}

export function extractKeywordsFromSeeds({ selectedCurators, selectedAnchors, customQuery, curators, books }) {
  const counts = {};
  selectedCurators.forEach((cid) => {
    const c = curators.find((x) => x.id === cid);
    c?.keywords.forEach((kw) => {
      counts[kw] = (counts[kw] || 0) + 1;
    });
  });
  selectedAnchors.forEach((aid) => {
    const a = books.find((x) => x.id === aid);
    a?.keywords.forEach((kw) => {
      counts[kw] = (counts[kw] || 0) + 1;
    });
  });

  if (customQuery && customQuery.trim()) {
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
}

export function extractDistinctiveAnchorBooks(books, count = 5, offset = 0) {
  const total = books.length;
  if (total === 0) return [];

  const scored = books
    .filter((b) => b.hasKoreanEdition && b.status === '출간됨' && b.keywords.length >= 2)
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

  const pool = scored.slice(0, Math.max(count * 4, 20));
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

export function matchAndRouteBooks({
  books,
  selectedCurators,
  selectedAnchors,
  extractedKeywords,
  keywordModes = {},
  customQuery = '',
  excludeOwnBooks = true,
}) {
  const hasAnySelection =
    selectedCurators.length > 0 ||
    selectedAnchors.length > 0 ||
    customQuery.trim().length > 0;

  if (!hasAnySelection) {
    return { publicMatches: [], editorialCandidates: [] };
  }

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

  const allScored = books
    .filter((book) => {
      if (selectedAnchors.includes(book.id)) return false;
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
        const haystack = `${book.title} ${book.originalTitle || ''} ${book.author} ${book.reason} ${book.keywords.join(' ')} ${(book.shelves || []).join(' ')}`.toLowerCase();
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
        relevancePoints > 0 ? relevancePoints + ((book.goodreadsRating || 4.0) - 3.8) * 0.2 : 0;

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

  return {
    publicMatches: allScored.filter((b) => b.hasKoreanEdition),
    editorialCandidates: allScored.filter((b) => !b.hasKoreanEdition),
  };
}
