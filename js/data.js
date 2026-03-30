/* ============================================================
   BehaviorLens™  |  data.js  — 8-step scenario data
   Image URLs: newly generated cinematic 2.5D scenes
============================================================ */
window.BL = window.BL || {};

BL.IMAGES = [
  'https://www.genspark.ai/api/files/s/3o87aWJb?cache_control=3600',  // S1 기차역
  'https://www.genspark.ai/api/files/s/WCFg293K?cache_control=3600',  // S2 갈림길
  'https://www.genspark.ai/api/files/s/bcJU4Iq5?cache_control=3600',  // S3 버스놓침
  'https://www.genspark.ai/api/files/s/0Xw0WE2Y?cache_control=3600',  // S4 관광안내소
  'https://www.genspark.ai/api/files/s/xOzahbtp?cache_control=3600',  // S5 시장거리
  'https://www.genspark.ai/api/files/s/gX1WIk0L?cache_control=3600',  // S6 골목길 잃음
  'https://www.genspark.ai/api/files/s/DnajCwGD?cache_control=3600',  // S7 지하철역
  'https://www.genspark.ai/api/files/s/RLWj44yo?cache_control=3600',  // S8 호텔도착
];

BL.STEPS = [
  /* ── STEP 1 ── */
  {
    id: 1,
    icon: '🚉',
    title: '기차역 도착',
    deadline: '체크인 마감 20분 전',
    context: '위치 파악 시작',
    tag: 'Initial Observation',
    situation: '낯선 도시의 기차역 플랫폼을 빠져나왔다. 배낭을 메고 역 광장에 선 순간, 체크인까지 20분밖에 남지 않은 것을 알아챘다. 역 광장은 처음 보는 풍경이고, 어디에 뭐가 있는지 전혀 모른다. 가장 먼저 무엇을 할까?',
    hint: '역 내부에는 보통 안내 게시판, 정보 키오스크, 택시 승강장이 있습니다. 급할수록 먼저 전체 구조를 파악하는 것이 유효할 수 있습니다.',
    choices: [
      { id:'v1', icon:'🗺️', title:'역 안내 지도를 찾아 전체 구조 파악', desc:'안내판·키오스크 위치부터 확인', tag:'Visual', axis:'visual', social:0, plan:1 },
      { id:'a1', icon:'🔊', title:'안내 방송·표지판 소리에 집중해 출구 탐색', desc:'소리와 표지 기반 이동', tag:'Auditory', axis:'auditory', social:0, plan:0 },
      { id:'k1', icon:'🚶', title:'사람들이 나가는 방향으로 일단 따라 걷는다', desc:'직접 이동하며 상황 파악', tag:'Kinesthetic', axis:'kinesthetic', social:0, plan:0 },
      { id:'r1', icon:'📋', title:'출구 표지판 텍스트를 꼼꼼히 읽고 경로 정리', desc:'텍스트 분석 후 판단', tag:'Reading', axis:'reading', social:0, plan:2 },
      { id:'c1', icon:'💬', title:'근처 역 직원에게 출구 방향을 바로 묻는다', desc:'사람에게 직접 도움 요청', tag:'Cooperative', axis:'cooperative', social:2, plan:0 },
      { id:'i1', icon:'📱', title:'미리 저장해 둔 경로를 확인하며 독립적으로 이동', desc:'사전 준비 기반 자립 판단', tag:'Independent', axis:'independent', social:0, plan:3 },
    ]
  },
  /* ── STEP 2 ── */
  {
    id: 2,
    icon: '🛤️',
    title: '갈림길 탐색',
    deadline: '체크인 마감 16분 전',
    context: '경로 불확실',
    tag: 'Decision Branch',
    situation: '역 광장을 나오자 큰 사거리가 나타났다. 숙소 방향이라는 표지판이 두 방향에 각각 있고, 스마트폰 신호는 약하다. 왼쪽은 빠를 것 같은 골목 지름길, 오른쪽은 안전한 큰 도로다. 어떻게 방향을 정하겠는가?',
    hint: '골목은 빠르지만 길을 잃을 위험이 있고, 큰 길은 안전하지만 더 걸립니다. 이 선택이 당신의 리스크 수용 성향을 보여줍니다.',
    choices: [
      { id:'n2', icon:'⚡', title:'직감으로 더 빠를 것 같은 골목을 선택한다', desc:'직관적 판단, 리스크 감수', tag:'Intuitive', axis:'intuitive', social:0, plan:0 },
      { id:'s2', icon:'🔍', title:'두 경로 표지판과 지형을 꼼꼼히 비교 분석', desc:'감각적 정보 수집 후 판단', tag:'Sensing', axis:'sensing', social:0, plan:1 },
      { id:'g2', icon:'🌐', title:'도시 전체 방향 감각으로 목적지 위치를 추론', desc:'전체 구조에서 위치 파악', tag:'Global', axis:'global', social:0, plan:1 },
      { id:'l2', icon:'📋', title:'체크인 주소와 현재 위치를 단계적으로 대조', desc:'순서대로 정보 매핑', tag:'Linear', axis:'linear', social:0, plan:3 },
      { id:'c2', icon:'🙋', title:'지나가는 사람에게 더 빠른 길을 물어본다', desc:'사회적 도움 요청', tag:'Cooperative', axis:'cooperative', social:2, plan:0 },
    ]
  },
  /* ── STEP 3 ── */
  {
    id: 3,
    icon: '🚌',
    title: '버스를 놓치다',
    deadline: '체크인 마감 13분 전',
    context: '계획 틀어짐',
    tag: 'Disruption Response',
    situation: '표지판대로 버스 정류장에 도착했는데, 숙소 방향 버스가 방금 출발했다. 다음 버스는 12분 후이고 체크인 마감은 13분 후다. 택시가 한 대 보이고, 지도 앱이 겨우 열렸다. 어떻게 대처하겠는가?',
    hint: '예상치 못한 상황에서 당신이 얼마나 빠르게 플랜B를 세우는지, 그리고 어떤 방법을 선호하는지가 드러납니다.',
    choices: [
      { id:'t3', icon:'🚕', title:'즉시 택시를 잡아 바로 숙소로 향한다', desc:'비용보다 시간 우선, 즉흥 대응', tag:'Active', axis:'active', social:1, plan:0 },
      { id:'m3', icon:'📱', title:'지도 앱으로 도보 경로 소요 시간을 분석 후 결정', desc:'데이터 기반 비교 판단', tag:'Reflective', axis:'reflective', social:0, plan:2 },
      { id:'w3', icon:'🚶', title:'걸어서 갈 수 있는지 거리 감각으로 가늠하며 출발', desc:'몸으로 직접 탐색', tag:'Kinesthetic', axis:'kinesthetic', social:0, plan:0 },
      { id:'h3', icon:'📞', title:'숙소에 연락해 체크인 시간 연장을 협의한다', desc:'협력적 해결 모색', tag:'Cooperative', axis:'cooperative', social:3, plan:1 },
      { id:'j3', icon:'⏳', title:'12분 후 버스를 기다리며 원래 계획을 유지', desc:'계획 고수, 변경 최소화', tag:'Judging', axis:'judging', social:0, plan:3 },
    ]
  },
  /* ── STEP 4 ── */
  {
    id: 4,
    icon: 'ℹ️',
    title: '관광안내소 발견',
    deadline: '체크인 마감 10분 전',
    context: '새로운 단서 발견',
    tag: 'Information Strategy',
    situation: '걷다 보니 관광안내소 건물이 보인다. 직원이 있고 지도도 비치되어 있어 보인다. 하지만 들어가면 시간이 걸릴 수 있다. 지금 어떻게 하겠는가?',
    hint: '정보를 수집하는 데 얼마나 적극적인지, 그리고 어떤 방식으로 정보를 얻으려 하는지가 이 선택에서 드러납니다.',
    choices: [
      { id:'a4', icon:'🏃', title:'안내소를 그냥 지나쳐 계속 빠르게 걷는다', desc:'시간 절약 우선, 독립적 판단', tag:'Active', axis:'active', social:0, plan:0 },
      { id:'b4', icon:'🗺️', title:'안내소 외벽의 지도만 빠르게 확인하고 나온다', desc:'시각 정보만 취하는 효율 탐색', tag:'Visual', axis:'visual', social:0, plan:1 },
      { id:'c4', icon:'💬', title:'안내소에 들어가 직원에게 최단 경로를 물어본다', desc:'전문가 도움 적극 활용', tag:'Cooperative', axis:'cooperative', social:2, plan:1 },
      { id:'d4', icon:'📄', title:'브로슈어와 안내문을 집어 들고 읽으며 경로 파악', desc:'텍스트 정보 수집 후 자립 판단', tag:'Reading', axis:'reading', social:0, plan:2 },
      { id:'e4', icon:'📱', title:'안내소 앞에 서서 스마트폰으로 재검색한다', desc:'디지털 도구를 우선 활용', tag:'Independent', axis:'independent', social:0, plan:2 },
    ]
  },
  /* ── STEP 5 ── */
  {
    id: 5,
    icon: '🛒',
    title: '시장 골목 진입',
    deadline: '체크인 마감 8분 전',
    context: '복잡한 환경',
    tag: 'Environment Adaptation',
    situation: '지름길로 들어섰더니 활기찬 시장 골목이 나타났다. 사람들이 많고 시끄럽다. 숙소가 이 골목 안 어딘가에 있다고 지도는 표시하지만 정확히 어느 방향인지 모른다. 어떻게 찾겠는가?',
    hint: '복잡하고 정보가 많은 환경에서 당신이 어떤 감각 채널에 의존하는지가 나타납니다.',
    choices: [
      { id:'v5', icon:'👁️', title:'주변 간판과 건물 외관을 눈으로 훑으며 숙소 찾기', desc:'시각 단서 기반 탐색', tag:'Visual', axis:'visual', social:0, plan:0 },
      { id:'a5', icon:'👂', title:'"호텔" "숙소" 등 단어가 들리는지 소리에 집중', desc:'청각 단서 활용', tag:'Auditory', axis:'auditory', social:0, plan:0 },
      { id:'k5', icon:'🚶', title:'골목 안을 직접 돌아다니며 감각으로 방향 탐색', desc:'체험적 공간 탐색', tag:'Kinesthetic', axis:'kinesthetic', social:0, plan:0 },
      { id:'c5', icon:'🤝', title:'가게 주인 또는 행인에게 숙소 이름을 보여주며 묻기', desc:'현지 도움 활용', tag:'Cooperative', axis:'cooperative', social:2, plan:0 },
      { id:'i5', icon:'🔇', title:'조용한 곳을 찾아 스마트폰 GPS를 켜고 확인', desc:'독립적 디지털 탐색', tag:'Independent', axis:'independent', social:0, plan:2 },
    ]
  },
  /* ── STEP 6 ── */
  {
    id: 6,
    icon: '😰',
    title: '골목에서 길을 잃다',
    deadline: '체크인 마감 5분 전',
    context: '긴급 상황',
    tag: 'Crisis Recovery',
    situation: '시장 골목 깊숙이 들어왔다가 방향 감각을 잃어버렸다. 숙소까지 300m 이내라지만 어느 방향인지 모른다. 배터리는 30%고, 낯선 간판만 가득하다. 이제 어떻게 하겠는가?',
    hint: '위기 상황에서의 판단이 가장 본능적인 성향을 드러냅니다. 독립적으로 해결하려는지, 도움을 요청하는지 주목하세요.',
    choices: [
      { id:'g6', icon:'🏙️', title:'높은 건물·랜드마크를 시각 기준으로 방향을 잡는다', desc:'전체 구조에서 위치 추론', tag:'Global/Visual', axis:'global', social:0, plan:0 },
      { id:'r6', icon:'🪧', title:'골목 주소판과 간판을 하나씩 읽으며 방향 찾기', desc:'텍스트 단서 순차 분석', tag:'Reading/Linear', axis:'reading', social:0, plan:1 },
      { id:'c6', icon:'💬', title:'가게 직원이나 주민에게 즉시 도움을 요청한다', desc:'빠른 사회적 해결', tag:'Cooperative', axis:'cooperative', social:3, plan:0 },
      { id:'i6', icon:'📡', title:'배터리를 아껴 GPS만 켜고 조용히 경로 확인', desc:'최소 도구 독립 활용', tag:'Independent', axis:'independent', social:0, plan:2 },
      { id:'k6', icon:'🧭', title:'골목을 직접 탐색하며 감각으로 방향 찾기', desc:'체험적 공간 탐색', tag:'Kinesthetic', axis:'kinesthetic', social:0, plan:0 },
    ]
  },
  /* ── STEP 7 ── */
  {
    id: 7,
    icon: '🚇',
    title: '지하철역 발견',
    deadline: '체크인 마감 3분 전',
    context: '마지막 선택',
    tag: 'Final Decision',
    situation: '골목을 빠져나오니 지하철역 입구가 보였다. 지하철을 타면 빠를 수 있지만 숙소가 지하철역에서 얼마나 떨어진지 모른다. 지금 이 순간, 어떻게 결정하겠는가?',
    hint: '마지막 관문에서 당신이 확실하지 않은 옵션에 베팅하는지, 아니면 알고 있는 방법을 고수하는지가 나타납니다.',
    choices: [
      { id:'p7', icon:'⚡', title:'일단 지하철을 타고 빠르게 한 정거장 이동', desc:'즉흥적·행동 우선', tag:'Perceiving', axis:'perceiving', social:0, plan:0 },
      { id:'j7', icon:'🔎', title:'지하철 노선도를 확인한 뒤 탈지 말지 결정', desc:'정보 확인 후 계획 수립', tag:'Judging', axis:'judging', social:0, plan:3 },
      { id:'t7', icon:'🚕', title:'지하철 대신 지나가는 택시를 바로 잡는다', desc:'즉각 대안 실행', tag:'Active', axis:'active', social:1, plan:0 },
      { id:'c7', icon:'👷', title:'지하철 직원에게 숙소 주소를 보여주고 방법을 묻는다', desc:'전문가 도움 요청', tag:'Cooperative', axis:'cooperative', social:2, plan:1 },
      { id:'r7', icon:'🗺️', title:'지하철역 벽면 지도로 숙소 방향을 직접 파악', desc:'독립적 시각 탐색', tag:'Visual', axis:'visual', social:0, plan:2 },
    ]
  },
  /* ── STEP 8 ── */
  {
    id: 8,
    icon: '🏨',
    title: '숙소에 도착',
    deadline: '체크인 완료!',
    context: '목표 달성',
    tag: 'Reflection',
    situation: '드디어 숙소 앞에 도착했다. 프런트 직원이 반갑게 맞이한다. 체크인을 마치며 돌아보니, 이 여정에서 가장 자연스럽게 했던 행동은 무엇이었을까? 당신의 진짜 탐색 방식은?',
    hint: '이 마지막 성찰이 결과 리포트의 정확도를 높입니다. 가장 솔직한 선택을 해주세요.',
    choices: [
      { id:'vr', icon:'👁️', title:'시각 단서 — 지도·표지판·랜드마크를 주로 활용했다', desc:'시각 기반 공간 탐색이 자연스러웠다', tag:'Visual', axis:'visual', social:0, plan:0 },
      { id:'cr', icon:'🤝', title:'사람 도움 — 묻고 협력하는 것이 가장 편했다', desc:'관계 기반 협력이 주 전략이었다', tag:'Cooperative', axis:'cooperative', social:3, plan:0 },
      { id:'pr', icon:'📋', title:'계획과 데이터 — 정보를 먼저 확인하고 움직였다', desc:'구조화된 정보 탐색 선호', tag:'Planning', axis:'judging', social:0, plan:3 },
      { id:'ar', icon:'⚡', title:'즉흥 대응 — 상황에 따라 유연하게 바꿨다', desc:'적응적 전환이 자연스러웠다', tag:'Adaptive', axis:'perceiving', social:0, plan:0 },
      { id:'kr', icon:'🚶', title:'직접 탐색 — 걷고 확인하며 몸으로 익혔다', desc:'체험적 탐색이 가장 편했다', tag:'Kinesthetic', axis:'kinesthetic', social:0, plan:0 },
    ]
  }
];

