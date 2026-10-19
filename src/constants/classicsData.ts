import { ClassicBook } from '@/types/book';

export const CLASSIC_BOOKS: ClassicBook[] = [
  {
    id: 'analects-of-confucius',
    title: '논어 (論語)',
    originalTitle: '論語',
    author: '공자 (孔子)',
    era: '기원전 5세기 (춘추시대)',
    year: -479,
    region: 'east',
    category: 'philosophy',
    difficulty: 'beginner',
    pageCount: 320,
    tagline: '사람다움(仁)과 배움의 본질을 묻는 동양 사상의 원천',
    summary:
      '공자와 그 제자들의 대화를 기록한 책으로, 인(仁)을 바탕으로 한 인격 수양과 올바른 인간관계, 배움의 기쁨을 일깨워줍니다.',
    whyRead:
      'AI가 지식을 대신 쏟아내는 시대에, "안다는 것"과 "인간답게 행동한다는 것"이 무엇인지 근본적인 기준을 세워줍니다.',
    keyQuestions: [
      '진정으로 배운다는 것은 어떤 기쁨을 주는가?',
      '타인을 배려하는 마음(仁)은 어떻게 실천되는가?',
      '남이 나를 알아주지 않아도 노여워하지 않는 내면의 힘은 어디서 오는가?',
    ],
    representativeQuote:
      '배우고 때때로 익히면 또한 기쁘지 아니한가. (學而時習之 不亦說乎)',
  },
  {
    id: 'plato-apology',
    title: '소크라테스의 변명',
    originalTitle: 'Apologia',
    author: '플라톤',
    era: '기원전 399년 (고대 그리스)',
    year: -399,
    region: 'west',
    category: 'philosophy',
    difficulty: 'beginner',
    pageCount: 120,
    tagline: '검토되지 않은 삶은 살 가치가 없다',
    summary:
      '아테네 법정에 선 소크라테스가 사형 선고를 앞두고 자신의 철학적 신념과 진리를 추구하는 삶을 당당히 증명하는 변론록입니다.',
    whyRead:
      '다수의 의견이나 세상의 권위에 휩쓸리지 않고, 스스로 사유하며 자신의 무지를 인정하는 지적 용기를 배울 수 있습니다.',
    keyQuestions: [
      '나는 내가 정말로 알고 있다고 착각하고 있는 것은 없는가?',
      '옳다고 믿는 신념을 위해 죽음 앞에서도 당당할 수 있는가?',
      '진정한 지혜는 어디서 시작되는가?',
    ],
    representativeQuote:
      '반성하지 않는 삶은 살 가치가 없다. (The unexamined life is not worth living)',
  },
  {
    id: 'laozi-daodejing',
    title: '도덕경 (道德經)',
    originalTitle: '道德經',
    author: '노자 (老子)',
    era: '기원전 4세기 (전국시대)',
    year: -350,
    region: 'east',
    category: 'philosophy',
    difficulty: 'intermediate',
    pageCount: 180,
    tagline: '가장 훌륭한 덕은 물과 같다 (上善若水)',
    summary:
      '인위적인 욕망과 제도를 내려놓고, 자연의 순리에 순응하는 무위자연(無爲自然)의 도를 81편의 함축적인 시로 전합니다.',
    whyRead:
      '끝없는 경쟁과 번아웃에 시달리는 현대인에게 덜어냄과 유연함의 미학, 비움으로써 채워지는 지혜를 선사합니다.',
    keyQuestions: [
      '억지로 무언가를 통제하려다 도리어 망치고 있는 일은 없는가?',
      '가장 낮은 곳으로 흐르며 만물을 이롭게 하는 물의 유연함을 어떻게 닮을 것인가?',
    ],
    representativeQuote:
      '가장 좋은 덕은 물과 같다. 물은 만물을 이롭게 하면서도 다투지 않는다.',
  },
  {
    id: 'marcus-meditations',
    title: '명상록 (Meditations)',
    originalTitle: 'Τὰ εἰς ἑαυτόν',
    author: '마르쿠스 아우렐리우스',
    era: '서기 170~180년 (로마 제정)',
    year: 175,
    region: 'west',
    category: 'philosophy',
    difficulty: 'beginner',
    pageCount: 260,
    tagline: '전쟁터에서 황제가 자신에게 쓴 엄격하고 고결한 내면의 일기',
    summary:
      '로마 제국의 5현제 중 마지막 황제였던 아우렐리우스가 전쟁과 전염병의 위기 속에서 자신을 다잡기 위해 쓴 스토아 철학의 정수입니다.',
    whyRead:
      '내가 통제할 수 있는 것(내 마음, 태도)과 통제할 수 없는 것(외부 사건, 타인의 평가)을 구분하여 흔들리지 않는 평정심을 줍니다.',
    keyQuestions: [
      '오늘 마주친 불쾌한 사람과 사건 앞에서 나는 내 마음의 평화를 지켰는가?',
      '지금 당장 죽을 수도 있다는 사실이 나의 오늘 하루를 어떻게 바꿀 것인가?',
    ],
    representativeQuote:
      '외부의 일로 고통받는다면 그것은 그 일 때문이 아니라 네가 그것에 부여한 판단 때문이다.',
  },
  {
    id: 'machiavelli-the-prince',
    title: '군주론 (The Prince)',
    originalTitle: 'Il Principe',
    author: '니콜로 마키아벨리',
    era: '1513년 (르네상스)',
    year: 1513,
    region: 'west',
    category: 'history',
    difficulty: 'intermediate',
    pageCount: 210,
    tagline: '이상주의의 환상을 벗겨낸 권력과 인간 본성의 냉혹한 해부학',
    summary:
      '분열된 이탈리아를 통일할 강력한 지도자상을 제시하며, 인간의 본성과 권력의 실체를 날카로운 현실주의적 시각으로 분석한 고전입니다.',
    whyRead:
      '세상을 있는 그대로(현실) 직시하는 법과 조직과 사회 속에서 인간의 본성이 어떻게 작동하는지 꿰뚫어 보는 통찰을 제공합니다.',
    keyQuestions: [
      '선한 의도가 언제나 선한 결과를 가져오는가?',
      '위기 상황에서 리더에게 필요한 지혜와 결단력은 무엇인가?',
    ],
    representativeQuote:
      '운명의 여신은 여성이므로, 그녀를 굴복시키려면 과감하게 다루어야 한다.',
  },
  {
    id: 'zhuangzi',
    title: '장자 (莊子)',
    originalTitle: '莊子',
    author: '장자 (莊周)',
    era: '기원전 3세기 (전국시대)',
    year: -286,
    region: 'east',
    category: 'philosophy',
    difficulty: 'intermediate',
    pageCount: 380,
    tagline: '편견의 그물을 찢고 광대한 자유의 세계로 날아오르다',
    summary:
      '호접지몽(胡蝶之夢)과 붕새의 비유 등 기발한 우화를 통해 인간이 만든 좁은 잣대(시비, 분별)를 깨뜨리고 무한한 자유(逍遙遊)를 노래합니다.',
    whyRead:
      '정해진 성공 방정식과 사회적 편견에서 벗어나, 나만의 고유한 본성을 꽃피우는 진정한 자유를 가르쳐줍니다.',
    keyQuestions: [
      '내가 옳다고 믿는 기준이 사실은 좁은 우물 안의 시야는 아닐까?',
      '쓸모없어 보이는 것의 위대한 쓸모(無用之用)를 발견할 수 있는가?',
    ],
    representativeQuote:
      '메뚜기는 가을을 알지 못하고, 우물 안 개구리는 바다를 알지 못한다.',
  },
  {
    id: 'descartes-discourse',
    title: '방법서설',
    originalTitle: 'Discours de la méthode',
    author: '르네 데카르트',
    era: '1637년 (근대)',
    year: 1637,
    region: 'west',
    category: 'philosophy',
    difficulty: 'intermediate',
    pageCount: 150,
    tagline: '나는 생각한다, 고로 존재한다 (Cogito, ergo sum)',
    summary:
      '모든 의심할 수 있는 것을 의심한 끝에 도달한 가장 확실한 제1원리, 사유하는 자아의 발견을 통해 근대 철학과 과학의 문을 연 작품입니다.',
    whyRead:
      '정보가 범람하는 시대에 맹목적인 믿음을 버리고 비판적으로 사유하며 논리적으로 문제를 해결하는 방법론을 배웁니다.',
    keyQuestions: [
      '내가 의심할 수 없는 가장 확실한 진리는 무엇인가?',
      '어려운 문제를 작은 단위로 쪼개어 해결하는 습관을 지니고 있는가?',
    ],
    representativeQuote:
      '나는 생각한다, 그러므로 나는 존재한다.',
  },
  {
    id: 'kafka-metamorphosis',
    title: '변신 (The Metamorphosis)',
    originalTitle: 'Die Verwandlung',
    author: '프란츠 카프카',
    era: '1915년 (20세기 초)',
    year: 1915,
    region: 'west',
    category: 'literature',
    difficulty: 'beginner',
    pageCount: 110,
    tagline: '어느 날 아침 거대한 벌레로 변해버린 한 남자의 실존적 비극',
    summary:
      '가족을 부양하던 그레고르 잠자가 벌레로 변하면서 벌어지는 가족과 사회의 차가운 시선을 통해, 현대인의 소외와 조건부 사랑의 실체를 고발합니다.',
    whyRead:
      '가족과 조직에서 나의 쓸모와 존재 가치는 어디서 오는지, 도구로 전락한 현대 인간의 소외 문제를 뼈아프게 직시하게 합니다.',
    keyQuestions: [
      '내가 사회적 기능이나 돈을 벌지 못해도 나를 진정으로 사랑해 줄 사람은 누구인가?',
      '나는 타인을 그의 존재 자체로 대하고 있는가, 아니면 그의 쓸모로 대하고 있는가?',
    ],
    representativeQuote:
      '어느 날 아침 불안한 꿈에서 깨어났을 때, 그는 자신이 침대 속에서 한 마리의 흉측한 벌레로 변해 있는 것을 발견했다.',
  },
];
