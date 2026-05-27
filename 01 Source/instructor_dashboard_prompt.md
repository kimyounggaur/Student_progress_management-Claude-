# 🎵 음악 강사 모바일 대시보드 — Claude Code 빌드 프롬프트

> 이 문서를 Claude Code, Cursor, 또는 Claude.ai의 새 대화에 통째로 붙여넣으면 작동하는 모바일 웹앱이 만들어집니다. 한국어 강사용 PWA(Progressive Web App)를 만드는 것이 목표입니다.

---

## 📌 사용 방법

1. Claude Code 새 프로젝트 시작 (또는 Claude.ai 새 대화)
2. 이 문서 전체를 첫 메시지로 붙여넣기
3. Claude가 단계별로 빌드 시작
4. Phase 1 완료 후 미리보기 → 피드백 → Phase 2 진행

---

## 1. 프로젝트 미션

### 한 줄 미션
> **"음악 강사가 수업 5분 전 핸드폰을 켰을 때, 1분 안에 오늘 무엇을 가르칠지 결정할 수 있게 한다."**

### 만드는 것
- 모바일 우선(Mobile-First) PWA 웹앱
- 한국의 악기 강사(우쿨렐레, 칼림바, 핸드벨, 기타 등)가 사용
- 학생별 연습 데이터 분석 → 수업 추천 → 사후 관리까지의 통합 워크플로

### 핵심 차별점
- **데이터 기반 수업 준비** — "지난주에 뭐 했죠?" 추방
- **AI 추천 + 인간 결정** — 강사 권한 유지, 의사결정 지원만
- **한 손 조작** — 강사는 우쿨렐레/기타를 들고 있을 수 있음
- **오프라인 우선** — 연습실 와이파이는 불안정

---

## 2. 타겟 사용자 & 핵심 시나리오

### 페르소나: 김미경 (43세, 우쿨렐레 강사)
- 주당 25명 학생 지도
- 학원 + 출장 레슨 병행
- 안드로이드 폰 사용
- 카카오톡으로 학부모 소통
- 엑셀로 학생 관리 중 (불편함 인지)

### 5가지 핵심 사용 순간

| 시점 | 화면 | 핵심 니즈 |
|---|---|---|
| **수업 5분 전** | 학생 상세 (대시보드) | 오늘 뭐 할지 결정 |
| **수업 중** | 수업 모드 | 진행 체크리스트, 타이머 |
| **수업 직후** | 수업 후 노트 | 빠른 메모, 다음 주 과제 |
| **평일 저녁** | 오늘 / 학생 목록 | 학생 진도 모니터링 |
| **주말 정리** | 통계 / 학부모 리포트 | 한 주 회고 |

---

## 3. 기술 스택 (필수)

```
프레임워크: React 18 + TypeScript + Vite
스타일링: Tailwind CSS v4 (CDN 또는 PostCSS)
UI 컴포넌트: shadcn/ui (선택적)
아이콘: lucide-react
차트: recharts (가벼움)
저장소: localStorage (MVP) → IndexedDB (V2)
PWA: vite-plugin-pwa
폰트: Pretendard (한국어 최적)
```

### 프로젝트 구조
```
src/
├── App.tsx                    # 라우터 + 하단 탭바
├── main.tsx
├── lib/
│   ├── mockData.ts           # 가상 학생 데이터
│   ├── storage.ts            # localStorage 래퍼
│   └── utils.ts              # 시간 계산, 포맷팅 등
├── types/
│   └── index.ts              # TypeScript 인터페이스
├── components/
│   ├── BottomTabBar.tsx      # 하단 탭바
│   ├── StudentCard.tsx       # 학생 카드 (목록용)
│   ├── MetricCard.tsx        # 4개 핵심 지표 카드
│   ├── StuckSpotCard.tsx     # 막힌 구간 카드
│   ├── PracticeChart.tsx     # 주간 연습 막대 차트
│   ├── LessonPlanItem.tsx    # AI 추천 플랜 항목
│   ├── EmptyState.tsx        # 빈 상태
│   └── ui/                   # shadcn 컴포넌트
├── screens/
│   ├── TodayScreen.tsx       # 오늘 (홈)
│   ├── StudentsScreen.tsx    # 전체 학생
│   ├── StudentDetailScreen.tsx  # 학생 상세 (대시보드)
│   ├── InLessonScreen.tsx    # 수업 중 모드
│   ├── PostLessonScreen.tsx  # 수업 후 노트
│   └── SettingsScreen.tsx    # 설정
└── index.css                  # Tailwind + 글로벌
```

