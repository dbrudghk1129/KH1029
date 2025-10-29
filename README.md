<<<<<<< HEAD
# Neo-Accounting - 결재라인 커스텀 설정

React + TypeScript + Tailwind CSS로 구현한 결재라인 커스텀 설정 애플리케이션입니다.

## 🚀 기술 스택

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Vite** - 빠른 개발 서버 및 빌드 도구
- **Axios** - HTTP 클라이언트

## 📁 프로젝트 구조

```
accounting/
├── src/
│   ├── components/          # React 컴포넌트들
│   │   ├── ApprovalLineCustom.tsx      # 메인 컴포넌트
│   │   ├── Sidebar.tsx                  # 사이드바
│   │   ├── ConditionSection.tsx         # 조건 설정 섹션
│   │   ├── ConditionRow.tsx             # 개별 조건 행
│   │   ├── ApprovalStepSection.tsx      # 결재 단계 섹션
│   │   ├── AdditionalOptionsSection.tsx # 추가 옵션 섹션
│   │   └── PolicyModal.tsx              # 정책 설정 모달
│   ├── services/            # API 서비스 레이어
│   │   ├── api.ts           # 실제 API 통신 로직
│   │   └── mockApi.ts       # Mock API (개발용)
│   ├── hooks/               # Custom React Hooks
│   │   └── useApprovalLineConfig.ts  # 결재 라인 설정 Hook
│   ├── types/               # TypeScript 타입 정의
│   │   └── index.ts         # 전역 타입 정의
│   ├── App.tsx              # 루트 컴포넌트
│   ├── main.tsx             # 앱 진입점
│   └── index.css            # 글로벌 스타일 (Tailwind)
├── docs/                    # 문서
│   ├── API_GUIDE.md         # API 연동 가이드
│   └── COMPONENTS.md        # 컴포넌트 가이드
├── public/                  # 정적 파일
├── index.html               # HTML 템플릿
├── package.json             # 의존성 관리
├── tsconfig.json            # TypeScript 설정
├── tailwind.config.js       # Tailwind CSS 설정
├── postcss.config.js        # PostCSS 설정
├── vite.config.ts           # Vite 설정
├── .eslintrc.cjs            # ESLint 설정
├── .gitignore               # Git 무시 파일
└── README.md                # 프로젝트 문서
```

## 🎯 주요 기능

### 1. 조건 설정 (If this happens)
- 다양한 조건 필드 선택 (금액, 부서, 프로젝트, 예산항목)
- 비교 연산자 지원 (>, <, =, 포함, 제외)
- AND/OR 논리 연산자로 복잡한 조건 구성
- 동적으로 조건 추가/삭제

### 2. 결재 단계 설정 (Then this will happen)
- 승인자 설정 및 관리
- 승인 라인 텍스트 입력
- 제외자 설정
- 결재 마법사 연동 (준비 중)

### 3. 추가 설정 옵션
- 메모 생략 허용 옵션
- API(Memo) 값만 허용 옵션
- 정책 적용 대상 설정

### 4. 정책 적용 대상 설정
- 전체 직원 대상
- 법인별 선택
- 본부별 선택 (다중 선택 가능)

## 🔌 API 연동

### API 엔드포인트

#### 결재 라인 설정 관리
- `GET /api/approval-lines` - 결재 라인 목록 조회
- `GET /api/approval-lines/:id` - 특정 결재 라인 조회
- `POST /api/approval-lines` - 결재 라인 생성
- `PUT /api/approval-lines/:id` - 결재 라인 수정
- `DELETE /api/approval-lines/:id` - 결재 라인 삭제

#### 기타
- `GET /api/corporations` - 법인 목록 조회
- `GET /api/departments` - 본부 목록 조회
- `GET /api/approvers/search?q={query}` - 승인자 검색

### 환경 변수 설정

`.env` 파일을 생성하고 API 서버 주소를 설정하세요:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 인증

API 요청 시 `localStorage`에 저장된 `auth_token`을 사용합니다:

```typescript
localStorage.setItem('auth_token', 'your-token-here');
```

## 💻 개발 시작하기

### 1. 설치

```bash
npm install
```

### 2. 환경 변수 설정 (선택사항)

`.env` 파일을 생성하고 API 서버 주소를 설정하세요:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### 4. Mock API 사용 (백엔드 없이 개발)

백엔드 API가 준비되지 않았다면 Mock API를 사용할 수 있습니다:

`src/services/api.ts` 임포트를 `src/services/mockApi.ts`로 변경:

```typescript
// src/components/ApprovalLineCustom.tsx
import { mockApiService as apiService } from '@/services/mockApi';
```

또는 Custom Hook 사용:

```typescript
// src/hooks/useApprovalLineConfig.ts
import { mockApiService as apiService } from '@/services/mockApi';
```

### 5. 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

### 6. 프리뷰

```bash
npm run preview
```

### 7. Lint

```bash
npm run lint
```

## 🎨 스타일링

Tailwind CSS를 사용하여 스타일링되었습니다. 커스텀 색상은 `tailwind.config.js`에 정의되어 있습니다:

```javascript
colors: {
  primary: {
    DEFAULT: '#E3002B',
    hover: '#c7002a',
    light: '#FFF5F7',
  },
  info: {
    DEFAULT: '#0066CC',
    light: '#E3F5FF',
  }
}
```

## 📝 타입 정의

모든 타입은 `src/types/index.ts`에 정의되어 있습니다:

- `Condition` - 조건 정보
- `ConditionGroup` - 조건 그룹 (AND로 연결)
- `ApprovalStep` - 결재 단계
- `ApprovalLineConfig` - 전체 결재 라인 설정
- `PolicyTarget` - 정책 적용 대상
- 기타 등등...

## 🔧 커스터마이징

### API 서버 변경

`src/services/api.ts`에서 API 베이스 URL을 변경할 수 있습니다.

### 메뉴 항목 변경

`src/components/ApprovalLineCustom.tsx`의 `MENU_ITEMS` 상수를 수정하세요.

### 스타일 변경

`tailwind.config.js`에서 테마를 커스터마이징하거나, 각 컴포넌트의 Tailwind 클래스를 수정하세요.

## 🚨 주의사항

1. **API 서버 필요**: 실제 동작을 위해서는 백엔드 API 서버가 필요합니다.
2. **Mock 데이터**: 개발 중에는 Mock 데이터를 사용할 수 있도록 `src/services/api.ts`를 수정할 수 있습니다.
3. **인증**: 실제 환경에서는 적절한 인증/인가 메커니즘을 구현해야 합니다.

## 📚 추가 문서

- [API 연동 가이드](docs/API_GUIDE.md) - API 엔드포인트 명세, Mock API 사용법
- [컴포넌트 가이드](docs/COMPONENTS.md) - 각 컴포넌트 사용법 및 Props 설명

## 🔍 주요 파일 설명

### 프론트엔드
- `src/components/ApprovalLineCustom.tsx` - 메인 컴포넌트, 전체 상태 관리
- `src/services/api.ts` - 실제 API 통신 서비스
- `src/services/mockApi.ts` - 개발용 Mock API 서비스
- `src/hooks/useApprovalLineConfig.ts` - 재사용 가능한 Custom Hook
- `src/types/index.ts` - TypeScript 타입 정의

### 설정 파일
- `vite.config.ts` - Vite 빌드 도구 설정
- `tailwind.config.js` - Tailwind CSS 커스텀 설정
- `tsconfig.json` - TypeScript 컴파일러 옵션

## 🐛 트러블슈팅

### 문제: API 요청이 실패합니다

**해결방법:**
1. `.env` 파일에서 `VITE_API_BASE_URL`이 올바른지 확인
2. 백엔드 서버가 실행 중인지 확인
3. CORS 설정 확인
4. 개발 중이라면 Mock API 사용: `mockApiService`로 임포트 변경

### 문제: 스타일이 적용되지 않습니다

**해결방법:**
1. `npm install`로 Tailwind CSS가 설치되었는지 확인
2. `src/index.css`에 Tailwind directives가 있는지 확인
3. 개발 서버 재시작

### 문제: TypeScript 에러가 발생합니다

**해결방법:**
1. `npm install`로 모든 패키지 설치 확인
2. `tsconfig.json` 설정 확인
3. VS Code의 경우 TypeScript 버전 확인 (Cmd/Ctrl + Shift + P → "TypeScript: Select TypeScript Version")

## 📄 라이선스

MIT License

## 👥 기여

이슈와 PR은 언제나 환영합니다!

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 등록해주세요.

=======
# KH1029
품의
>>>>>>> 3498662f9a163f9947dd69b84e43e6e7c3faa78e