BL.RESULT_TYPES = [
  {
    id:'intuitive-strategist', name:'직관형 전략가',
    desc:'빠른 판단력과 전체적 사고로 창의적으로 문제를 해결합니다.',
    cond: s => s.intuitive > 0 && s.global > 0,
    insights:['처음 접하는 상황에서 빠르게 핵심을 파악하는 직관력을 보유하고 있습니다. 전체 구조를 시각적으로 이해한 뒤, 빠른 결론으로 이동하는 패턴이 나타납니다.','탐색 시 텍스트 기반 정보보다 공간적·시각적 단서를 선호합니다. 지도·랜드마크·방향감각을 자연스럽게 활용합니다.','계획보다 상황에 따른 즉흥적 전환이 편합니다. 플랜B를 빠르게 수립하는 적응 능력이 뛰어납니다.'],
    reco:[{icon:'🎯',title:'목표 기반 학습',text:'명확한 목표 중심의 프로젝트 학습이 효과적입니다.'},{icon:'🌐',title:'개념 맵 활용',text:'아이디어를 시각화하는 마인드맵이 잘 맞습니다.'},{icon:'⚡',title:'즉각 피드백',text:'즉각적인 결과가 나오는 환경에서 성과가 극대화됩니다.'}]
  },
  {
    id:'systematic-designer', name:'체계형 설계자',
    desc:'단계적이고 구조화된 방식으로 정확하게 문제를 해결합니다.',
    cond: s => s.linear > 0 && s.sensing > 0,
    insights:['정보를 순차적으로 처리하고 단계별로 검증하는 방식을 선호합니다.','텍스트와 데이터 기반의 의사결정이 자연스럽습니다.','계획을 수립하고 실행하는 것을 선호합니다. 예상치 못한 상황에서도 새 구조를 빠르게 만드는 능력이 강점입니다.'],
    reco:[{icon:'📋',title:'구조화 학습',text:'단계별 목표가 있는 학습에 강합니다.'},{icon:'📊',title:'데이터 시각화',text:'차트, 표, 순서도를 통해 정보를 구조화하면 이해가 빠릅니다.'},{icon:'⏰',title:'계획 기반 실행',text:'타임라인과 체크리스트 방식이 잘 맞습니다.'}]
  },
  {
    id:'collaborative-explorer', name:'소통형 탐험가',
    desc:'사람과의 소통을 통해 문제를 해결하고 새로운 환경에 적응합니다.',
    cond: s => s.cooperative >= 3,
    insights:['낯선 환경에서 사람에게 먼저 다가가는 것이 자연스럽습니다.','협력을 통해 효율적인 해결책을 찾는 경향이 있습니다.','독립적 탐색보다 공동 탐색에서 더 높은 에너지를 발휘합니다.'],
    reco:[{icon:'🤝',title:'그룹 학습',text:'스터디 그룹, 페어 러닝이 효과적입니다.'},{icon:'💬',title:'토론 학습',text:'강의보다 토론, 발표, 사례 공유가 잘 맞습니다.'},{icon:'🌐',title:'네트워크 활용',text:'다양한 사람과의 교류로 지식을 확장하세요.'}]
  },
  {
    id:'independent-analyst', name:'독립형 분석가',
    desc:'스스로 정보를 수집하고 독립적으로 판단하는 능력이 뛰어납니다.',
    cond: s => s.independent > 0 && s.reflective > 0,
    insights:['외부 의존 없이 스스로 문제를 해결하려는 경향이 강합니다.','행동 전에 충분히 생각하고 분석하는 편입니다.','독립적인 환경에서 집중도가 높아집니다.'],
    reco:[{icon:'📚',title:'자기 주도 학습',text:'자신만의 학습 속도와 방식으로 깊이 탐구합니다.'},{icon:'🔬',title:'탐구 기반 학습',text:'스스로 가설을 세우고 검증하는 탐구형이 맞습니다.'},{icon:'🧘',title:'집중 환경',text:'방해 없는 집중 환경에서 최고의 성과를 냅니다.'}]
  },
  {
    id:'kinesthetic-actor', name:'체험형 행동가',
    desc:'직접 해보고 느끼면서 가장 빠르게 배우고 적응합니다.',
    cond: s => s.kinesthetic >= 2,
    insights:['생각보다 행동이 먼저인 경향이 있습니다.','텍스트나 지도보다 몸으로 익힌 경험이 더 잘 기억됩니다.','실패를 두려워하지 않고 바로 시도하는 적극성이 강점입니다.'],
    reco:[{icon:'🏃',title:'실습 중심',text:'이론보다 실험, 체험, 프로토타이핑이 효과적입니다.'},{icon:'🎮',title:'게임화 학습',text:'시뮬레이션처럼 직접 조작할 수 있는 환경이 좋습니다.'},{icon:'🔄',title:'빠른 반복',text:'짧은 시행착오를 반복하며 빠르게 개선합니다.'}]
  },
  {
    id:'reflective-observer', name:'성찰형 관찰자',
    desc:'깊은 관찰과 성찰을 통해 핵심을 파악하고 신중하게 행동합니다.',
    cond: s => s.reflective > 0 && s.sensing > 0,
    insights:['충분히 관찰하고 이해한 뒤 행동하는 경향이 강합니다.','놓치기 쉬운 세부 단서를 잘 포착합니다.','혼자 생각하고 정리하는 시간이 의사결정에 중요합니다.'],
    reco:[{icon:'📓',title:'저널링',text:'생각과 관찰을 기록하며 통찰을 쌓는 학습이 효과적입니다.'},{icon:'🎯',title:'사례 분석',text:'구체적인 사례를 깊이 분석하는 방식이 강점입니다.'},{icon:'⏸️',title:'처리 시간',text:'충분히 생각할 시간이 있는 환경이 좋습니다.'}]
  },
  {
    id:'global-thinker', name:'전체형 사고가',
    desc:'큰 그림을 먼저 파악하고 전체 구조에서 문제를 해결합니다.',
    cond: s => s.global >= 2,
    insights:['세부보다 전체 구조를 먼저 파악하려는 성향이 강합니다.','전체 맥락을 이해한 뒤 세부로 들어가는 방식을 선호합니다.','개념과 패턴 인식이 빠릅니다.'],
    reco:[{icon:'🗺️',title:'개념 중심',text:'핵심 원리와 구조를 먼저 이해한 뒤 세부로 들어갑니다.'},{icon:'🕸️',title:'연결 사고',text:'다양한 분야를 연결하는 통합적 사고 훈련이 효과적입니다.'},{icon:'📐',title:'프레임워크',text:'큰 그림을 구조화하는 프레임워크를 활용하세요.'}]
  },
  {
    id:'balanced-adapter', name:'균형형 적응가',
    desc:'다양한 접근 방식을 유연하게 활용하며 상황에 맞게 적응합니다.',
    cond: () => true,
    insights:['특정 방식에 치우치지 않고 상황에 맞게 전략을 전환하는 유연성이 돋보입니다.','시각, 체험, 텍스트, 사회적 단서를 골고루 활용하는 균형 있는 탐색 패턴이 나타납니다.','한 가지 방법에 고집하지 않고 최적 전략을 선택합니다.'],
    reco:[{icon:'🎨',title:'혼합 학습',text:'다양한 형태의 학습 자료와 방식을 실험하세요.'},{icon:'🔄',title:'전략 검토',text:'학습 전략을 주기적으로 점검하고 조정하세요.'},{icon:'💡',title:'강점 심화',text:'여러 강점 중 가장 에너지가 나는 방향을 깊이 탐구하세요.'}]
  }
];

BL.AXES = [
  { key:'visual',      opp:'auditory',    lbl:'시각형 V',    rlbl:'청각형 A' },
  { key:'kinesthetic', opp:'reading',     lbl:'체험형 K',    rlbl:'읽기쓰기 R' },
  { key:'independent', opp:'cooperative', lbl:'독립형 I',    rlbl:'협력형 C' },
  { key:'intuitive',   opp:'sensing',     lbl:'직관형 N',    rlbl:'감각형 S' },
  { key:'global',      opp:'linear',      lbl:'전체형 G',    rlbl:'순차형 L' },
  { key:'active',      opp:'reflective',  lbl:'활동형 T',    rlbl:'성찰형 F' },
  { key:'judging',     opp:'perceiving',  lbl:'계획형 J',    rlbl:'즉흥형 P' },
];