---

## 4. 디자인 시스템

### 컬러 토큰 (필수 — Tailwind 설정에 추가)

```css
:root {
  /* 배경 */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F7F6F2;    /* 페이지 배경 */
  --bg-tertiary: #F1EFE8;     /* 카드 강조 */
  
  /* 텍스트 */
  --text-primary: #1A1A19;
  --text-secondary: #5F5E5A;
  --text-tertiary: #888780;
  
  /* 시맨틱 */
  --color-info: #378ADD;
  --color-info-bg: #E6F1FB;
  --color-info-text: #185FA5;
  
  --color-success: #1D9E75;
  --color-success-bg: #E1F5EE;
  --color-success-text: #0F6E56;
  
  --color-warning: #BA7517;
  --color-warning-bg: #FAEEDA;
  --color-warning-text: #854F0B;
  
  --color-danger: #D85A30;
  --color-danger-bg: #FAECE7;
  --color-danger-text: #993C1D;
  
  --color-accent: #7F77DD;     /* 보라 — AI/추천 */
  --color-accent-bg: #EEEDFE;
  --color-accent-text: #3C3489;
  
  /* 경계선 */
  --border-default: rgba(0,0,0,0.08);
  --border-strong: rgba(0,0,0,0.15);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #1A1A19;
    --bg-secondary: #0F0F0E;
    --bg-tertiary: #2C2C2A;
    --text-primary: #F7F6F2;
    --text-secondary: #B4B2A9;
    --text-tertiary: #888780;
    --border-default: rgba(255,255,255,0.1);
    --border-strong: rgba(255,255,255,0.2);
  }
}
```

