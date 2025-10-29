# Neo-Accounting 비용 요청 포털 - 구현 현황

## 📊 프로젝트 개요

기존 결재라인 어드민과 연동되는 비용 요청 포털을 Vite + React + TypeScript로 구축

### 기술 스택
- **Frontend**: React 18 + TypeScript + Vite
- **Routing**: React Router DOM
- **State**: React Query (TanStack Query)
- **Styling**: Tailwind CSS
- **Form**: React Hook Form + Zod
- **Icons**: Lucide React

---

## ✅ 완료된 작업

### 1. 기본 설정 (100%)
- ✅ 필수 라이브러리 설치 완료
- ✅ TypeScript 설정
- ✅ Tailwind CSS 설정
- ✅ 환경 변수 템플릿 (`.env.example`)

### 2. 타입 시스템 (100%)
**파일**: `src/types/expense.ts`

완전한 타입 정의:
- `RequestType`: 4가지 요청 타입
- `RequestStatus`: 7가지 상태
- `Request`: 통합 요청 인터페이스
- `Contract`, `Vendor`, `Department`, `Project`
- API 응답 타입들

### 3. 유틸리티 함수 (100%)
**파일**: `src/lib/utils.ts`

- `formatCurrency()`: 금액 포맷팅
- `formatDate()`: 날짜 포맷팅
- `getStatusLabel()`, `getStatusColor()`: 상태 표시
- `getRequestTypeLabel()`, `getRequestTypeColor()`: 타입 표시
- 기타 20+ 헬퍼 함수

### 4. API 서비스 레이어 (100%)

#### 결재라인 어드민 연동
**파일**: `src/services/approvalAdmin.ts`

- `getApprovalLine()`: 결재 라인 조회
- Mock 모드 지원 (금액 기반 자동 결재 라인 생성)
- 실제 API 연동 준비 완료

#### 비용 요청 API
**파일**: `src/services/expenseApi.ts`

Mock API 완성:
- `getRequests()`: 요청 목록 (필터링/페이지네이션)
- `getRequest()`: 요청 상세
- `createRequest()`: 요청 생성
- `getContracts()`: 계약 목록
- `getVendors()`: 업체 목록
- `getDepartments()`: 부서 목록
- `getProjects()`: 프로젝트 목록

Mock 데이터 2건 포함

### 5. React Query 설정 (100%)
**파일**: `src/lib/queryClient.ts`

- Query Client 설정 완료
- 기본 캐싱 전략 설정 (5분)

---

## 🚧 진행 중

### 핵심 기능 구현 (목표)
1. **메인 대시보드** - 나의 요청 목록 + 새 요청 버튼
2. **계약 요청 폼** - 사전 요청 중 1개
3. **요청 목록** - 필터/검색 기능
4. **결재라인 미리보기** - 제출 전 승인 라인 확인

---

## 📁 현재 파일 구조

```
accounting/
├── src/
│   ├── components/           # React 컴포넌트
│   │   ├── (기존) ApprovalLine* # 결재라인 설정 (유지)
│   │   └── (신규) expense/      # 비용 요청 포털
│   ├── lib/
│   │   ├── utils.ts          # ✅ 유틸리티 함수
│   │   └── queryClient.ts    # ✅ React Query 설정
│   ├── services/
│   │   ├── api.ts            # 기존 결재라인 API
│   │   ├── approvalAdmin.ts  # ✅ 결재라인 어드민 연동
│   │   └── expenseApi.ts     # ✅ 비용 요청 Mock API
│   ├── types/
│   │   ├── index.ts          # 기존 타입
│   │   └── expense.ts        # ✅ 비용 요청 타입
│   └── ...
├── .env.example              # ✅ 환경 변수 템플릿
└── docs/
    └── EXPENSE_PORTAL_STATUS.md  # 이 문서
```

---

## 🎯 다음 단계

### 우선순위 1: 라우팅 설정
- React Router 설정
- 메인 레이아웃 컴포넌트
- 네비게이션

### 우선순위 2: 핵심 페이지
1. 대시보드 (`/`)
2. 새 요청 - 계약 (`/new/pre/contract`)
3. 요청 목록 (`/requests`)

### 우선순위 3: 공통 컴포넌트
- `ApprovalPreview`: 결재 라인 미리보기
- `FormCard`: 폼 카드 래퍼
- `StatusBadge`: 상태 배지

---

## 🔗 결재라인 어드민 연동

### 환경 변수 설정
`.env` 파일 생성:

```env
VITE_APPROVAL_ADMIN_URL=http://your-admin-url/api
VITE_APPROVAL_ADMIN_TOKEN=your-token
VITE_USE_MOCK_API=true  # false로 변경 시 실제 API 호출
```

### API 엔드포인트
```
GET /approval-line?type={type}&dept={dept}&amount={amount}
```

**응답 예시**:
```json
{
  "line": [
    {"order": 1, "userId": "u-123", "role": "Manager", "displayName": "홍길동"},
    {"order": 2, "userId": "u-456", "role": "Director", "displayName": "김팀장"}
  ]
}
```

---

## 🚀 실행 방법

```bash
# 개발 서버 시작
npm run dev

# 브라우저에서 확인
http://localhost:5173/
```

---

## 📝 TODO

### 필수 구현
- [ ] Router 설정
- [ ] 메인 대시보드
- [ ] 계약 요청 폼
- [ ] 요청 목록
- [ ] 결재라인 미리보기

### 추가 구현 (나중에)
- [ ] 예산 조정 요청
- [ ] 지급 요청
- [ ] 비용 정산
- [ ] 요청 상세 페이지
- [ ] 파일 업로드
- [ ] 코멘트 기능
- [ ] 반응형 UI 최적화

---

## 💡 개발 가이드

### 새 페이지 추가 방법
1. `src/pages/` 폴더에 컴포넌트 생성
2. Router에 경로 추가
3. `expenseApi` 사용하여 데이터 fetching

### 결재라인 조회 예시
```typescript
import { approvalAdminService } from '@/services/approvalAdmin';

const result = await approvalAdminService.getApprovalLine({
  type: 'PRE_CONTRACT',
  dept: 'MA',
  amount: 12000000,
});

if (result.success) {
  console.log(result.data.line);
}
```

### Mock API 데이터 추가
`src/services/expenseApi.ts`의 `mockRequests` 배열에 데이터 추가

---

**최종 업데이트**: 2024-01-01  
**작성자**: Development Team


