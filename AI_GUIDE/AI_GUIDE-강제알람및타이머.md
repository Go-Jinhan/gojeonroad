# AI_GUIDE: 강제 알람 및 몰입 독서 타이머

> 고전 읽기 습관을 형성하기 위한 두 가지 핵심 강제 메커니즘 명세서

---

## ⏰ 1. 강제성 알람 (Enforced Alarm)

알람의 핵심 목적은 **"사용자가 핑계를 대지 못하고 물리적으로 책을 집어 들게 만드는 것"**입니다.

### (1) 플로우 차트
```text
[설정된 시간 20분 전]
  └── 📢 사전 리마인더 푸시 ("고전 독서 준비 20분 전입니다! 오늘 책을 펼칠 준비가 되셨나요?")
        └── 동기부여 명언 함께 노출

[설정된 독서 시간 도달]
  └── 🚨 전체 화면 알람 작동 (진동 및 사운드 반복)
        └── 화면에 "책 표지 사진을 찍어 알람을 해제하세요!" 안내
              └── 📸 카메라 뷰 실행
                    └── 촬영 완료 후 표지 인식 확인
                          └── ✅ 알람 해제 및 즉시 [집중 독서 타이머]로 자동 전환!
```

### (2) 사진 인증 (Photo Verification) 구현 방식
- **1단계 (MVP)**:
  - 카메라(`expo-camera`)로 사진을 촬영하고, 촬영된 이미지를 로컬에 저장하면서 알람을 해제합니다.
  - 사용자가 현재 읽기로 등록해 둔 책의 표지 사진을 저장하고, 오늘 독서 기록의 인증 샷으로 남깁니다.
- **2단계 (고도화 예정)**:
  - 온디바이스 OCR 또는 이미지 임베딩 비교를 통해 등록된 책 제목/표지와 실제 일치하는지 판별.

---

## ⏳ 2. 몰입 독서 타이머 & 경계 모드 (Focus Reading Timer)

알람을 해제하고 책을 펼친 후, **스마트폰의 다른 앱(유튜브, 인스타그램, 카톡 등)으로 시선이 분산되는 것을 차단**합니다.

### (1) 동작 메커니즘
1. **타이머 시작**:
   - 알람 해제 직후 자동 시작되거나, 홈 탭에서 수동으로 "독서 시작" 버튼 클릭.
   - 목표 시간(기본 30분, 15분~120분 조절 가능) 카운트다운 시작.
2. **앱 이탈 감지 (`AppState` 활용)**:
   - React Native의 `AppState.addEventListener('change', ...)`를 사용하여 앱이 `active` 상태에서 `background` 또는 `inactive`로 변경되는 시점을 실시간 감지합니다.
3. **이탈 시 제재 (Strict Focus)**:
   - 앱을 벗어나면 즉시 로컬 경고 푸시 발송: *"독서가 진행 중입니다! 고전의 세계로 돌아오세요."*
   - 만약 10초 이내에 앱으로 복귀하지 않으면 **"오늘의 독서 실패"**로 처리되어 타이머가 리셋됩니다.
4. **타이머 완료 시**:
   - 완독 축하 사운드 & 햅틱 피드백.
   - 오늘 읽은 책의 누적 독서 시간(`readingTime`) 업데이트.

---

## 📦 3. 전역 상태 모델 (Zustand)

### (1) `useAlarmStore.ts`
```typescript
interface AlarmState {
  isEnabled: boolean;
  time: string;           // "07:00"
  targetBookId: string;   // 알람 대상 현재 책 ID
  preAlarmMinutes: number;// 사전 알림 시간 (15분 전)
  isRinging: boolean;     // 현재 알람 울림 여부
  setAlarm: (time: string, bookId: string) => void;
  stopAlarm: () => void;
}
```

### (2) `useTimerStore.ts`
```typescript
interface TimerState {
  isActive: boolean;
  targetSeconds: number;  // 목표 시간 (초)
  remainingSeconds: number;// 남은 시간 (초)
  currentBookId: string;
  isPaused: boolean;
  startTimer: (bookId: string, durationMinutes: number) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  failTimer: (reason: string) => void;
  completeTimer: () => void;
}
```