### 타이포그래피
- 폰트: `Pretendard` (CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css`)
- 크기: 22px (h1) / 18px (h2) / 16px (h3) / 14px (body) / 13px (small) / 11px (caption)
- 굵기: 400 (regular), 500 (medium) — **600/700 사용 금지**
- 줄 간격: 1.5 (본문), 1.3 (제목)

### 스페이싱 시스템
- 기본 단위: 4px
- 카드 내부 패딩: 14px–16px
- 화면 좌우 여백: 16px
- 컴포넌트 간 세로 간격: 12px (밀집), 16px (기본), 24px (섹션)

### 모서리
- 작은 요소(뱃지, 알약): 8px
- 카드: 12px
- 모달/시트: 16px (상단만)

### 모바일 핵심 규칙
- **터치 타겟 최소 44×44pt** (iOS HIG 기준)
- **버튼 높이 48px** (액션 버튼)
- **하단 탭바 높이 56px + safe-area**
- **상단 헤더 높이 56px + status-bar**
- **세로 스크롤만** — 가로 스와이프는 탭 전환 전용
- **font-size 최소 11px**, 본문은 14px 이상

---

## 5. 정보 구조 (Information Architecture)

### 하단 탭바 (4개)
```
┌─────┬─────┬─────┬─────┐
│ 오늘 │ 학생 │ 통계 │ 설정 │
└─────┴─────┴─────┴─────┘
```

### 페이지 계층
```
오늘 (Today)
  └─ 학생 상세 (StudentDetail)
      ├─ 수업 시작 → 수업 중 모드 (InLesson)
      │   └─ 수업 종료 → 수업 후 노트 (PostLesson)
      ├─ 영상 추천 (Modal)
      ├─ 학부모 메시지 (Modal)
      └─ 학생 이력 (History)

학생 (Students)
  ├─ 검색 / 필터
  └─ 학생 상세 (위와 동일)

통계 (Stats)  [V2]
  ├─ 강사 본인 통계
  └─ 학생 전체 통계

설정 (Settings)
  ├─ 프로필
  ├─ 알림
  ├─ 데이터 백업
  └─ 정보
```

---

## 6. 화면별 상세 명세

### 6.1 오늘 (Today) — 홈 화면 ⭐ 가장 중요

**역할:** 강사가 앱을 켰을 때 가장 먼저 보는 화면. 오늘 수업이 있는 학생만 시간순 정렬.

**구조:**
```
[헤더] "안녕하세요, 김미경 강사님 ☀️"
       "오늘 4개의 수업이 있어요"

[다음 수업 - 큰 카드]
  ┌───────────────────────────────┐
  │ 다음 수업 · 5분 후              │
  │                               │
  │ 👤 김민지 · 우쿨렐레            │
  │ 14:00 - 14:30                 │
  │                               │
  │ ⚠️ 막힌 구간 1개 · 연습 70%    │
  │                               │
  │ [수업 준비 보기 →]              │
  └───────────────────────────────┘

[오늘의 다른 수업 - 리스트]
  ┌───────────────────────────────┐
  │ 15:00  박서준 · 칼림바          │
  │        🟢 연습 잘함             │
  └───────────────────────────────┘
  ┌───────────────────────────────┐
  │ 16:30  이수민 · 우쿨렐레        │
  │        🟡 연습 부족             │
  └───────────────────────────────┘
  ...

[하단 인사이트 카드]
  ┌───────────────────────────────┐
  │ 💡 이번 주 인사이트              │
  │ 우쿨렐레 학생 4명 중 3명이      │
  │ E코드에서 막혔어요              │
  │ [공통 처방 보기]                │
  └───────────────────────────────┘
```

**인터랙션:**
- 다음 수업 카드 탭 → 학생 상세 화면
- 시간 옆 상태 점(🟢🟡🔴) — 연습 데이터 기반 색상
- Pull-to-refresh로 새로고침
- 카드 좌측 스와이프 → "수업 시작" 빠른 액션

---

### 6.2 학생 상세 (StudentDetail) — 이미 설계한 대시보드

**참조 HTML:** 첨부된 `instructor_dashboard_pre_lesson.html`를 그대로 모바일 최적화.

**모바일 적응 시 변경점:**
1. **4개 지표 카드** → 2×2 그리드 (모바일 가로폭)
2. **헤더**: 상단 고정(sticky), 뒤로가기 ← + 학생 이름
3. **막힌 구간 카드**: 탭하면 확장(accordion), 영상 추천 즉시 확인
4. **AI 추천 플랜**: 각 항목 옆에 ☑️ 체크박스 (수업 중 진행 표시)
5. **하단 고정 액션 버튼**: "수업 시작하기" (큰 primary 버튼)
6. **주간 연습 패턴**: 막대 차트 그대로 (recharts BarChart 사용)

**Sticky 하단 액션:**
```
┌─────────────────────────────────┐
│  [수업 시작하기 (14:00)]         │  ← 항상 보임
└─────────────────────────────────┘
```

**Tab 구조 (선택적):**
- 개요 (기본)
- 이력 (지난 수업 노트)
- 학부모 소통

---

### 6.3 수업 중 모드 (InLesson) — 수업 진행 화면

**역할:** 수업 중 강사가 1초 동안 보고 다시 학생에게 집중할 수 있는 미니멀 화면.

**구조:**
```
[상단 - 큰 타이머]
        🟢 12:34
      남은 시간

[추천 플랜 체크리스트]
  ☑️ G→Em 전환 집중 (15분)
  ☐ 아기상어 8~10마디 (10분)
  ☐ 강점 칭찬 + 다음 주 합의 (5분)

[빠른 메모 - 음성 입력 지원]
  ┌─────────────────────────────┐
  │ 🎤 메모하기 (탭하여 녹음)     │
  └─────────────────────────────┘

[하단 - 종료 버튼]
  [수업 종료 →]
```

**핵심 디자인:**
- **배경을 어둡게** (연습실 어두운 조명 대응) — `bg-secondary`
- **글자 크기 크게** (강사가 멀리서 흘끗 봐도 보임) — 18px 이상
- **체크박스는 큼직하게** (28×28px, 한 손 조작)
- **음성 메모**: Web Speech API 사용 (`SpeechRecognition`)
- **화면 꺼짐 방지**: `wake-lock` API

---

### 6.4 수업 후 노트 (PostLesson) — 마무리 워크플로

**역할:** 수업 종료 직후 1분 안에 다음 주 준비를 끝내는 화면.

**구조:**
```
[헤더] "수업 완료! 잠시 정리해주세요"

[자동 요약 - AI 생성]
  ┌─────────────────────────────┐
  │ 📝 오늘 수업 요약 (편집 가능)  │
  │                              │
  │ G→Em 전환 25분 집중.        │
  │ 지연 시간 1.8초 → 1.1초로   │
  │ 개선. 아기상어 8마디는       │
  │ 다음 주로 이월.              │
  └─────────────────────────────┘

[다음 주 연습 과제 - 추천]
  ☑️ "공중 손가락 안무" 영상 매일 5분
  ☑️ "메트로놈 다리 놓기" 영상 매일 7분
  ☐ 새로운 곡 추가 (선택)

[학부모 메시지 - 자동 초안]
  ┌─────────────────────────────┐
  │ "안녕하세요, 김민지 어머님.    │
  │ 오늘 민지가 G→Em 전환에서    │
  │ 큰 진전을 보였어요!          │
  │ 이번 주는 매일 12분만 영상   │
  │ 따라하면 충분합니다 :)"      │
  │                              │
  │ [카카오톡으로 보내기]         │
  └─────────────────────────────┘

