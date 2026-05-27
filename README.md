# 🎵 악기 강사 모바일 대시보드

> "악기 강사가 수업 5분 전 핸드폰을 켰을 때, 1분 안에 오늘 무엇을 가르칠지 결정할 수 있게 한다."

한국어 악기 강사(우쿨렐레·칼림바·핸드벨·기타 등)를 위한 모바일 우선 PWA. 첨부된 `instructor_dashboard_prompt.md`의 빌드 스펙(Phase 1 MVP + Phase 2 워크플로)을 그대로 구현했습니다.

## 기술 스택
- React 18 + TypeScript + Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- lucide-react (아이콘), recharts (주간 연습 차트)
- localStorage 저장, vite-plugin-pwa (오프라인/설치)
- Pretendard 폰트, 다크모드 자동 대응(`prefers-color-scheme`)

## 실행
```bash
npm install
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # 타입체크 + 프로덕션 빌드 (dist/)
npm run preview    # 빌드 결과 미리보기
```

## 화면 / 사용자 워크플로
| 순간 | 화면 | 파일 |
|---|---|---|
| 수업 5분 전 | 오늘(Today) | `src/screens/TodayScreen.tsx` |
| 수업 준비 | 학생 상세 대시보드 | `src/screens/StudentDetailScreen.tsx` |
| 수업 중 | 수업 모드(타이머·체크리스트·음성메모) | `src/screens/LessonModeScreen.tsx` |
| 수업 직후 | 수업 후 노트(AI 요약·학부모 메시지) | `src/screens/PostLessonScreen.tsx` |
| 평소 관리 | 학생 목록 / 추가·수정 | `src/screens/StudentsScreen.tsx`, `StudentFormScreen.tsx` |
| 주말 정리 | 수업 기록 | `src/screens/HistoryScreen.tsx` |
| 설정 | 백업·초기화 | `src/screens/SettingsScreen.tsx` |

핵심 흐름: 오늘 → 학생 상세 → **수업 시작** → 수업 모드 → 수업 종료 → 수업 후 노트 → 저장.

## 구조
```
src/
├── App.tsx              # 라우터 + 하단 탭바
├── main.tsx
├── store.tsx            # reducer + Context (useApp)
├── index.css            # 디자인 토큰 + 컴포넌트 스타일
├── lib/                 # utils, mockData, storage
├── types/               # TypeScript 인터페이스
├── components/          # Avatar, ScreenHeader, MetricCard, PracticeChart 등
└── screens/             # 8개 화면
```

## 모바일 최적화
- `max-width: 480px` 컨테이너, safe-area inset 대응
- 터치 타깃 ≥ 44pt, 본문 ≥ 14px, 폰트 굵기 400/500만 사용
- 수업 모드: Wake Lock으로 화면 꺼짐 방지, Web Speech API 음성 메모
- 햅틱: `navigator.vibrate`, 공유: `navigator.share` 폴백 클립보드 복사

데모 앱입니다. 데이터는 기기 localStorage에만 저장됩니다.
