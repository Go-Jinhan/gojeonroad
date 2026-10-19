# AI_GUIDE: 고전 로드맵 및 데이터 모델

> '고전로드' 앱의 핵심 콘텐츠인 고전 인문학 로드맵과 도서 메타데이터 스키마 명세서

---

## 📚 1. 도서 데이터 모델 (TypeScript Type)

모든 고전 도서는 `src/types/book.ts`에 정의된 타입을 따르며, 초기 MVP에서는 `src/constants/classicsData.ts`에 정적 데이터셋으로 관리합니다.

```typescript
export type Region = 'east' | 'west'; // 동양 / 서양
export type Category = 'philosophy' | 'literature' | 'history' | 'science'; // 철학, 문학, 역사, 과학/수학
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'; // 입문, 중급, 심화

export interface ClassicBook {
  id: string;                    // 고유 ID (예: 'plato-apology', 'analects-of-confucius')
  title: string;                 // 책 제목 (예: "소크라테스의 변명", "논어")
  originalTitle?: string;        // 원제 (예: "Apologia", "論語")
  author: string;                // 저자 (예: "플라톤", "공자")
  era: string;                   // 시대 (예: "기원전 4세기", "고대 그리스", "춘추시대")
  year: number;                  // 연도 정렬용 (기원전은 음수, 예: -399)
  region: Region;                // 동양 / 서양
  category: Category;            // 분야
  difficulty: Difficulty;        // 난이도
  pageCount: number;             // 대략적인 쪽수
  coverImageUrl?: string;        // 표지 이미지 URL (또는 로컬 애셋)
  
  // 큐레이션 핵심 설명
  tagline: string;               // 한 줄 요약 (예: "인간답게 살기 위한 위대한 지혜의 출발점")
  summary: string;               // 2~3줄 줄거리 및 배경 설명
  whyRead: string;               // 💡 왜 지금 이 책을 읽어야 하는가? (현대적 의의)
  keyQuestions: string[];        // ❓ 사유를 이끄는 핵심 질문 (독서 중/후 생각해 볼 거리)
  representativeQuote: string;   // 💬 대표 명언 한 줄
}
```

---

## 🗺️ 2. 로드맵 큐레이션 분류 기준

### (1) 동양 고전 로드맵 (Eastern Classics)
- **추천 순서**:
  1. **춘추전국시대 철학**: 공자 《논어》 ➡️ 노자 《도덕경》 ➡️ 장자 《장자》 ➡️ 맹자 《맹자》
  2. **역사/전략**: 사마천 《사기열전》 ➡️ 손무 《손자병법》
  3. **동양 문학**: 두보/이백 시선 ➡️ 나관중 《삼국지연의》

### (2) 서양 고전 로드맵 (Western Classics)
- **추천 순서**:
  1. **고대 그리스 (철학/서사시)**: 호메로스 《일리아스/오디세이아》 ➡️ 플라톤 《소크라테스의 변명/국가》 ➡️ 아리스토텔레스 《니코마코스 윤리학》
  2. **로마 제정/스토아 철학**: 마르쿠스 아우렐리우스 《명상록》 ➡️ 세네카 《인생론》
  3. **르네상스 ~ 근대**: 마키아벨리 《군주론》 ➡️ 셰익스피어 4대 비극 ➡️ 데카르트 《성찰》
  4. **현대 문학/철학**: 도스토옙스키 《죄와 벌》 ➡️ 니체 《차라투스트라는 이렇게 말했다》 ➡️ 카뮈 《이방인》

### (3) 수준별 로드맵 (Difficulty)
- **입문 (청소년/초심자 추천)**:
  - 분량이 적고 대화체/에세이 형태인 작품: 《소크라테스의 변명》, 《명상록》, 《논어》, 《어린 왕자》, 《변신》
- **중급 (사유 확장)**:
  - 문맥과 시대적 배경 이해가 필요한 작품: 《군주론》, 《도덕경》, 《이방인》, 《국가》
- **심화 (완전한 지적 도전)**:
  - 깊은 인내심과 텍스트 분석이 필요한 대작: 《일리아스》, 《죄와 벌》, 《차라투스트라는 이렇게 말했다》

---

## 🔍 3. 화면 내 로드맵 표현 방식 (UI/UX)

1. **타임라인/노드 형태 (Timeline Node)**:
   - 세로 스크롤 방식의 시대순 타임라인으로 각 책이 노드(Node) 형태로 이어집니다.
   - 완독한 책은 엠블럼이 채워지고, 현재 읽고 있는 책은 하이라이트 애니메이션이 표시됩니다.
2. **필터링 탭**:
   - 상단 세그먼트 컨트롤: `전체` | `서양 고전` | `동양 고전`
   - 분야 필터 칩: `철학`, `문학`, `역사`
3. **도서 카드 인터랙션**:
   - 노드 클릭 시 간단한 요약 바텀시트(Bottom Sheet)가 뜨고, "상세 보기"를 누르면 `src/app/book/[id].tsx`로 이동합니다.