[하단 액션]
  [저장하고 다음 수업으로]
```

**인터랙션:**
- 요약 메시지는 모두 편집 가능
- 학부모 메시지 → 카카오톡 공유 인텐트
- 저장 → 자동으로 다음 수업의 학생 상세로 이동

---

### 6.5 전체 학생 (Students)

**구조:**
```
[헤더] "학생 25명"
[검색바] "🔍 이름, 악기로 검색"
[필터 칩] [전체] [우쿨렐레] [칼림바] [핸드벨]
[정렬] 가나다 ▾ / 다음 수업 / 위험

[학생 리스트 - 카드]
  ┌─────────────────────────────┐
  │ 👤 김민지 · 우쿨렐레          │
  │    다음: 토 14:00 · 8주차    │
  │    🔴 막힌 구간 1개          │
  └─────────────────────────────┘
  ...
```

**필터/정렬:**
- 악기별
- 위험도순 (막힌 구간 많은 학생 먼저)
- 다음 수업 임박순
- 가나다순

---

### 6.6 설정 (Settings)

**섹션:**
- **프로필**: 이름, 사진, 가르치는 악기
- **알림**: 수업 30분 전 / 학생 7일 미연습 시 / 주간 요약
- **데이터**: 백업, 복원, 초기화
- **표시**: 다크모드 (시스템/라이트/다크)
- **정보**: 버전, 피드백, 약관

---

## 7. 데이터 모델 (TypeScript)

```typescript
// src/types/index.ts

export type Instrument = 'ukulele' | 'kalimba' | 'handbell' | 'guitar' | 'nanta';

export type LessonStatus = 'upcoming' | 'in-progress' | 'completed' | 'cancelled';

export type Severity = 'high' | 'medium' | 'low';

export interface Student {
  id: string;
  name: string;
  initial: string;              // 한글 1-2자, 아바타용
  instrument: Instrument;
  startDate: string;            // ISO date
  totalLessons: number;
  currentWeek: number;
  
  // 다음 수업
  nextLesson?: {
    datetime: string;           // ISO datetime
    duration: number;           // 분
  };
  
  // 주간 연습 데이터 (이번 주)
  weeklyPractice: WeeklyPractice;
  
  // 현재 연습 중인 곡
  currentSongs: Song[];
  
  // AI 감지 막힌 구간
  stickingPoints: StickingPoint[];
  
  // AI 감지 강점
  strengths: string[];
  
  // AI 추천 수업 플랜
  recommendedPlan: LessonPlanItem[];
  
  // 과거 수업 이력
  lessonHistory: LessonRecord[];
}

export interface WeeklyPractice {
  totalMinutes: number;
  targetMinutes: number;
  daysActive: number;           // 0-7
  daysActiveTrend: number;      // vs 지난주
  accuracy: number;             // 0-100
  accuracyTrend: number;
  dailyMinutes: DailyMinute[];  // 7개 요소
}

export interface DailyMinute {
  day: '일' | '월' | '화' | '수' | '목' | '금' | '토';
  minutes: number;
}

export interface Song {
  id: string;
  title: string;
  progressPercent: number;      // 0-100
}

