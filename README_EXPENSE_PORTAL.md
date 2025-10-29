# Neo-Accounting: Expense Request Portal

## 🎯 프로젝트 개요

**Neo-Accounting**은 기업 내 비용 요청 및 결재 프로세스를 관리하는 웹 애플리케이션입니다.

이 프로젝트는 두 가지 주요 기능을 통합합니다:
1. **결재라인 커스텀 설정** - 부서별, 금액별 결재 라인 설정
2. **비용 요청 포털** - 계약, 예산, 지급, 비용 정산 요청 관리

---

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 을 열어 애플리케이션을 확인하세요.

---

## 📂 프로젝트 구조

```
accounting/
├── src/
│   ├── components/
│   │   ├── expense/          # 비용 요청 포털 컴포넌트
│   │   │   ├── Layout.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── TypeBadge.tsx
│   │   │   └── ApprovalPreview.tsx
│   │   ├── ApprovalLineCustom.tsx  # 결재라인 설정 메인 컴포넌트
│   │   └── ...
│   ├── pages/                # 페이지 컴포넌트
│   │   ├── Dashboard.tsx     # 메인 대시보드
│   │   ├── RequestList.tsx   # 요청 목록
│   │   ├── RequestDetail.tsx # 요청 상세
│   │   └── ContractRequest.tsx # 계약 요청 폼
│   ├── services/             # API 서비스
│   │   ├── expenseApi.ts     # 비용 요청 Mock API
│   │   └── approvalAdmin.ts  # 결재라인 어드민 API
│   ├── types/                # TypeScript 타입 정의
│   │   ├── index.ts
│   │   └── expense.ts
│   ├── lib/                  # 유틸리티 함수
│   │   ├── utils.ts
│   │   └── queryClient.ts
│   ├── hooks/                # React Hooks
│   └── App.tsx               # 루트 컴포넌트
├── docs/                     # 문서
│   ├── SCREEN_SPECIFICATION.md
│   └── EXPENSE_PORTAL_STATUS.md
└── preview/                  # HTML 프리뷰 (Figma용)
    ├── approval-line-design.html
    └── approval-line-embedded.html
```

---

## 🛠 기술 스택

### 핵심 기술
- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빌드 도구 및 개발 서버

### 스타일링
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Lucide React** - 아이콘 라이브러리

### 상태 관리 & 데이터
- **React Router** - 클라이언트 사이드 라우팅
- **TanStack Query (React Query)** - 서버 상태 관리
- **Zod** - 스키마 검증

### 기타
- **date-fns** - 날짜 포맷팅
- **clsx & tailwind-merge** - 조건부 클래스 관리

---

## 📄 주요 페이지

### 1. 대시보드 (`/`)
- 비용 요청 현황 통계
- 최근 요청 목록
- 빠른 액션 버튼

### 2. 요청 목록 (`/requests`)
- 모든 비용 요청 조회
- 검색 및 필터링
- 상태별 구분

### 3. 요청 상세 (`/requests/:id`)
- 요청 세부 정보
- 결재 진행 현황
- 첨부 파일 다운로드

### 4. 계약 요청 (`/new/pre/contract`)
- 새로운 계약 요청 생성
- 자동 결재라인 매칭
- 실시간 결재자 미리보기

### 5. 결재라인 설정 (`/approval-settings`)
- 결재 범위 선택 (비용, 휴가, 계약 등)
- 조건 설정 (금액, 부서, 프로젝트 등)
- 결재 단계 구성 (칩 기반 입력)

---

## 🎨 디자인 시스템

### 색상
- **Primary**: `#E3002B` (빨강)
- **Gray Scale**: Tailwind 기본 gray 팔레트
- **Status Colors**:
  - 임시저장: Gray
  - 검토 대기: Blue
  - 승인 진행 중: Yellow
  - 승인됨: Green
  - 반려됨: Red

### 타이포그래피
- **Font**: `Noto Sans KR`, `Inter`, system-ui
- **Sizes**: 12px ~ 24px (text-xs ~ text-2xl)

---

## 🔗 API 연동

### Mock API
현재는 Mock 데이터를 사용하며, 실제 백엔드 API와 연동 시 `src/services/` 파일만 수정하면 됩니다.

### 결재라인 어드민 API
`src/services/approvalAdmin.ts` 에서 관리합니다.

**엔드포인트 예시:**
```typescript
GET /api/approval-admin/lines?type=pre_contract&department=dept-001&amount=50000000
```

**응답:**
```json
{
  "success": true,
  "data": {
    "approvalLine": [
      { "order": 1, "role": "작성자", "displayName": "홍길동" },
      { "order": 2, "role": "팀장", "displayName": "김팀장" },
      { "order": 3, "role": "본부장", "displayName": "이본부장" }
    ]
  }
}
```

---

## 📝 개발 가이드

### 새로운 요청 타입 추가하기

1. **타입 정의 추가** (`src/types/expense.ts`):
```typescript
export type RequestType = 
  | 'pre_contract'
  | 'your_new_type';  // 추가
```

2. **Mock 데이터 추가** (`src/services/expenseApi.ts`)

3. **라벨 및 색상 정의** (`src/lib/utils.ts`):
```typescript
export function getRequestTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    your_new_type: '새 요청 타입',  // 추가
  };
  return labels[type] || type;
}
```

4. **폼 컴포넌트 생성** (`src/pages/YourNewTypeRequest.tsx`)

5. **라우팅 추가** (`src/App.tsx`)

---

## 🧪 테스트

현재 테스트 환경은 구성되지 않았습니다. 향후 추가 예정:
- Vitest (단위 테스트)
- React Testing Library (컴포넌트 테스트)
- Playwright (E2E 테스트)

---

## 📦 빌드 & 배포

### 프로덕션 빌드
```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

### 빌드 미리보기
```bash
npm run preview
```

---

## 🎯 다음 단계

현재 구현된 기능은 **코어 프로토타입**이며, 다음 기능들이 대기 중입니다:

- [ ] 사후 요청 폼 (지급 요청, 개인/일반 비용)
- [ ] shadcn/ui 통합
- [ ] 모바일 반응형 최적화
- [ ] 다크 모드
- [ ] 알림 시스템
- [ ] 대량 업로드 (Excel)
- [ ] 보고서 생성 및 다운로드
- [ ] 실제 백엔드 API 연동

---

## 👨‍💻 개발자 정보

**프로젝트**: Neo-Accounting  
**개발 시작**: 2024년 1월  
**기술 스택**: React + TypeScript + Tailwind CSS

---

## 📄 라이선스

내부 프로젝트로, 외부 배포 및 사용 불가.

---

## 🔍 문제 해결

### 포트가 이미 사용 중인 경우
```bash
# 다른 포트로 실행
npm run dev -- --port 5174
```

### 타입 에러 발생 시
```bash
# TypeScript 캐시 삭제
rm -rf node_modules/.vite
npm run dev
```

### 의존성 오류
```bash
# node_modules 재설치
rm -rf node_modules package-lock.json
npm install
```

---

**Happy Coding! 🚀**


