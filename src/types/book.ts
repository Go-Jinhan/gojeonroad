export type Region = 'east' | 'west'; // 동양 / 서양
export type Category = 'philosophy' | 'literature' | 'history' | 'science'; // 철학, 문학, 역사, 과학/수학
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'; // 입문, 중급, 심화

export interface ClassicBook {
  id: string;                    // 고유 ID
  title: string;                 // 책 제목
  originalTitle?: string;        // 원제
  author: string;                // 저자
  era: string;                   // 시대
  year: number;                  // 연도 정렬용 (기원전은 음수)
  region: Region;                // 동양 / 서양
  category: Category;            // 분야
  difficulty: Difficulty;        // 난이도
  pageCount: number;             // 대략적인 쪽수
  coverImageUrl?: string;        // 표지 이미지 URL
  
  // 큐레이션 핵심 설명
  tagline: string;               // 한 줄 요약
  summary: string;               // 2~3줄 줄거리 및 배경 설명
  whyRead: string;               // 왜 지금 이 책을 읽어야 하는가? (현대적 의의)
  keyQuestions: string[];        // 사유를 이끄는 핵심 질문
  representativeQuote: string;   // 대표 명언 한 줄
}