export interface StickingPoint {
  id: string;
  songTitle: string;
  measureRange: string;         // "8~10마디"
  issue: string;                // "G → Em 코드 전환 평균 1.8초 지연"
  severity: Severity;
  attemptsTotal: number;
  attemptsSuccessful: number;
}

export interface LessonPlanItem {
  order: number;
  title: string;
  durationMinutes: number;
  description: string;
  priority: 'critical' | 'recommended' | 'optional';
  completed?: boolean;          // 수업 중에 체크
}

export interface LessonRecord {
  id: string;
  date: string;
  durationActual: number;
  summary: string;
  itemsCompleted: string[];
  notes: string;
  parentMessageSent?: boolean;
}
```

### Mock 데이터 (3명 이상 포함 필수)

```typescript
// src/lib/mockData.ts

export const mockStudents: Student[] = [
  {
    id: 's1',
    name: '김민지',
    initial: '민지',
    instrument: 'ukulele',
    startDate: '2024-09-01',
    totalLessons: 12,
    currentWeek: 8,
    nextLesson: {
      datetime: '2026-05-27T14:00:00+09:00',
      duration: 30,
    },
    weeklyPractice: {
      totalMinutes: 42,
      targetMinutes: 60,
      daysActive: 5,
      daysActiveTrend: 2,
      accuracy: 78,
      accuracyTrend: 6,
      dailyMinutes: [
        { day: '일', minutes: 5 },
        { day: '월', minutes: 0 },
        { day: '화', minutes: 10 },
        { day: '수', minutes: 7 },
        { day: '목', minutes: 0 },
        { day: '금', minutes: 15 },
        { day: '토', minutes: 5 },
      ],
    },
    currentSongs: [
      { id: 'song1', title: '아기상어', progressPercent: 60 },
      { id: 'song2', title: '벚꽃엔딩', progressPercent: 35 },
    ],
    stickingPoints: [
      {
        id: 'sp1',
        songTitle: '아기상어',
        measureRange: '8~10마디',
        issue: 'G → Em 코드 전환 평균 1.8초 지연',
        severity: 'high',
        attemptsTotal: 5,
        attemptsSuccessful: 1,
      },
      {
        id: 'sp2',
        songTitle: '벚꽃엔딩',
        measureRange: '4번째 줄',
        issue: '스트로크 다운-업 패턴에서 박자 -0.3초',
        severity: 'medium',
        attemptsTotal: 8,
        attemptsSuccessful: 5,
      },
    ],
    strengths: [
      'C-Am-F 코드 95% 정확도',
      '박자 안정성 우수',
      '자세 교정 완료',
    ],
    recommendedPlan: [
      {
        order: 1,
        title: 'G → Em 전환 집중',
        durationMinutes: 15,
        description: '막힌 구간 1번 직접 해소. 메트로놈 BPM 60부터.',
        priority: 'critical',
      },
      {
        order: 2,
        title: '아기상어 8~10마디 완주',
        durationMinutes: 10,
        description: '전체 곡 X. 어려운 부분만 반복 후 연결.',
        priority: 'recommended',
      },
      {
        order: 3,
        title: '새 진도 보류 + 마무리',
        durationMinutes: 5,
        description: '강점 칭찬 + 다음 주 연습 목표 합의.',
        priority: 'optional',
      },
    ],
    lessonHistory: [],
  },
  // 박서준 (칼림바) - 잘하는 학생
  // 이수민 (우쿨렐레) - 연습 부족
  // 최유진 (핸드벨) - 신규 학생
  // ... 최소 5명 추가
];
```

---

## 8. 컴포넌트 카탈로그

### 빌드해야 할 재사용 컴포넌트

| 컴포넌트 | 용도 | 핵심 props |
|---|---|---|
| `<BottomTabBar>` | 하단 탭바 | `activeTab` |
| `<ScreenHeader>` | 상단 헤더 (sticky) | `title`, `onBack`, `actions` |
| `<StudentAvatar>` | 학생 이니셜 원형 | `name`, `size` |
| `<StudentCard>` | 학생 리스트 카드 | `student`, `onTap` |
| `<MetricCard>` | 핵심 지표 (4분할) | `label`, `value`, `unit`, `trend`, `subtext` |
| `<StuckSpotCard>` | 막힌 구간 카드 | `stuckSpot`, `expanded`, `onAction` |
| `<StrengthChip>` | 강점 알약 | `text` |
| `<LessonPlanItem>` | 추천 플랜 항목 | `item`, `checkable`, `onToggle` |
| `<PracticeChart>` | 주간 막대 차트 | `data` (DailyMinute[]) |
| `<NextLessonBadge>` | "5분 후 시작" 뱃지 | `datetime` |
| `<PrimaryButton>` | 큰 액션 버튼 | `label`, `onTap`, `disabled` |
| `<EmptyState>` | 빈 상태 | `icon`, `title`, `subtitle` |
| `<BottomSheet>` | 하단 시트 모달 | `open`, `onClose`, `children` |

### 컴포넌트 디자인 원칙
- **모든 컴포넌트는 다크모드 지원** (CSS 변수 사용)
- **모든 인터랙티브 요소는 active:scale-95 효과** (탭 피드백)
- **로딩 상태는 Skeleton으로** (Spinner 금지)
- **빈 상태는 친근한 메시지 + 다음 액션 제시**

---

## 9. 인터랙션 & 모션

### 트랜지션
- 화면 전환: 슬라이드 좌우 (200ms ease-out)
- 모달: 하단에서 위로 슬라이드 (250ms)
- 카드 탭: `active:scale-95 transition-transform`
- 토글: `transition-all duration-200`

### 제스처
- **Pull-to-refresh**: Today / Students 화면
- **Swipe back**: 모든 상세 화면 (좌측 가장자리에서 우측 스와이프)
- **Long press**: 학생 카드 → 빠른 액션 메뉴
- **Pinch zoom**: 비활성화 (`user-scalable=no`)

### 햅틱 (지원되는 기기)
- 체크박스 토글: `light`
- 수업 시작/종료: `medium`
- 에러: `heavy`
- `navigator.vibrate([10])` 사용

---

## 10. 모바일 최적화 체크리스트

### iOS Safari 필수 대응
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#F7F6F2">
```

