# 고전로드 (GOJEONROAD)

고전 도서 로드맵, 독서 알람, 집중 타이머를 통해 고전 완독과 독서 습관 형성을 돕는 모바일 앱입니다.

## 현재 상태

초기 프로토타입 단계입니다.

- 홈, 로드맵, 서재, 설정, 도서 상세, 집중 타이머 화면 구현
- 고전 도서 8권의 정적 데이터, 동양·서양 필터, 시대순 정렬 구현
- 30분 타이머, 일시정지·재개, 앱 이탈 횟수 표시 구현
- 독서 상태는 데모 데이터 기반이며 영구 저장, 실제 알람, 사진 인증은 미구현
- 나무 키우기·정원 등 게이미피케이션은 보류

## 기술 스택

Expo SDK 57, React Native 0.86, Expo Router, TypeScript, NativeWind 4, Zustand를 사용합니다.

## 실행

```bash
npm ci
npx expo start --go
```

프로젝트 SDK와 호환되는 Expo Go가 필요합니다. 기기별 설치 방법은 [Expo Go 안내](https://expo.dev/go)를 확인하세요.

웹 미리보기는 `npm run web`으로 실행합니다.

## 검증

```bash
npx tsc --noEmit
npm run lint
```

현재 ESLint 의존성과 설정 파일은 아직 추가되지 않았습니다. `npm run lint`를 처음 실행하면 Expo CLI가 설치 및 설정을 제안할 수 있습니다.

## 기획 및 개발 규칙

- [전체 기획 및 아키텍처](AI_GUIDE/AI_GUIDE.md)
- [남은 작업](AI_GUIDE/TODO.md)
- [AI 작업 지침](AGENTS.md)

변경 전 `AI_GUIDE/AI_GUIDE.md`와 `AI_GUIDE/TODO.md`를 확인합니다. 제품 기획 변경은 진한님과 합의한 뒤 기획서에 먼저 반영하고 구현합니다.
