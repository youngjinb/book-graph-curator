export const ALL_KEYWORDS = [
  '불확실성·확률',
  '인센티브',
  '시스템 역설',
  '현장 지식',
  '적응적 설계·장인정신',
  '에너지·문명 거시사',
  '역발상·지적 독립성',
];

export const CURATOR_POOL = [
  {
    "id": "munger",
    "name": "찰리 멍거",
    "role": "투자자 · 격자틀 사고",
    "keywords": [
      "시스템 역설",
      "인센티브",
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "summary": "복수 학문의 핵심 멘탈모델을 교차해 인센티브와 인지편향을 꿰뚫어 보는 관점."
  },
  {
    "id": "taleb",
    "name": "나심 탈레브",
    "role": "확률론자 · 리스크 철학가",
    "keywords": [
      "불확실성·확률",
      "시스템 역설",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "summary": "극단적 변동성(꼬리 위험), 모델 과신 경계, 현장 지식과 비대칭 리스크를 중시."
  },
  {
    "id": "fried",
    "name": "제이슨 프라이드",
    "role": "소프트웨어 창업자 · 제품 설계자",
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "summary": "불필요한 복잡성을 덜어내고 작은 팀·명확한 기준·침착한 실행을 추구."
  },
  {
    "id": "bezos",
    "name": "제프 베조스",
    "role": "창업자 · 장기 시스템 설계자",
    "keywords": [
      "시스템 역설",
      "적응적 설계·장인정신",
      "불확실성·확률"
    ],
    "summary": "변하지 않는 본질에 집중하고, 되돌릴 수 있는 결정과 장기 복리 구조를 설계."
  },
  {
    "id": "sowell",
    "name": "토머스 소웰",
    "role": "경제학자 · 사회사상가",
    "keywords": [
      "현장 지식",
      "인센티브",
      "역발상·지적 독립성"
    ],
    "summary": "추상적 비전보다 현장의 분산된 지식, 트레이드오프, 제도의 의도치 않은 결과를 추적."
  },
  {
    "id": "silver",
    "name": "네이트 실버",
    "role": "통계학자 · 예측 분석가",
    "keywords": [
      "불확실성·확률",
      "시스템 역설",
      "역발상·지적 독립성"
    ],
    "summary": "확률적 사고와 베이즈식 업데이트로 신호와 소음을 구분하고 예측의 한계를 인정."
  },
  {
    "id": "rosenzweig",
    "name": "필 로젠츠바이크",
    "role": "경영학자 · 의사결정 연구자",
    "keywords": [
      "불확실성·확률",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "summary": "사후 결과에 꿰맞춘 성과 신화(헤일로 효과)를 경계하고 통제 가능한 판단 과정을 분리."
  },
  {
    "id": "morris",
    "name": "이언 모리스",
    "role": "역사학자 · 고고학자",
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "summary": "에너지 포획과 지리·사회 발전 지표를 통해 문명과 가치관의 장기 궤적을 조망."
  },
  {
    "id": "naval",
    "name": "나발 라비칸트",
    "role": "투자자 · 창업가 · 사상가",
    "keywords": [
      "역발상·지적 독립성",
      "인센티브",
      "적응적 설계·장인정신"
    ],
    "summary": "레버리지와 고유한 지식, 장기 복리 관점에서 부와 판단의 독립성을 추구."
  },
  {
    "id": "musk",
    "name": "일론 머스크",
    "role": "창업자 · 물리 기반 시스템 엔지니어",
    "keywords": [
      "시스템 역설",
      "현장 지식",
      "에너지·문명 거시사",
      "적응적 설계·장인정신"
    ],
    "summary": "제1원칙 사고와 물리적 비용·에너지 한계 돌파, 현장 엔지니어링의 직접 개입을 중시."
  },
  {
    "id": "collison",
    "name": "존 콜리슨",
    "role": "핀테크 창업자 · 시스템 설계자",
    "keywords": [
      "시스템 역설",
      "인센티브",
      "현장 지식",
      "적응적 설계·장인정신"
    ],
    "summary": "복잡한 금융·소프트웨어 인프라를 단순한 인터페이스로 추상화하고 장기 실행력을 강조."
  }
];

export const KOREAN_BOOKS_DB = [
  {
    "id": "kr-1",
    "title": "가치관의 탄생",
    "author": "이언 모리스",
    "translator": "김명남",
    "publisher": "반니",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.24,
    "shelves": [
      "history",
      "anthropology",
      "macro-trends"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "munger",
      "musk"
    ],
    "reason": "에너지 포획 방식이 인간의 도덕·평등·제도를 어떻게 바꾸었는지 거시적으로 추적합니다.",
    "excerpt": "인간의 가치관은 하늘에서 떨어진 추상이 아니라 생존과 에너지 환경에 적응하며 형성된다."
  },
  {
    "id": "kr-2",
    "title": "신호와 소음",
    "author": "네이트 실버",
    "translator": "이건",
    "publisher": "더퀘스트",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "probability",
      "statistics",
      "decision-making"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "silver",
      "taleb",
      "naval"
    ],
    "reason": "방대한 데이터 속에서 진짜 신호를 가려내고 예측의 오차 범위를 정직하게 다루는 확률적 사고서입니다.",
    "excerpt": "가장 훌륭한 예측가는 정답을 맞히는 사람이 아니라 자신이 무엇을 모르는지 아는 사람이다."
  },
  {
    "id": "kr-3",
    "title": "헤일로 이펙트",
    "author": "필 로젠츠바이크",
    "translator": "이진원",
    "publisher": "부키",
    "year": 2008,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.98,
    "shelves": [
      "management",
      "psychology",
      "strategy"
    ],
    "keywords": [
      "불확실성·확률",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "curators": [
      "rosenzweig",
      "munger",
      "sowell"
    ],
    "reason": "기업 성과가 나온 뒤 사후적으로 만들어지는 성공 신화를 걷어내고 의사결정 본질을 짚습니다.",
    "excerpt": "성과가 좋다고 해서 전략이나 문화가 처음부터 완벽했다고 단정하는 것은 착각이다."
  },
  {
    "id": "kr-4",
    "title": "비전의 충돌",
    "author": "토머스 소웰",
    "translator": "김이재",
    "publisher": "폴리테이아",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.31,
    "shelves": [
      "economics",
      "philosophy",
      "politics"
    ],
    "keywords": [
      "현장 지식",
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "sowell",
      "munger",
      "naval"
    ],
    "reason": "인간 본성과 사회 질서에 대한 상반된 비전이 정책과 논쟁을 어떻게 가르는지 명쾌하게 해부합니다.",
    "excerpt": "비전은 검증 가능한 가설이기보다 우리가 세상을 이해하는 출발점이다."
  },
  {
    "id": "kr-5",
    "title": "리워크",
    "author": "제이슨 프라이드 · 데이비드 하이네마이어 핸슨",
    "translator": "박세령",
    "publisher": "한국경제신문i",
    "year": 2010,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.02,
    "shelves": [
      "business",
      "productivity",
      "design"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "역발상·지적 독립성"
    ],
    "curators": [
      "fried",
      "bezos",
      "collison"
    ],
    "reason": "거창한 계획과 비대해진 회의 대신 작고 단단한 실행과 본질적 제품 설계를 강조합니다.",
    "excerpt": "일시적인 열광보다 매일 반복할 수 있는 작고 현실적인 습관이 만든다."
  },
  {
    "id": "kr-6",
    "title": "무엇이 재앙을 만드는가",
    "author": "찰스 페로",
    "translator": "이창신",
    "publisher": "알에이치코리아",
    "year": 2013,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 4.31,
    "shelves": [
      "systems-thinking",
      "risk",
      "engineering"
    ],
    "keywords": [
      "시스템 역설",
      "불확실성·확률",
      "현장 지식"
    ],
    "curators": [
      "taleb",
      "silver",
      "bezos",
      "musk"
    ],
    "reason": "촘촘하게 얽힌 복합 시스템에서는 예상 밖의 연쇄 오류가 구조적으로 발생할 수 있음을 보여줍니다.",
    "excerpt": "복잡성과 결합도가 높아질수록 실패는 예외가 아니라 시스템의 일부가 된다."
  },
  {
    "id": "kr-7",
    "title": "안티프래질",
    "author": "나심 니콜라스 탈레브",
    "translator": "안세민",
    "publisher": "와이즈베리",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.11,
    "shelves": [
      "philosophy",
      "risk",
      "complex-systems"
    ],
    "keywords": [
      "불확실성·확률",
      "시스템 역설",
      "현장 지식"
    ],
    "curators": [
      "taleb",
      "munger",
      "bezos",
      "naval"
    ],
    "reason": "충격과 무질서를 피하려 할수록 취약해지며, 작은 변동을 흡수해야 강해지는 시스템 원리를 다룹니다.",
    "excerpt": "바람은 촛불을 끄지만 모닥불은 더 크게 타오르게 만든다."
  },
  {
    "id": "kr-8",
    "title": "행운에 속지 마라",
    "author": "나심 니콜라스 탈레브",
    "translator": "이건",
    "publisher": "중앙북스",
    "year": 2011,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.09,
    "shelves": [
      "probability",
      "finance",
      "psychology"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "taleb",
      "silver",
      "rosenzweig",
      "naval"
    ],
    "reason": "실력과 무작위성을 구분하지 못하는 생존자 편향과 결과론적 해석을 날카롭게 해체합니다.",
    "excerpt": "좋은 결과가 언제나 올바른 판단의 증거인 것은 아니다."
  },
  {
    "id": "kr-9",
    "title": "생각에 관한 생각",
    "author": "대니얼 카너먼",
    "translator": "이창신",
    "publisher": "김영사",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.18,
    "shelves": [
      "psychology",
      "behavioral-economics",
      "decision-making"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "silver",
      "rosenzweig",
      "naval"
    ],
    "reason": "직관적 시스템1과 숙고하는 시스템2의 작동 원리를 통해 인간 판단의 구조적 편향을 밝힙니다.",
    "excerpt": "우리는 스스로 생각하는 것보다 훨씬 덜 합리적이며, 자신의 무지를 과소평가한다."
  },
  {
    "id": "kr-10",
    "title": "가난한 찰리의 연감",
    "author": "찰리 멍거 · 피터 카우프만 엮음",
    "translator": "김재현",
    "publisher": "페이지2북스",
    "year": 2024,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.46,
    "shelves": [
      "mental-models",
      "investing",
      "multidisciplinary"
    ],
    "keywords": [
      "인센티브",
      "시스템 역설",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "bezos",
      "rosenzweig",
      "naval",
      "collison"
    ],
    "reason": "다학제적 격자틀 사고, 인센티브의 지배력, 뒤집어 생각하기(Inversion)의 정수입니다.",
    "excerpt": "인센티브가 어떻게 작동하는지 보여주면, 그 결과가 어떻게 될지 말해줄 수 있다."
  },
  {
    "id": "kr-11",
    "title": "넛지",
    "author": "리처드 탈러 · 캐스 선스타인",
    "translator": "안진환",
    "publisher": "리더스북",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.84,
    "shelves": [
      "behavioral-economics",
      "public-policy",
      "design"
    ],
    "keywords": [
      "인센티브",
      "시스템 역설"
    ],
    "curators": [
      "munger",
      "sowell",
      "collison"
    ],
    "reason": "강제하지 않고도 선택 설계(Choice Architecture)가 인간의 행동과 제도를 어떻게 바꾸는지 보여줍니다.",
    "excerpt": "중립적인 설계란 존재하지 않는다. 모든 환경은 어떤 방향으로든 행동을 유도한다."
  },
  {
    "id": "kr-12",
    "title": "괴짜경제학",
    "author": "스티븐 레빗 · 스티븐 더브너",
    "translator": "안진환",
    "publisher": "웅진지식하우스",
    "year": 2006,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.0,
    "shelves": [
      "economics",
      "nonfiction",
      "incentives"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "sowell",
      "silver",
      "naval"
    ],
    "reason": "통념 뒤에 숨은 실제 유인 구조와 데이터를 추적해 의외의 인과관계를 드러냅니다.",
    "excerpt": "도덕은 우리가 원하는 세상의 작동 방식을 말해주지만, 경제학은 실제 작동 방식을 보여준다."
  },
  {
    "id": "kr-13",
    "title": "보이지 않는 가슴",
    "author": "러셀 로버츠",
    "translator": "이수영",
    "publisher": "에코리브르",
    "year": 2012,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 4.12,
    "shelves": [
      "economics",
      "fiction",
      "incentives"
    ],
    "keywords": [
      "인센티브",
      "현장 지식"
    ],
    "curators": [
      "sowell",
      "munger",
      "collison"
    ],
    "reason": "선의의 규제가 현장에서 어떻게 가격 왜곡과 의도치 않은 부작용을 낳는지 이야기로 풀어냅니다.",
    "excerpt": "좋은 의도만으로는 좋은 결과를 보장할 수 없다. 유인의 구조를 보아야 한다."
  },
  {
    "id": "kr-14",
    "title": "사피엔스",
    "author": "유발 하라리",
    "translator": "조현욱",
    "publisher": "김영사",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.35,
    "shelves": [
      "history",
      "anthropology",
      "macro-history"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "munger",
      "musk"
    ],
    "reason": "인지혁명·농업혁명·과학혁명을 거치며 허구적 질서와 에너지가 문명을 재편한 과정을 조망합니다.",
    "excerpt": "농업혁명은 역사상 최대의 사기였다. 인류 전체의 번영이 개인의 행복을 뜻하지는 않았다."
  },
  {
    "id": "kr-15",
    "title": "에너지와 문명",
    "author": "바츨라프 스밀",
    "translator": "강창우",
    "publisher": "창비",
    "year": 2021,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.19,
    "shelves": [
      "energy",
      "history",
      "science"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "bezos",
      "musk"
    ],
    "reason": "인류 문명의 전환을 이념이 아닌 에너지 변환 효율과 물리적 제약이라는 냉철한 숫자로 분석합니다.",
    "excerpt": "문명의 진보는 더 높은 밀도의 에너지를 제어하고 전환하는 능력의 역사다."
  },
  {
    "id": "kr-16",
    "title": "스케일",
    "author": "제프리 웨스트",
    "translator": "이한음",
    "publisher": "김영사",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.04,
    "shelves": [
      "complexity",
      "science",
      "systems-thinking"
    ],
    "keywords": [
      "시스템 역설",
      "에너지·문명 거시사"
    ],
    "curators": [
      "morris",
      "bezos",
      "silver",
      "musk"
    ],
    "reason": "생물체·도시·기업이 커질 때 나타나는 비선형 법칙과 지속 가능성의 한계를 탐구합니다.",
    "excerpt": "도시는 규모가 커질수록 혁신을 가속하지만, 기업은 관료화로 인해 결국 수명을 다한다."
  },
  {
    "id": "kr-17",
    "title": "장인",
    "author": "리처드 세넷",
    "translator": "김홍식",
    "publisher": "21세기북스",
    "year": 2010,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.95,
    "shelves": [
      "sociology",
      "craft",
      "philosophy"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식"
    ],
    "curators": [
      "fried",
      "naval"
    ],
    "reason": "손과 머리의 대화를 통해 일 자체의 완성도를 추구하는 장인정신의 사회적·윤리적 가치를 복원합니다.",
    "excerpt": "좋은 일을 하려는 욕망은 모든 인간에게 내재된 기본적 충동이다."
  },
  {
    "id": "kr-18",
    "title": "똑바로 일하라",
    "author": "라이언 싱어",
    "translator": "김은아",
    "publisher": "인사이트",
    "year": 2020,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.34,
    "shelves": [
      "product-management",
      "software",
      "design"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식"
    ],
    "curators": [
      "fried",
      "bezos",
      "collison"
    ],
    "reason": "끝없는 백로그와 미세 관리 대신 6주 주기와 명확한 경계 설정으로 자율적 실행을 끌어내는 방법론입니다.",
    "excerpt": "추정치를 맞히려 애쓰지 말고, 이 문제에 우리가 얼마나 시간을 쓸 가치가 있는지 먼저 정하라."
  },
  {
    "id": "kr-19",
    "title": "체크리스트",
    "author": "아툴 가완디",
    "translator": "송윤정",
    "publisher": "부키",
    "year": 2010,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.1,
    "shelves": [
      "medicine",
      "systems",
      "productivity"
    ],
    "keywords": [
      "현장 지식",
      "시스템 역설",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "munger",
      "bezos",
      "rosenzweig",
      "musk",
      "collison"
    ],
    "reason": "전문성이 높아질수록 놓치기 쉬운 기본 실수를 막아주는 단순한 현장 프로토콜의 힘을 증명합니다.",
    "excerpt": "지식의 양이 한계를 넘어설 때, 우리를 구하는 것은 천재성이 아니라 단순한 점검표다."
  },
  {
    "id": "kr-20",
    "title": "원칙",
    "author": "레이 달리오",
    "translator": "고영태",
    "publisher": "한빛비즈",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.09,
    "shelves": [
      "business",
      "decision-making",
      "systems"
    ],
    "keywords": [
      "시스템 역설",
      "불확실성·확률"
    ],
    "curators": [
      "munger",
      "bezos",
      "silver",
      "naval"
    ],
    "reason": "현실을 기계처럼 직시하고 실패에서 추출한 알고리즘을 의사결정 원칙으로 시스템화하는 방법을 다룹니다.",
    "excerpt": "고통 + 성찰 = 발전. 실수를 숨기지 않고 시스템 개선의 연료로 삼아라."
  },
  {
    "id": "kr-21",
    "title": "국가는 왜 실패하는가",
    "author": "대런 애쓰모글루 · 제임스 로빈슨",
    "translator": "최완규",
    "publisher": "시공사",
    "year": 2012,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.13,
    "shelves": [
      "economics",
      "history",
      "politics"
    ],
    "keywords": [
      "인센티브",
      "에너지·문명 거시사"
    ],
    "curators": [
      "sowell",
      "morris",
      "munger",
      "collison"
    ],
    "reason": "지리나 문화가 아니라 포용적 제도와 착취적 제도가 만들어내는 인센티브 차이가 국운을 가릅니다.",
    "excerpt": "제도는 규칙을 만들고, 그 규칙은 사람들의 유인과 혁신 의지를 결정한다."
  },
  {
    "id": "kr-22",
    "title": "나발 라비칸트의 부와 행복의 원칙",
    "author": "에릭 조겐슨 엮음",
    "translator": "홍석윤",
    "publisher": "동아엠앤비",
    "year": 2024,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.21,
    "shelves": [
      "philosophy",
      "entrepreneurship",
      "leverage"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "인센티브",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "naval",
      "munger",
      "fried"
    ],
    "reason": "고유한 지식과 자본·코드·미디어 레버리지, 장기적 복리 게임의 선택 기준을 집약한 사유집입니다.",
    "excerpt": "특정 지식은 남들이 가르쳐줄 수 없지만, 당신은 스스로 배울 수 있다."
  },
  {
    "id": "kr-23",
    "title": "블랙 스완",
    "author": "나심 니콜라스 탈레브",
    "translator": "차익현",
    "publisher": "동녘사이언스",
    "year": 2008,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.96,
    "shelves": [
      "probability",
      "philosophy",
      "economics"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "taleb",
      "silver",
      "munger"
    ],
    "reason": "정규분포 가정 바깥에서 터지는 극단적 사건이 역사와 시장을 지배하는 구조를 분석합니다.",
    "excerpt": "우리가 모르는 것이 우리가 아는 것보다 훨씬 더 중요하다."
  },
  {
    "id": "kr-24",
    "title": "스킨 인 더 게임",
    "author": "나심 니콜라스 탈레브",
    "translator": "김영진",
    "publisher": "비즈니스북스",
    "year": 2019,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.17,
    "shelves": [
      "philosophy",
      "ethics",
      "risk"
    ],
    "keywords": [
      "인센티브",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "curators": [
      "taleb",
      "munger",
      "sowell",
      "naval"
    ],
    "reason": "결과에 자기 몫의 책임을 지는 대칭성이 무너질 때 시스템과 도덕이 붕괴함을 경고합니다.",
    "excerpt": "위험을 직접 감수하지 않는 사람의 조언은 절대 믿지 마라."
  },
  {
    "id": "kr-25",
    "title": "초예측",
    "author": "필립 테틀록 · 댄 가드너",
    "translator": "강주헌",
    "publisher": "청림출판",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.16,
    "shelves": [
      "psychology",
      "forecasting",
      "statistics"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "silver",
      "munger",
      "rosenzweig"
    ],
    "reason": "거창한 여우형 전문가보다 작은 확률 업데이트를 반복하는 일반인 슈퍼예측가의 사고 습관을 해부합니다.",
    "excerpt": "예측은 타고난 직관이 아니라 끊임없이 틀림을 수정하는 기술이다."
  },
  {
    "id": "kr-26",
    "title": "소음",
    "author": "대니얼 카너먼 · 올리비에 시보니 · 캐스 선스타인",
    "translator": "이창신",
    "publisher": "김영사",
    "year": 2021,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.85,
    "shelves": [
      "psychology",
      "decision-making",
      "statistics"
    ],
    "keywords": [
      "불확실성·확률",
      "시스템 역설"
    ],
    "curators": [
      "silver",
      "munger",
      "rosenzweig"
    ],
    "reason": "같은 사안을 두고도 판사·의사·심사역의 판단이 들쭉날쭉해지는 시스템적 변산성(Noise)을 파헤칩니다.",
    "excerpt": "편향이 평균의 오류라면, 소음은 판단의 산포도다."
  },
  {
    "id": "kr-27",
    "title": "생각의 알고리즘",
    "author": "브라이언 크리스천 · 톰 그리피스",
    "translator": "이한음",
    "publisher": "청림출판",
    "year": 2017,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.14,
    "shelves": [
      "computer-science",
      "psychology",
      "decision-making"
    ],
    "keywords": [
      "불확실성·확률",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "silver",
      "bezos",
      "collison"
    ],
    "reason": "최적 멈춤·탐색과 활용·캐싱 같은 컴퓨터 과학 원리가 일상의 불확실한 선택을 어떻게 푸는지 보여줍니다.",
    "excerpt": "완벽한 계산이 불가능할 때, 좋은 근사 알고리즘이 최선의 합리성이다."
  },
  {
    "id": "kr-28",
    "title": "확률의 함정",
    "author": "레오나르드 믈로디노프",
    "translator": "김명남",
    "publisher": "까치",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.07,
    "shelves": [
      "mathematics",
      "probability",
      "science"
    ],
    "keywords": [
      "불확실성·확률"
    ],
    "curators": [
      "silver",
      "taleb",
      "munger"
    ],
    "reason": "무작위성이 지배하는 현실에서 인간 뇌가 어떻게 허구의 패턴과 인과를 지어내는지 추적합니다.",
    "excerpt": "우연은 우리가 생각하는 것보다 훨씬 더 자주 덩어리져 나타난다."
  },
  {
    "id": "kr-29",
    "title": "리스크",
    "author": "피터 번스타인",
    "translator": "승영조",
    "publisher": "시공사",
    "year": 2005,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "history",
      "finance",
      "mathematics"
    ],
    "keywords": [
      "불확실성·확률",
      "에너지·문명 거시사"
    ],
    "curators": [
      "taleb",
      "munger",
      "silver"
    ],
    "reason": "신탁과 운명에 매여 있던 인류가 확률 이론을 발명하며 미래를 관리하게 된 지성사를 다룹니다.",
    "excerpt": "위험을 측정하고 통제하려는 시도가 근대 자본주의와 과학을 열었다."
  },
  {
    "id": "kr-30",
    "title": "모든 것은 예측 가능하다",
    "author": "네이트 실버",
    "translator": "김고명",
    "publisher": "더퀘스트",
    "year": 2025,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.01,
    "shelves": [
      "probability",
      "finance",
      "technology"
    ],
    "keywords": [
      "불확실성·확률",
      "인센티브"
    ],
    "curators": [
      "silver",
      "taleb",
      "naval"
    ],
    "reason": "포커 플레이어·벤처 투자자·크립토 시장 등 위험을 감수하는 ‘강(River)’의 세계에서 확률적 우위를 점하는 사고법을 탐구합니다.",
    "excerpt": "불확실성을 두려워하는 사람과 확률 분포로 거래하는 사람은 전혀 다른 세상에 산다."
  },
  {
    "id": "kr-31",
    "title": "불확실한 날들의 선택",
    "author": "애니 듀크",
    "translator": "이한이",
    "publisher": "비즈니스북스",
    "year": 2019,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.03,
    "shelves": [
      "decision-making",
      "psychology",
      "poker"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "silver",
      "rosenzweig",
      "munger"
    ],
    "reason": "결과가 나쁘다고 결정까지 틀렸다고 착각하는 ‘결과론(Resulting)’에서 벗어나 확률적 의사결정을 훈련합니다.",
    "excerpt": "인생은 체스가 아니라 불완전한 정보 속에서 베팅하는 포커에 가깝다."
  },
  {
    "id": "kr-32",
    "title": "그만두기의 기술",
    "author": "애니 듀크",
    "translator": "김미정",
    "publisher": "알에이치코리아",
    "year": 2023,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.99,
    "shelves": [
      "decision-making",
      "psychology",
      "strategy"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "불확실성·확률"
    ],
    "curators": [
      "bezos",
      "munger",
      "rosenzweig"
    ],
    "reason": "끈기라는 미덕에 갇혀 매몰비용을 키우지 않고 제때 방향을 전환하는 ‘킬 크라이테리아’ 설계법을 제시합니다.",
    "excerpt": "일찍 그만두는 사람은 포기하는 자가 아니라 기회비용을 정확히 계산하는 자다."
  },
  {
    "id": "kr-33",
    "title": "미스비헤이빙",
    "author": "리처드 탈러",
    "translator": "이경식",
    "publisher": "웅진지식하우스",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.13,
    "shelves": [
      "economics",
      "psychology",
      "behavioral-economics"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "sowell",
      "silver"
    ],
    "reason": "완벽한 합리적 인간(Econs) 가정을 깨고 실제 인간(Humans)의 심적 회계와 편향을 경제학에 통합한 기록입니다.",
    "excerpt": "경제학이 인간의 비합리성을 무시한다면 현실의 절반을 놓치는 셈이다."
  },
  {
    "id": "kr-34",
    "title": "설득의 심리학",
    "author": "로버트 치알디니",
    "translator": "이현우",
    "publisher": "21세기북스",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.21,
    "shelves": [
      "psychology",
      "business",
      "influence"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "naval"
    ],
    "reason": "상호성·일관성·사회적 증거·권위 등 인간 판단을 자동으로 움직이는 6가지 심리 트리거를 규명합니다.",
    "excerpt": "자동화된 반응 패턴을 이해해야 타인의 조종에서 지적 독립성을 지킬 수 있다."
  },
  {
    "id": "kr-35",
    "title": "오판의 심리학",
    "author": "토머스 길로비치",
    "translator": "이영진",
    "publisher": "세종의서재",
    "year": 2010,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 4.08,
    "shelves": [
      "psychology",
      "critical-thinking",
      "science"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "rosenzweig",
      "silver"
    ],
    "reason": "똑똑한 사람들조차 확증편향과 자기기만에 빠져 비합리적 신념을 굳히는 인지 메커니즘을 파헤칩니다.",
    "excerpt": "우리는 믿고 싶은 것을 볼 때 ‘내가 이것을 믿어도 될까?’가 아니라 ‘내가 이것을 믿을 수 있을까?’를 묻는다."
  },
  {
    "id": "kr-36",
    "title": "데이터는 어떻게 인생의 답이 되는가",
    "author": "세스 스티븐스 다위도위츠",
    "translator": "이영래",
    "publisher": "더퀘스트",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.92,
    "shelves": [
      "data-science",
      "psychology",
      "sociology"
    ],
    "keywords": [
      "불확실성·확률",
      "현장 지식"
    ],
    "curators": [
      "silver",
      "collison"
    ],
    "reason": "설문조사에서 거짓말하는 사람들이 검색 로그에 남기는 날것의 데이터를 통해 인간 본성을 포착합니다.",
    "excerpt": "사람들이 말하는 것이 아니라 실제로 검색하고 행동하는 데이터가 진실을 드러낸다."
  },
  {
    "id": "kr-37",
    "title": "통계의 미학",
    "author": "데이비드 스피겔할터",
    "translator": "김성훈",
    "publisher": "웅진지식하우스",
    "year": 2020,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.15,
    "shelves": [
      "statistics",
      "mathematics",
      "science"
    ],
    "keywords": [
      "불확실성·확률"
    ],
    "curators": [
      "silver",
      "munger"
    ],
    "reason": "숫자 뒤에 숨은 표본 편향과 불확실성 구간을 해석해 데이터 문해력을 높이는 안내서입니다.",
    "excerpt": "데이터는 스스로 말하지 않는다. 우리가 질문하고 해석할 뿐이다."
  },
  {
    "id": "kr-38",
    "title": "바보들의 세계",
    "author": "찰스 맥케이",
    "translator": "이윤기",
    "publisher": "창해",
    "year": 2005,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 3.88,
    "shelves": [
      "history",
      "finance",
      "psychology"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "시스템 역설"
    ],
    "curators": [
      "munger",
      "taleb"
    ],
    "reason": "튤립 광풍부터 남해회사 버블까지 집단 광기가 어떻게 합리적 개인을 삼키는지 기록한 고전입니다.",
    "excerpt": "군중은 집단으로 미치고, 제정신은 한 사람씩 천천히 돌아온다."
  },
  {
    "id": "kr-39",
    "title": "금융의 역사",
    "author": "찰스 킨들버거",
    "translator": "김홍식",
    "publisher": "비즈니스북스",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.04,
    "shelves": [
      "finance",
      "history",
      "economics"
    ],
    "keywords": [
      "시스템 역설",
      "불확실성·확률"
    ],
    "curators": [
      "munger",
      "taleb",
      "sowell"
    ],
    "reason": "과열·패닉·붕괴라는 금융 위기의 반복 패턴이 신용 팽창과 인센티브 왜곡에서 비롯됨을 입증합니다.",
    "excerpt": "이번에는 다르다는 말은 금융사에서 가장 비싼 대가를 치르는 문장이다."
  },
  {
    "id": "kr-40",
    "title": "돈의 심리학",
    "author": "모건 하우절",
    "translator": "이지연",
    "publisher": "인플루엔셜",
    "year": 2021,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.3,
    "shelves": [
      "finance",
      "psychology",
      "philosophy"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "naval",
      "munger",
      "taleb"
    ],
    "reason": "스프레드시트의 수학보다 감정·자존심·안전마진·복리의 시간이 부의 성패를 가르는 이유를 풀어냅니다.",
    "excerpt": "부자가 되는 것과 부를 유지하는 것은 전혀 다른 기술이다."
  },
  {
    "id": "kr-41",
    "title": "불변의 법칙",
    "author": "모건 하우절",
    "translator": "이수경",
    "publisher": "서삼독",
    "year": 2024,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.12,
    "shelves": [
      "history",
      "psychology",
      "business"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "시스템 역설"
    ],
    "curators": [
      "bezos",
      "munger",
      "naval"
    ],
    "reason": "기술과 시대가 바뀌어도 절대 변하지 않는 인간의 탐욕·두려움·복리·리스크의 원리를 조명합니다.",
    "excerpt": "10년 뒤 무엇이 바뀔지보다 10년 뒤에도 절대 바뀌지 않을 것에 베팅하라."
  },
  {
    "id": "kr-42",
    "title": "가장 중요한 것",
    "author": "하워드 막스",
    "translator": "이건",
    "publisher": "비즈니스북스",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.28,
    "shelves": [
      "investing",
      "risk",
      "decision-making"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "taleb",
      "naval"
    ],
    "reason": "2차적 사고, 시장 사이클의 진자, 그리고 수익보다 먼저 리스크를 통제하는 투자 철학을 집약했습니다.",
    "excerpt": "남들과 같은 행동을 하면서 남들보다 나은 결과를 기대할 수는 없다."
  },
  {
    "id": "kr-43",
    "title": "투자에 대한 생각",
    "author": "하워드 막스",
    "translator": "김경미",
    "publisher": "비즈니스북스",
    "year": 2019,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.19,
    "shelves": [
      "investing",
      "economics",
      "cycles"
    ],
    "keywords": [
      "불확실성·확률",
      "시스템 역설"
    ],
    "curators": [
      "munger",
      "taleb"
    ],
    "reason": "경제·신용·심리 사이클의 극단을 포착해 확률적 우위가 기울어진 시점을 판별하는 법을 다룹니다.",
    "excerpt": "미래를 예언할 수는 없지만, 지금 우리가 사이클의 어느 지점에 서 있는지는 파악할 수 있다."
  },
  {
    "id": "kr-44",
    "title": "현명한 투자자",
    "author": "벤저민 그레이엄",
    "translator": "이건",
    "publisher": "국일증권경제연구소",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.24,
    "shelves": [
      "investing",
      "finance",
      "classics"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "불확실성·확률"
    ],
    "curators": [
      "munger",
      "naval"
    ],
    "reason": "미스터 마켓의 조울증을 이용하고 안전마진(Margin of Safety)을 확보하는 가치투자의 정전입니다.",
    "excerpt": "건전한 투자의 비결은 세 단어, 즉 ‘안전마진’으로 압축된다."
  },
  {
    "id": "kr-45",
    "title": "워런 버핏 바이블",
    "author": "워런 버핏 · 리처드 코너스 엮음",
    "translator": "이건",
    "publisher": "에프엔미디어",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.38,
    "shelves": [
      "investing",
      "business",
      "management"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "bezos",
      "collison"
    ],
    "reason": "주주서한 속 경제적 해자, 자본 배분, 경영진의 도덕성과 장기 복리 원칙을 체계화한 선집입니다.",
    "excerpt": "썰물이 빠져나가야 비로소 누가 발가벗고 수영했는지 알 수 있다."
  },
  {
    "id": "kr-46",
    "title": "자유주의와 경제학 (선택할 자유)",
    "author": "밀턴 프리드먼 · 로즈 프리드먼",
    "translator": "민병균",
    "publisher": "자유기업원",
    "year": 2006,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.18,
    "shelves": [
      "economics",
      "politics",
      "philosophy"
    ],
    "keywords": [
      "인센티브",
      "현장 지식"
    ],
    "curators": [
      "sowell",
      "munger",
      "naval"
    ],
    "reason": "가격 기구가 중앙 계획 없이도 수백만 명의 분산된 지식을 조율하는 시장 질서를 옹호합니다.",
    "excerpt": "평등을 자유보다 앞세우는 사회는 평등도 자유도 얻지 못한다."
  },
  {
    "id": "kr-47",
    "title": "노예의 길",
    "author": "프리드리히 하이에크",
    "translator": "김이석",
    "publisher": "자유기업원",
    "year": 2006,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.15,
    "shelves": [
      "economics",
      "philosophy",
      "politics"
    ],
    "keywords": [
      "현장 지식",
      "인센티브",
      "시스템 역설"
    ],
    "curators": [
      "sowell",
      "taleb",
      "munger"
    ],
    "reason": "국가의 중앙집권적 경제 계획이 왜 필연적으로 개인의 자유를 억압하는 전체주의로 흐르는지 논증합니다.",
    "excerpt": "지식은 한 사람의 머릿속에 모일 수 없으며 사회 전체에 분산되어 존재한다."
  },
  {
    "id": "kr-48",
    "title": "치명적 자만",
    "author": "프리드리히 하이에크",
    "translator": "신중섭",
    "publisher": "자유기업원",
    "year": 2010,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 4.06,
    "shelves": [
      "philosophy",
      "economics",
      "sociology"
    ],
    "keywords": [
      "현장 지식",
      "시스템 역설"
    ],
    "curators": [
      "sowell",
      "taleb"
    ],
    "reason": "이성으로 사회 질서를 처음부터 다시 설계할 수 있다는 구성주의적 오만을 비판합니다.",
    "excerpt": "문명의 규칙은 설계된 것이 아니라 진화적 선택을 거쳐 살아남은 것이다."
  },
  {
    "id": "kr-49",
    "title": "국부론",
    "author": "애덤 스미스",
    "translator": "김수행",
    "publisher": "비봉출판사",
    "year": 2007,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.94,
    "shelves": [
      "economics",
      "philosophy",
      "history"
    ],
    "keywords": [
      "인센티브",
      "시스템 역설"
    ],
    "curators": [
      "sowell",
      "munger",
      "collison"
    ],
    "reason": "분업과 교환, 그리고 각자의 이기심이 보이지 않는 손을 통해 공익을 산출하는 시장 메커니즘의 원전입니다.",
    "excerpt": "우리가 저녁 식사를 기대할 수 있는 것은 푸줏간 주인의 자비심이 아니라 그의 이기심 덕분이다."
  },
  {
    "id": "kr-50",
    "title": "도덕감정론",
    "author": "애덤 스미스",
    "translator": "박세일 · 민경국",
    "publisher": "비봉출판사",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.09,
    "shelves": [
      "philosophy",
      "ethics",
      "psychology"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "munger",
      "sowell"
    ],
    "reason": "인간 내면의 공감과 ‘공정한 관찰자’가 시장과 사회 질서를 지탱하는 윤리적 토대임을 밝힙니다.",
    "excerpt": "자신을 사랑하듯 이웃을 사랑할 수는 없어도, 공정한 관찰자의 시선으로 자신을 제어할 수는 있다."
  },
  {
    "id": "kr-51",
    "title": "죽은 경제학자의 살아있는 아이디어",
    "author": "토드 부크홀츠",
    "translator": "류현",
    "publisher": "김영사",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.02,
    "shelves": [
      "economics",
      "history",
      "biography"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "sowell",
      "munger"
    ],
    "reason": "애덤 스미스부터 행동경제학까지 거장들이 현실의 희소성과 유인 문제를 어떻게 풀었는지 조망합니다.",
    "excerpt": "경제학은 모든 것을 가질 수 없는 세상에서 최선의 선택을 내리는 학문이다."
  },
  {
    "id": "kr-52",
    "title": "벌거벗은 경제학",
    "author": "찰스 휠런",
    "translator": "안진환",
    "publisher": "한국경제신문i",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "economics",
      "nonfiction",
      "education"
    ],
    "keywords": [
      "인센티브",
      "현장 지식"
    ],
    "curators": [
      "sowell",
      "munger"
    ],
    "reason": "수식 없이 인센티브·정보 비대칭·인적 자본이 현실 제도와 기업을 움직이는 원리를 명쾌하게 풀어냅니다.",
    "excerpt": "인센티브가 잘못 설계되면 선한 사람들도 나쁜 결과를 만들어낸다."
  },
  {
    "id": "kr-53",
    "title": "경제학 1교시",
    "author": "헨리 해즐릿",
    "translator": "안재욱",
    "publisher": "리버티",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.26,
    "shelves": [
      "economics",
      "politics",
      "classics"
    ],
    "keywords": [
      "인센티브",
      "현장 지식",
      "역발상·지적 독립성"
    ],
    "curators": [
      "sowell",
      "munger",
      "naval"
    ],
    "reason": "특정 집단이나 단기 효과만 보는 근시안을 경계하고 정책이 모든 집단과 장기에 미치는 2차 결과를 추적합니다.",
    "excerpt": "나쁜 경제학자는 당장 눈에 보이는 결과만 보고, 좋은 경제학자는 보이지 않는 파급 효과까지 본다."
  },
  {
    "id": "kr-54",
    "title": "자본주의와 자유",
    "author": "밀턴 프리드먼",
    "translator": "안재욱",
    "publisher": "웅진지식하우스",
    "year": 2011,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.13,
    "shelves": [
      "economics",
      "politics",
      "philosophy"
    ],
    "keywords": [
      "인센티브",
      "역발상·지적 독립성"
    ],
    "curators": [
      "sowell",
      "naval"
    ],
    "reason": "경제적 자유가 정치적 자유의 필수 조건임을 교육·면허·복지·통화 제도의 사례로 논증합니다.",
    "excerpt": "정부가 만든 해결책은 종종 해결하려던 문제만큼이나 나쁘다."
  },
  {
    "id": "kr-55",
    "title": "제로 투 원",
    "author": "피터 틸 · 블레이크 매스터스",
    "translator": "이지연",
    "publisher": "한국경제신문i",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.18,
    "shelves": [
      "business",
      "entrepreneurship",
      "technology"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "인센티브",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "musk",
      "naval",
      "collison",
      "bezos"
    ],
    "reason": "경쟁은 패자들의 몫이며, 0에서 1을 만드는 독점적 기술과 숨겨진 비밀(Secret)에서 가치가 탄생함을 역설합니다.",
    "excerpt": "중요한 진실인데 남들이 당신에게 동의해주지 않는 것은 무엇인가?"
  },
  {
    "id": "kr-56",
    "title": "하드씽",
    "author": "벤 호로위츠",
    "translator": "안진환",
    "publisher": "한국경제신문i",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.22,
    "shelves": [
      "business",
      "management",
      "leadership"
    ],
    "keywords": [
      "현장 지식",
      "시스템 역설"
    ],
    "curators": [
      "bezos",
      "collison",
      "fried"
    ],
    "reason": "매뉴얼이 없는 위기 속에서 창업자가 감당해야 하는 잔혹한 트레이드오프와 조직 운영의 실전을 기록합니다.",
    "excerpt": "쉬운 일에는 비결이 있지만, 어려운 일에는 오직 정면 돌파만 있을 뿐이다."
  },
  {
    "id": "kr-57",
    "title": "혁신 기업의 딜레마",
    "author": "클레이튼 크리스텐슨",
    "translator": "이진원",
    "publisher": "세종서적",
    "year": 2009,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "business",
      "strategy",
      "innovation"
    ],
    "keywords": [
      "시스템 역설",
      "인센티브"
    ],
    "curators": [
      "bezos",
      "musk",
      "collison"
    ],
    "reason": "우수한 기업이 기존 고객의 요구와 수익성 지표에 충실할수록 파괴적 기술에 무너지는 구조적 역설을 규명합니다.",
    "excerpt": "기업을 망하게 하는 것은 무능함이 아니라 바로 그들을 성공하게 만든 합리적 경영 원칙이다."
  },
  {
    "id": "kr-58",
    "title": "좋은 기업을 넘어 위대한 기업으로",
    "author": "짐 콜린스",
    "translator": "이무열",
    "publisher": "김영사",
    "year": 2002,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.1,
    "shelves": [
      "business",
      "management",
      "leadership"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식"
    ],
    "curators": [
      "bezos",
      "collison"
    ],
    "reason": "카리스마 스타 CEO 대신 겸손과 의지를 겸비한 리더십, 고슴도치 콘셉트, 플라이휠의 축적을 분석합니다.",
    "excerpt": "위대함은 환경의 산물이 아니라 의식적인 선택과 규율의 결과다."
  },
  {
    "id": "kr-59",
    "title": "경영의 모험",
    "author": "존 브룩스",
    "translator": "이건",
    "publisher": "쌤앤파커스",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.01,
    "shelves": [
      "business",
      "history",
      "finance"
    ],
    "keywords": [
      "시스템 역설",
      "인센티브",
      "현장 지식"
    ],
    "curators": [
      "munger",
      "bezos",
      "collison"
    ],
    "reason": "포드 에드셀의 참패부터 제록스의 혁신까지 기업 흥망의 결정적 순간을 생생히 복원한 경영 논픽션입니다.",
    "excerpt": "조직이 거대해질수록 현장의 진실은 보고서 계층을 통과하며 증발한다."
  },
  {
    "id": "kr-60",
    "title": "아웃사이더",
    "author": "윌리엄 손다이크",
    "translator": "김재현",
    "publisher": "에프엔미디어",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.29,
    "shelves": [
      "business",
      "investing",
      "leadership"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "인센티브"
    ],
    "curators": [
      "munger",
      "bezos",
      "naval"
    ],
    "reason": "월가의 통념을 거부하고 자본 배분과 분권화에 집중해 경이로운 장기 수익률을 올린 8명의 CEO를 해부합니다.",
    "excerpt": "CEO의 가장 중요한 본업은 운영이 아니라 자본 배분이다."
  },
  {
    "id": "kr-61",
    "title": "슈독",
    "author": "필 나이트",
    "translator": "이경식",
    "publisher": "사회평론",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.48,
    "shelves": [
      "biography",
      "business",
      "entrepreneurship"
    ],
    "keywords": [
      "현장 지식",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "bezos",
      "collison",
      "fried"
    ],
    "reason": "자금난과 공급망 위기 속에서도 현장을 뛰며 나이키를 일군 창업자의 집념과 실행의 기록입니다.",
    "excerpt": "겁쟁이는 시작조차 하지 않고, 약자는 도중에 포기한다. 오직 우리만이 끝까지 간다."
  },
  {
    "id": "kr-62",
    "title": "일론 머스크",
    "author": "월터 아이작슨",
    "translator": "안진환",
    "publisher": "21세기북스",
    "year": 2023,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.32,
    "shelves": [
      "biography",
      "technology",
      "engineering"
    ],
    "keywords": [
      "현장 지식",
      "시스템 역설",
      "에너지·문명 거시사"
    ],
    "curators": [
      "musk",
      "bezos",
      "collison"
    ],
    "reason": "제1원칙 사고로 로켓과 전기차의 물리적 비용 구조를 파괴하고 생산 현장에 직접 뛰어든 엔지니어링 일대기입니다.",
    "excerpt": "유추로 사고하지 말고 물리학의 제1원칙으로 바닥부터 다시 계산하라."
  },
  {
    "id": "kr-63",
    "title": "아마존, 세상의 모든 것을 팝니다",
    "author": "브래드 스톤",
    "translator": "이경식",
    "publisher": "21세기북스",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.19,
    "shelves": [
      "business",
      "technology",
      "biography"
    ],
    "keywords": [
      "시스템 역설",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "bezos",
      "collison",
      "munger"
    ],
    "reason": "단기 적자를 감수하며 물류·클라우드 플라이휠과 고객 집착 시스템을 구축한 베조스의 장기 전략을 다룹니다.",
    "excerpt": "당신의 마진이 곧 나의 기회다."
  },
  {
    "id": "kr-64",
    "title": "리모트",
    "author": "제이슨 프라이드 · 데이비드 하이네마이어 핸슨",
    "translator": "이수경",
    "publisher": "한국경제신문i",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.91,
    "shelves": [
      "business",
      "productivity",
      "work"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "역발상·지적 독립성"
    ],
    "curators": [
      "fried",
      "naval",
      "collison"
    ],
    "reason": "사무실 출근과 상시 감시 없이도 비동기 협업과 결과물 중심으로 고성과 조직을 운영하는 법을 제시합니다.",
    "excerpt": "일터는 장소가 아니라 집중과 실행이 일어나는 상태다."
  },
  {
    "id": "kr-65",
    "title": "침착하게, 그러나 단호하게",
    "author": "제이슨 프라이드 · 데이비드 하이네마이어 핸슨",
    "translator": "김은아",
    "publisher": "부키",
    "year": 2019,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.94,
    "shelves": [
      "business",
      "work",
      "culture"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "역발상·지적 독립성"
    ],
    "curators": [
      "fried",
      "naval"
    ],
    "reason": "번아웃과 야근을 훈장처럼 여기는 광기를 거부하고 주 40시간의 차분한 회사를 설계하는 선언문입니다.",
    "excerpt": "미친 듯이 바쁜 것은 생산성의 증거가 아니라 시스템 설계 실패의 신호다."
  },
  {
    "id": "kr-66",
    "title": "피플웨어",
    "author": "톰 드마르코 · 티모시 리스터",
    "translator": "박재호 · 이해영",
    "publisher": "인사이트",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.18,
    "shelves": [
      "software",
      "management",
      "productivity"
    ],
    "keywords": [
      "현장 지식",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "fried",
      "collison"
    ],
    "reason": "소프트웨어 개발의 병목은 기술이 아니라 몰입(Flow)을 방해하는 조직 환경과 소음에 있음을 밝힙니다.",
    "excerpt": "지식 노동자를 공장 부품처럼 다루면 창의성과 품질이 가장 먼저 사라진다."
  },
  {
    "id": "kr-67",
    "title": "맨먼스 미신",
    "author": "프레더릭 브룩스",
    "translator": "강중빈",
    "publisher": "인사이트",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "software",
      "engineering",
      "systems"
    ],
    "keywords": [
      "시스템 역설",
      "현장 지식"
    ],
    "curators": [
      "fried",
      "collison",
      "bezos"
    ],
    "reason": "지연되는 소프트웨어 프로젝트에 인력을 추가하면 소통 비용 폭발로 더 늦어진다는 ‘브룩스의 법칙’을 정립한 고전입니다.",
    "excerpt": "임신부 아홉 명을 모아도 아기를 한 달 만에 낳을 수는 없다."
  },
  {
    "id": "kr-68",
    "title": "실용주의 프로그래머",
    "author": "앤드류 헌트 · 데이비드 토머스",
    "translator": "정지용",
    "publisher": "인사이트",
    "year": 2022,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.33,
    "shelves": [
      "software",
      "craft",
      "engineering"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식"
    ],
    "curators": [
      "fried",
      "collison"
    ],
    "reason": "깨진 유리창 방치 금지, 직교성, 지속적 리팩토링 등 장인 엔지니어의 태도와 설계 원칙을 집약했습니다.",
    "excerpt": "소프트웨어 개발은 건축보다 정원 가꾸기에 가깝다."
  },
  {
    "id": "kr-69",
    "title": "총, 균, 쇠",
    "author": "재레드 다이아몬드",
    "translator": "김진준",
    "publisher": "문학사상",
    "year": 2005,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "history",
      "anthropology",
      "science"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "현장 지식"
    ],
    "curators": [
      "morris",
      "munger"
    ],
    "reason": "대륙의 축과 가축화·작물화 가능한 환경 조건이 인류 문명의 불균등한 발전을 결정지은 과정을 추적합니다.",
    "excerpt": "역사는 다른 민족들에게 다른 경로로 전개되었는데, 이는 환경의 차이 때문이지 생물학적 차이 때문이 아니다."
  },
  {
    "id": "kr-70",
    "title": "문명의 붕괴",
    "author": "재레드 다이아몬드",
    "translator": "강주헌",
    "publisher": "김영사",
    "year": 2010,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.94,
    "shelves": [
      "history",
      "environment",
      "sociology"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "taleb"
    ],
    "reason": "이스터섬부터 마야·바이킹까지 자원 고갈과 단기 인센티브에 눈이 멀어 자멸한 사회들의 공통 패턴을 분석합니다.",
    "excerpt": "엘리트 집단이 단기 이익을 추구하며 장기 파국을 외면할 때 문명은 무너진다."
  },
  {
    "id": "kr-71",
    "title": "왜 서양이 지배하는가",
    "author": "이언 모리스",
    "translator": "최파일",
    "publisher": "글항아리",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.16,
    "shelves": [
      "history",
      "macro-history",
      "sociology"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "musk"
    ],
    "reason": "사회 발전 지수(에너지 포획·도시화·정보처리·전쟁 수행력)로 동서양 역전의 장기 궤적을 계량화합니다.",
    "excerpt": "지리는 역사의 무대를 정하지만, 그 무대의 의미는 사회 발전 수준에 따라 끊임없이 바뀐다."
  },
  {
    "id": "kr-72",
    "title": "전쟁의 역설",
    "author": "이언 모리스",
    "translator": "최파일",
    "publisher": "반니",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.1,
    "shelves": [
      "history",
      "politics",
      "sociology"
    ],
    "keywords": [
      "시스템 역설",
      "에너지·문명 거시사"
    ],
    "curators": [
      "morris",
      "munger"
    ],
    "reason": "파괴적인 전쟁이 오히려 더 크고 안전한 국가 질서를 만들어 장기적 평화와 번영을 낳은 역설을 탐구합니다.",
    "excerpt": "전쟁은 대량 학살이었지만, 역설적으로 더 안전한 사회를 만드는 가장 강력한 동력이었다."
  },
  {
    "id": "kr-73",
    "title": "세상은 실제로 어떻게 돌아가는가",
    "author": "바츨라프 스밀",
    "translator": "김영진",
    "publisher": "김영사",
    "year": 2023,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.01,
    "shelves": [
      "science",
      "energy",
      "economics"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "현장 지식"
    ],
    "curators": [
      "musk",
      "morris",
      "bezos"
    ],
    "reason": "시멘트·강철·플라스틱·암모니아라는 현대 문명의 4대 물질 기반과 에너지 전환의 물리적 현실을 직시합니다.",
    "excerpt": "탈탄소 구호는 쉽지만, 문명을 지탱하는 수십억 톤의 물질과 에너지는 물리 법칙을 따릅니다."
  },
  {
    "id": "kr-74",
    "title": "숫자 감각 (Numbers Don't Lie)",
    "author": "바츨라프 스밀",
    "translator": "이은주",
    "publisher": "다산사이언스",
    "year": 2021,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.97,
    "shelves": [
      "science",
      "data",
      "history"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "불확실성·확률"
    ],
    "curators": [
      "musk",
      "morris",
      "silver"
    ],
    "reason": "인구·에너지·운송·식량의 핵심 통계를 통해 직관적 착각을 교정하는 정량적 사고 훈련서입니다.",
    "excerpt": "규모와 밀도를 숫자로 계산해보지 않으면 모든 정책과 기술 전망은 공상에 그친다."
  },
  {
    "id": "kr-75",
    "title": "에너지 전환",
    "author": "바츨라프 스밀",
    "translator": "윤순진 · 이정필",
    "publisher": "창비",
    "year": 2012,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.89,
    "shelves": [
      "energy",
      "history",
      "environment"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "musk",
      "morris"
    ],
    "reason": "나무에서 석탄, 석유, 재생에너지로 이어지는 거대 에너지 전환이 수십 년의 인프라 시간을 요함을 보여줍니다.",
    "excerpt": "에너지 인프라는 스마트폰 앱처럼 하룻밤 사이에 교체되지 않는다."
  },
  {
    "id": "kr-76",
    "title": "팩트풀니스",
    "author": "한스 로슬링 외",
    "translator": "이창신",
    "publisher": "김영사",
    "year": 2019,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.36,
    "shelves": [
      "nonfiction",
      "science",
      "statistics"
    ],
    "keywords": [
      "불확실성·확률",
      "역발상·지적 독립성"
    ],
    "curators": [
      "silver",
      "musk",
      "collison"
    ],
    "reason": "공포·부정·직선 본능 등 10가지 인지 착각을 걷어내고 데이터로 세계의 실제 진보를 확인합니다.",
    "excerpt": "세상은 나쁘지만 동시에 나아지고 있다는 두 사실을 함께 볼 수 있어야 한다."
  },
  {
    "id": "kr-77",
    "title": "진보의 역설 (풍요)",
    "author": "피터 디아만디스 · 스티븐 코틀러",
    "translator": "이한음",
    "publisher": "비즈니스북스",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.08,
    "shelves": [
      "technology",
      "future",
      "science"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "musk",
      "naval",
      "bezos"
    ],
    "reason": "기하급수적 기술 발전과 에너지·자원 혁신이 희소성을 풍요로 전환하는 엔지니어링 낙관론을 제시합니다.",
    "excerpt": "자원의 한계는 물리적 양이 아니라 그것을 추출하고 변환하는 기술의 한계다."
  },
  {
    "id": "kr-78",
    "title": "이성적 낙관주의자",
    "author": "매트 리들리",
    "translator": "안진환",
    "publisher": "김영사",
    "year": 2011,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.11,
    "shelves": [
      "history",
      "economics",
      "science"
    ],
    "keywords": [
      "인센티브",
      "에너지·문명 거시사"
    ],
    "curators": [
      "sowell",
      "naval",
      "morris"
    ],
    "reason": "아이디어가 서로 만나 교배(Exchange & Specialization)할 때 인류 생활 수준이 도약한 역사를 추적합니다.",
    "excerpt": "번영은 자급자족이 아니라 타인과의 교환과 전문화에서 탄생한다."
  },
  {
    "id": "kr-79",
    "title": "혁신은 어떻게 일어나는가",
    "author": "매트 리들리",
    "translator": "이정현",
    "publisher": "웅진지식하우스",
    "year": 2021,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.05,
    "shelves": [
      "science",
      "history",
      "technology"
    ],
    "keywords": [
      "시스템 역설",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "musk",
      "collison",
      "bezos"
    ],
    "reason": "혁신은 천재의 번뜩임이나 중앙 계획이 아니라 수많은 시행착오와 상향식 실험이 축적된 진화 과정임을 보여줍니다.",
    "excerpt": "혁신은 발명보다 발명을 쓸모 있게 다듬는 집요한 시행착오의 산물이다."
  },
  {
    "id": "kr-80",
    "title": "이기적 유전자",
    "author": "리처드 도킨스",
    "translator": "홍영남 · 이상임",
    "publisher": "을유문화사",
    "year": 2018,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.16,
    "shelves": [
      "science",
      "biology",
      "evolution"
    ],
    "keywords": [
      "시스템 역설",
      "인센티브"
    ],
    "curators": [
      "munger",
      "naval"
    ],
    "reason": "개체가 아니라 자기복제자(유전자)의 생존 전략이라는 관점으로 이타성과 경쟁의 진화를 설명합니다.",
    "excerpt": "우리는 유전자라는 불멸의 자기복제자를 보존하기 위해 설계된 생존 기계다."
  },
  {
    "id": "kr-81",
    "title": "생각의 시대 (시스템 사고 입문)",
    "author": "도넬라 메도즈",
    "translator": "김지선",
    "publisher": "에코리브르",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.25,
    "shelves": [
      "systems-thinking",
      "science",
      "complexity"
    ],
    "keywords": [
      "시스템 역설",
      "현장 지식"
    ],
    "curators": [
      "munger",
      "bezos",
      "musk"
    ],
    "reason": "피드백 루프·지연·레버리지 포인트를 통해 선형적 인과관계로는 풀리지 않는 복잡계 문제를 해부합니다.",
    "excerpt": "시스템의 행동을 바꾸려면 개별 사건이 아니라 시스템의 구조와 목표를 건드려야 한다."
  },
  {
    "id": "kr-82",
    "title": "카오스",
    "author": "제임스 글릭",
    "translator": "박배식 · 성하운",
    "publisher": "동아시아",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.04,
    "shelves": [
      "science",
      "mathematics",
      "complexity"
    ],
    "keywords": [
      "시스템 역설",
      "불확실성·확률"
    ],
    "curators": [
      "taleb",
      "silver",
      "musk"
    ],
    "reason": "초기 조건의 미세한 차이가 거대한 예측 불가능성을 낳는 비선형 동역학과 나비효과의 발견사를 다룹니다.",
    "excerpt": "단순한 결정론적 방정식에서도 예측 불가능한 무질서가 자발적으로 창발한다."
  },
  {
    "id": "kr-83",
    "title": "정보",
    "author": "제임스 글릭",
    "translator": "박래선",
    "publisher": "동아시아",
    "year": 2017,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.08,
    "shelves": [
      "science",
      "history",
      "technology"
    ],
    "keywords": [
      "시스템 역설",
      "에너지·문명 거시사"
    ],
    "curators": [
      "collison",
      "bezos",
      "musk"
    ],
    "reason": "아프리카 북소리부터 섀넌의 정보 이론과 양자 비트까지 정보가 우주와 문명의 기본 단위가 된 역사를 추적합니다.",
    "excerpt": "정보는 물질과 에너지를 조직하는 근본 원리다."
  },
  {
    "id": "kr-84",
    "title": "엔트로피",
    "author": "제레미 리프킨",
    "translator": "이창희",
    "publisher": "세종연구원",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.86,
    "shelves": [
      "science",
      "philosophy",
      "environment"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "musk"
    ],
    "reason": "열역학 제2법칙의 관점에서 에너지 소산과 산업 문명의 물질적 한계를 성찰하는 고전입니다.",
    "excerpt": "질서를 만드는 모든 과정은 주변 환경에 더 큰 무질서라는 비용을 청구한다."
  },
  {
    "id": "kr-85",
    "title": "사물의 뒷모습",
    "author": "마크 미오도닉",
    "translator": "윤신영",
    "publisher": "더퀘스트",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.19,
    "shelves": [
      "science",
      "engineering",
      "design"
    ],
    "keywords": [
      "현장 지식",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "musk",
      "fried"
    ],
    "reason": "강철·종이·콘크리트·실리콘 등 일상을 지탱하는 10가지 재료의 원자 구조와 엔지니어링 비밀을 파헤칩니다.",
    "excerpt": "우리가 당연하게 여기는 사물의 물성은 수천 년 재료공학의 집약체다."
  },
  {
    "id": "kr-86",
    "title": "엔지니어링의 역설 (성공은 실패를 통해 온다)",
    "author": "헨리 페트로스키",
    "translator": "이한음",
    "publisher": "지호",
    "year": 2008,
    "status": "절판/희귀",
    "priority": "일반",
    "goodreadsRating": 4.03,
    "shelves": [
      "engineering",
      "design",
      "history"
    ],
    "keywords": [
      "시스템 역설",
      "현장 지식",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "musk",
      "bezos",
      "taleb"
    ],
    "reason": "교량 붕괴와 구조적 결함 분석이 어떻게 더 안전한 공학 설계를 탄생시키는지 실증합니다.",
    "excerpt": "성공은 성공에서 배우는 것이 아니라 실패의 한계를 시험함으로써 얻어진다."
  },
  {
    "id": "kr-87",
    "title": "디자인의 디자인",
    "author": "하라 켄야",
    "translator": "민병걸",
    "publisher": "안그라픽스",
    "year": 2007,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.12,
    "shelves": [
      "design",
      "art",
      "philosophy"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "역발상·지적 독립성"
    ],
    "curators": [
      "fried",
      "collison"
    ],
    "reason": "화려한 장식이 아니라 본질을 비워내고 감각을 일깨우는 미니멀 설계 철학을 탐구합니다.",
    "excerpt": "디자인은 형태를 만드는 기술이 아니라 사물의 본질을 다시 묻는 태도다."
  },
  {
    "id": "kr-88",
    "title": "인간 중심 디자인 (디자인과 인간 심리)",
    "author": "도널드 노먼",
    "translator": "박경서",
    "publisher": "학지사",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.15,
    "shelves": [
      "design",
      "psychology",
      "technology"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식"
    ],
    "curators": [
      "fried",
      "collison",
      "bezos"
    ],
    "reason": "사용자의 실수는 인간 탓이 아니라 어포던스와 피드백을 놓친 잘못된 인터페이스 설계 탓임을 밝힙니다.",
    "excerpt": "좋은 디자인은 설명서가 필요 없고, 나쁜 디자인은 사용자에게 죄책감을 준다."
  },
  {
    "id": "kr-89",
    "title": "생각의 탄생",
    "author": "로버트 루트번스타인 · 미셸 루트번스타인",
    "translator": "박종성",
    "publisher": "에코의서재",
    "year": 2007,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.14,
    "shelves": [
      "creativity",
      "science",
      "art"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "적응적 설계·장인정신"
    ],
    "curators": [
      "munger",
      "musk",
      "naval"
    ],
    "reason": "관찰·형상화·추상화·유추 등 분야를 넘나드는 창조적 사상가들의 13가지 생각 도구를 집대성했습니다.",
    "excerpt": "지식은 분과별로 나뉘어 있지만, 통찰은 서로 다른 영역을 연결할 때 탄생한다."
  },
  {
    "id": "kr-90",
    "title": "인수분해 사고법 (슈퍼싱킹)",
    "author": "가브리엘 와인버그 · 로렌 맥캔",
    "translator": "박선령",
    "publisher": "비즈니스북스",
    "year": 2020,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.02,
    "shelves": [
      "mental-models",
      "psychology",
      "decision-making"
    ],
    "keywords": [
      "시스템 역설",
      "불확실성·확률"
    ],
    "curators": [
      "munger",
      "naval",
      "collison"
    ],
    "reason": "복잡한 문제를 꿰뚫어 보기 위해 즉시 꺼내 쓸 수 있는 300여 개의 핵심 멘탈모델을 체계화했습니다.",
    "excerpt": "멘탈모델은 세상을 더 정확하게 시뮬레이션하기 위한 사고의 지름길이다."
  },
  {
    "id": "kr-91",
    "title": "탁월한 사유의 시선",
    "author": "한병철",
    "translator": "김태환",
    "publisher": "문학과지성사",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 3.92,
    "shelves": [
      "philosophy",
      "sociology",
      "culture"
    ],
    "keywords": [
      "역발상·지적 독립성"
    ],
    "curators": [
      "naval",
      "fried"
    ],
    "reason": "과잉 정보와 피로 사회 속에서 깊은 사색과 관조의 힘을 회복해야 함을 성찰하는 철학 에세이입니다.",
    "excerpt": "깊은 사유는 멀티태스킹이 아니라 멈춤과 사색의 여백에서 나온다."
  },
  {
    "id": "kr-92",
    "title": "명상록",
    "author": "마르쿠스 아우렐리우스",
    "translator": "천병희",
    "publisher": "숲",
    "year": 2015,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.24,
    "shelves": [
      "philosophy",
      "classics",
      "stoicism"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "불확실성·확률"
    ],
    "curators": [
      "naval",
      "taleb",
      "munger"
    ],
    "reason": "통제할 수 없는 외부 사건과 타인의 평판에 흔들리지 않고 내면의 원칙을 지키는 스토아 철학의 정수입니다.",
    "excerpt": "외부의 일로 고통받는다면, 당신을 괴롭히는 것은 그 일 자체가 아니라 그것에 대한 당신의 판단이다."
  },
  {
    "id": "kr-93",
    "title": "인생의 짧음에 관하여",
    "author": "세네카",
    "translator": "천병희",
    "publisher": "숲",
    "year": 2012,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.27,
    "shelves": [
      "philosophy",
      "classics",
      "stoicism"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "인센티브"
    ],
    "curators": [
      "naval",
      "taleb"
    ],
    "reason": "타인의 인정을 쫓느라 유한한 시간을 낭비하지 않고 자기 삶의 주권을 되찾으라는 스토아 잠언집입니다.",
    "excerpt": "인생이 짧은 것이 아니라 우리가 인생을 낭비하기 때문에 짧아지는 것이다."
  },
  {
    "id": "kr-94",
    "title": "안티고네 / 소크라테스의 변명 (플라톤 전집)",
    "author": "플라톤",
    "translator": "천병희",
    "publisher": "숲",
    "year": 2017,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.21,
    "shelves": [
      "philosophy",
      "classics"
    ],
    "keywords": [
      "역발상·지적 독립성"
    ],
    "curators": [
      "naval",
      "munger"
    ],
    "reason": "당대의 통념과 권위에 맞서 무지의 지를 자각하고 스스로 질문하는 비판적 이성의 출발점입니다.",
    "excerpt": "성찰하지 않는 삶은 살 가치가 없다."
  },
  {
    "id": "kr-95",
    "title": "에세",
    "author": "미셸 드 몽테뉴",
    "translator": "손우성",
    "publisher": "동서문화사",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.18,
    "shelves": [
      "philosophy",
      "essays",
      "classics"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "현장 지식"
    ],
    "curators": [
      "taleb",
      "naval"
    ],
    "reason": "교조적 확신을 경계하고 ‘나는 무엇을 아는가?’라는 회의주의적 탐구로 인간 본성을 응시한 에세이의 원형입니다.",
    "excerpt": "세상에서 가장 큰 일은 자기 자신의 주인이 되는 법을 아는 것이다."
  },
  {
    "id": "kr-96",
    "title": "자유론",
    "author": "존 스튜어트 밀",
    "translator": "서병훈",
    "publisher": "책세상",
    "year": 2005,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.11,
    "shelves": [
      "philosophy",
      "politics",
      "classics"
    ],
    "keywords": [
      "역발상·지적 독립성",
      "인센티브"
    ],
    "curators": [
      "sowell",
      "naval",
      "munger"
    ],
    "reason": "다수의 횡포와 관습적 순응을 경계하고 소수의 이단적 의견이 진리 검증에 필수적임을 논증합니다.",
    "excerpt": "단 한 사람을 제외한 모든 인류가 같은 의견이라도, 인류에게 그 한 사람을 침묵시킬 권리는 없다."
  },
  {
    "id": "kr-97",
    "title": "역사의 연구",
    "author": "아놀드 토인비",
    "translator": "강기철",
    "publisher": "동서문화사",
    "year": 2016,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.03,
    "shelves": [
      "history",
      "philosophy",
      "civilization"
    ],
    "keywords": [
      "에너지·문명 거시사",
      "시스템 역설"
    ],
    "curators": [
      "morris",
      "munger"
    ],
    "reason": "문명의 흥망을 인종이나 환경 결정론이 아닌 ‘도전과 응전’이라는 창조적 소수의 역동성으로 해석합니다.",
    "excerpt": "문명은 안락함이 아니라 감당할 수 있는 수준의 가혹한 도전에 응전하며 성장한다."
  },
  {
    "id": "kr-98",
    "title": "로마인 이야기 1",
    "author": "시오노 나나미",
    "translator": "김석희",
    "publisher": "한길사",
    "year": 1995,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.15,
    "shelves": [
      "history",
      "politics",
      "strategy"
    ],
    "keywords": [
      "시스템 역설",
      "인센티브",
      "에너지·문명 거시사"
    ],
    "curators": [
      "munger",
      "morris",
      "collison"
    ],
    "reason": "패배자를 시민으로 통합하는 개방적 제도와 도로·법률 인프라가 천년 제국을 지탱한 원리를 그려냅니다.",
    "excerpt": "지력에서는 그리스인에게, 체력에서는 켈트인에게 뒤졌던 로마가 승리한 비결은 제도와 개방성이었다."
  },
  {
    "id": "kr-99",
    "title": "손자병법",
    "author": "손무",
    "translator": "김원중",
    "publisher": "글항아리",
    "year": 2013,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.26,
    "shelves": [
      "strategy",
      "philosophy",
      "classics"
    ],
    "keywords": [
      "현장 지식",
      "역발상·지적 독립성",
      "불확실성·확률"
    ],
    "curators": [
      "bezos",
      "munger",
      "musk"
    ],
    "reason": "싸우지 않고 이기는 형세 설계, 지형과 현장 정보의 장악, 비대칭 우위 확보를 다룬 전략의 원전입니다.",
    "excerpt": "승리하는 군대는 먼저 이길 조건을 만들어 놓고 싸우고, 패배하는 군대는 먼저 싸운 뒤에 승리를 구한다."
  },
  {
    "id": "kr-100",
    "title": "창의성을 지휘하라",
    "author": "에드 캣멀",
    "translator": "이경식",
    "publisher": "와이즈베리",
    "year": 2014,
    "status": "출간됨",
    "priority": "일반",
    "goodreadsRating": 4.25,
    "shelves": [
      "business",
      "creativity",
      "leadership"
    ],
    "keywords": [
      "적응적 설계·장인정신",
      "현장 지식",
      "시스템 역설"
    ],
    "curators": [
      "fried",
      "bezos",
      "collison"
    ],
    "reason": "픽사의 브레인트러스트와 솔직한 피드백 문화를 통해 실패를 숨기지 않고 걸작을 빚어내는 조직 설계를 보여줍니다.",
    "excerpt": "실패는 피해야 할 악이 아니라 새로운 것을 시도할 때 반드시 치러야 하는 수업료다."
  }
];

export const PRESETS = [
  {
    "label": "레버리지 · 인센티브 · 지적 독립성",
    "curators": [
      "naval",
      "munger",
      "sowell"
    ],
    "anchorIds": [
      "kr-10",
      "kr-4"
    ],
    "query": "인센티브와 독립성"
  },
  {
    "label": "물리 시스템 · 현장 엔지니어링",
    "curators": [
      "musk",
      "collison",
      "bezos"
    ],
    "anchorIds": [
      "kr-15",
      "kr-18"
    ],
    "query": "시스템과 현장 설계"
  },
  {
    "label": "비대칭 리스크 · 확률 · 문명 거시사",
    "curators": [
      "taleb",
      "morris",
      "silver"
    ],
    "anchorIds": [
      "kr-7",
      "kr-1"
    ],
    "query": "확률과 시스템 역설"
  }
];