### Safe Area 처리
```css
.safe-top { padding-top: env(safe-area-inset-top); }
.safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
```

### PWA 설정 (`vite-plugin-pwa`)
- `manifest.json`: 이름 "악기 강사", 아이콘, theme color
- Service Worker: 오프라인 시 최근 데이터 캐시
- 설치 프롬프트: 3번째 방문 시 표시

### 성능 목표
- 초기 로드: 2초 이내 (4G)
- 화면 전환: 100ms 이내
- 번들 크기: 200KB 이하 (gzip)

---

## 11. 엣지 케이스 & 상태

### 각 화면별 처리 필수

| 상태 | 처리 |
|---|---|
| **로딩 중** | Skeleton UI (학생 카드 모양) |
| **데이터 없음** | EmptyState + "학생 추가하기" CTA |
| **네트워크 없음** | 상단에 노란 띠 "오프라인 모드 — 마지막 동기화 N분 전" |
| **에러** | 친근한 메시지 + "다시 시도" 버튼 |
| **첫 사용** | 온보딩 3단계 (간단히) |
| **수업 시간 지남** | "수업이 종료 시각을 지났어요. 종료하시겠어요?" |

---

## 12. 단계별 개발 로드맵

### 🚀 Phase 1: MVP (목표: 4시간 내 작동하는 프로토타입)

**완성 기준:** 김미경 강사가 화면 5개를 둘러보며 워크플로 시뮬레이션 가능

1. **프로젝트 셋업** (30분)
   - Vite + React + TS 초기화
   - Tailwind v4 + Pretendard 폰트
   - 디자인 토큰 CSS 변수 정의
   - 기본 라우팅 (React Router)

2. **레이아웃** (30분)
   - `<App>` + `<BottomTabBar>` (4개 탭)
   - `<ScreenHeader>` 공통 컴포넌트
   - Safe area 대응

3. **Mock 데이터** (30분)
   - 5명 학생 데이터 생성
   - localStorage 저장/조회 함수

4. **Today 화면** (45분)
   - 다음 수업 카드
   - 오늘의 수업 리스트
   - 인사이트 카드

5. **학생 상세 화면** (90분) ⭐ 핵심
   - 첨부 HTML을 React 컴포넌트로 변환
   - 2×2 메트릭 그리드 (모바일)
   - 막힌 구간 + 강점 + AI 플랜
   - 주간 막대 차트 (recharts)
   - 하단 sticky "수업 시작" 버튼

