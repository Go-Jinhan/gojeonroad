# AI_GUIDE: 디자인 시스템 및 UI 가이드라인

> '고전로드' 앱의 시각적 아이덴티티와 공통 UI 규칙

---

## 🎨 1. 디자인 철학 (Design Tone & Manner)

- **키워드**: `고전의 품격`, `양장본 가죽 서재`, `종이책의 따뜻함`, `군더더기 없는 미니멀리즘`
- **시각적 방향성**:
  - 눈부신 순백색(#FFFFFF) 대신 오래된 양피지나 한지 느낌의 부드럽고 차분한 **미색 베이지**를 기본 배경으로 사용합니다.
  - 현대적인 형광/원색을 지양하고, 묵직한 **먹색, 가죽 갈색(앰버/브라운), 앤틱 골드**를 메인 컬러로 사용합니다.

---

## 🌈 2. 컬러 팔레트 (NativeWind 기준)

| 역할 | Tailwind 클래스 | Hex 코드 | 설명 |
|------|-----------------|----------|------|
| **App Background** | `bg-amber-50/40` 또는 `bg-stone-50` | `#FAF8F5` | 종이/양피지 느낌의 편안한 배경색 |
| **Card / Surface** | `bg-white` | `#FFFFFF` | 카드, 모달, 리스트 배경 |
| **Primary (Brand)**| `text-amber-900`, `bg-amber-900` | `#78350F` | 양장본 가죽 표지, 주요 버튼, 타이틀 |
| **Secondary** | `text-amber-700`, `bg-amber-700` | `#B45309` | 활성 탭, 뱃지, 하이라이트 |
| **Text Primary** | `text-stone-900` | `#1C1917` | 묵직한 먹색 텍스트 |
| **Text Secondary**| `text-stone-500` | `#78716C` | 부제, 메타데이터(출판년도, 작가) |
| **Border / Divider**| `border-stone-200`, `border-amber-200` | `#E7E5E4` | 얇고 섬세한 구분선 |
| **Accent / Goal** | `text-yellow-600`, `bg-yellow-600` | `#CA8A04` | 완독 스탬프, 성취 뱃지 |

---

## ✍️ 3. 타이포그래피 (Typography)

- **도서 제목 & 명언**:
  - 고전 문학의 정취를 살리기 위해 타이틀과 명언에는 세리프(명조) 느낌의 서체(`font-serif`)를 적극 활용합니다.
- **본문 & UI 인터랙션**:
  - 버튼, 폼, 카운트다운 타이머 등은 시인성이 뛰어난 기본 시스템 산세리프(고딕)를 적용합니다.

---

## 🧩 4. 공통 컴포넌트 규격 (`src/components/common/`)

1. **`Button`**:
   - `variant="primary"`: `bg-amber-900 text-white rounded-xl py-3.5 px-5 active:bg-amber-950 shadow-sm`
   - `variant="secondary"`: `bg-amber-100 text-amber-900 rounded-xl py-3.5 px-5 active:bg-amber-200`
   - `variant="outline"`: `border border-stone-300 text-stone-800 rounded-xl py-3.5 px-5`
2. **`Card`**:
   - `bg-white rounded-2xl p-4 shadow-sm border border-stone-200/60`
3. **`Badge`**:
   - `px-2.5 py-1 rounded-full text-xs font-medium`
   - 동양 고전: `bg-amber-100 text-amber-800`
   - 서양 고전: `bg-stone-200 text-stone-800`