6. **학생 목록 화면** (30분)
   - 검색 + 필터 칩
   - 학생 카드 리스트

7. **설정 화면** (15분)
   - 다크모드 토글
   - 정보 항목

**🎯 Phase 1 완료 → 사용자 피드백**

---

### 🛠 Phase 2: 워크플로 완성 (목표: 추가 1일)

1. **수업 중 모드** (90분)
   - 큰 타이머
   - 체크리스트 (햅틱 피드백)
   - 음성 메모 (Web Speech API)
   - Wake-lock으로 화면 꺼짐 방지

2. **수업 후 노트** (90분)
   - 자동 요약 표시 (mock)
   - 학부모 메시지 카카오톡 공유
   - 다음 주 과제 체크

3. **PWA 설정** (60분)
   - vite-plugin-pwa
   - 매니페스트, 아이콘
   - 오프라인 캐시

4. **인터랙션 폴리싱** (60분)
   - 화면 전환 애니메이션
   - Pull-to-refresh
   - Skeleton 로딩

---

### 🌟 Phase 3: 확장 (선택)

- 영상 추천 모달
- 통계 화면 (강사 본인 + 학생 전체)
- 학부모 리포트 자동 생성
- 다중 학생 일괄 처리
- 실제 백엔드 연동 (Supabase)
- 학생 화면 (Practice Co-Pilot)

---

## 13. 최종 QA 체크리스트

빌드 완료 후 다음을 모두 확인:

### 기능
- [ ] 5명 mock 학생 데이터 표시
- [ ] 학생 상세에서 모든 섹션 표시
- [ ] 수업 시작 → 수업 중 → 수업 후 워크플로 완주 가능
- [ ] 다크모드 전환 시 모든 색상 정상
- [ ] localStorage에 수업 노트 저장됨

### 모바일
- [ ] iPhone Safari에서 safe area 정상
- [ ] 한 손 엄지 도달 영역에 주요 버튼 배치
- [ ] 터치 타겟 최소 44pt
- [ ] 가로 스크롤 없음
- [ ] 키보드 올라올 때 입력창 가려지지 않음

### 디자인
- [ ] 그라데이션/그림자 사용 안 함
- [ ] 폰트 굵기 400/500만 사용
- [ ] 모든 텍스트 11px 이상
- [ ] 색상은 CSS 변수만 사용 (하드코딩 금지)

### 성능
- [ ] 초기 로드 2초 이내
- [ ] 화면 전환 부드러움 (60fps)
- [ ] 번들 크기 200KB 이하

### 접근성
- [ ] 모든 아이콘 버튼에 `aria-label`
- [ ] 색상 대비 WCAG AA 통과
- [ ] 스크린리더 호환

---

## 🎬 시작 명령

Claude에게 이렇게 말하세요:

> 위 명세대로 **Phase 1 MVP**부터 시작해주세요. 
> Vite + React + TypeScript + Tailwind v4 환경을 셋업하고,
> Today 화면과 학생 상세 화면을 먼저 완성한 뒤 보여주세요.
> 다른 화면은 그 후에 진행합니다.
> 첨부된 `instructor_dashboard_pre_lesson.html`을 학생 상세 화면의 참조 디자인으로 사용하세요.

---

## 📎 부록: 참조 자료

### 한국어 모바일 UX 모범 사례
- 토스, 카카오뱅크, 당근마켓 앱의 카드 디자인
- 본문은 14-16px, 한국어 가독성 우선
- 숫자는 표 형식보다 **큰 메트릭 카드**로

### 음악 교육 도메인 지식
- "막힌 구간(sticking point)" = 학생이 반복 실패하는 부분
- "코드 전환(chord transition)" = 화음에서 화음으로 손 모양 바꾸기
- "BPM" = 분당 박자수, 메트로놈 단위
- "마디(measure/bar)" = 악보의 단위

### 기존 경쟁/참고 앱
- Yousician, Simply Piano, Skoove (학생용 위주)
- → 강사용 도구는 시장에 거의 없음 (블루오션)

---

**끝. 이제 Claude에게 이 문서를 주고 빌드를 시작하세요. 🚀**
