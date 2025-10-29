# 빠른 시작 가이드

이 가이드는 프로젝트를 빠르게 시작하는 방법을 설명합니다.

## ⚡ 5분 만에 시작하기

### 1단계: 의존성 설치

```bash
npm install
```

### 2단계: 개발 서버 실행

```bash
npm run dev
```

브라우저에서 자동으로 `http://localhost:5173`이 열립니다.

### 3단계: Mock API로 개발 시작

백엔드가 없어도 바로 개발을 시작할 수 있습니다!

**Option A: 기본 설정 (실제 API 사용)**

별도 설정 없이 바로 사용 가능하지만, API 서버가 필요합니다.

**Option B: Mock API 사용 (권장)**

1. `src/components/ApprovalLineCustom.tsx` 파일을 엽니다.
2. 3번째 줄을 다음과 같이 수정합니다:

```typescript
// 변경 전
import { apiService } from '@/services/api';

// 변경 후
import { mockApiService as apiService } from '@/services/mockApi';
```

이제 Mock 데이터로 모든 기능을 테스트할 수 있습니다!

## 📋 주요 화면

### 조건 설정
- 금액, 부서, 프로젝트 등의 조건을 설정합니다.
- AND/OR 연산자로 복잡한 조건을 구성할 수 있습니다.

### 결재 단계 설정
- 승인자를 지정합니다.
- 승인 라인과 제외자를 설정합니다.

### 추가 옵션
- 메모 생략 허용 여부를 설정합니다.
- 정책 적용 대상을 선택합니다.

## 🎯 주요 작업

### 조건 추가하기

1. "조건 설정" 섹션으로 이동
2. `+ AND condition` 버튼 클릭 (같은 그룹에 조건 추가)
3. 또는 `+ OR condition` 버튼 클릭 (새 그룹 추가)

### 정책 대상 설정하기

1. "추가 설정 옵션" 섹션으로 이동
2. "전체 직원 대상 설정" 링크 클릭
3. 모달에서 적용 대상 선택:
   - 전체 직원
   - 법인별 (네오위즈, 네오위즈 홀딩스 등)
   - 본부별 (경영지원본부, 개발본부 등)

### 저장하기

상단 또는 하단의 "저장하기" 버튼을 클릭합니다.

Mock API 사용 시:
- 브라우저 콘솔에 저장된 데이터가 로그로 출력됩니다.
- 실제로는 메모리에만 저장되며, 페이지 새로고침 시 초기화됩니다.

실제 API 사용 시:
- 백엔드 서버에 데이터가 저장됩니다.
- 성공/실패 메시지가 알림으로 표시됩니다.

## 🔧 커스터마이징

### 조건 필드 추가

`src/types/index.ts` 파일에서 `ConditionField` 타입에 새 필드를 추가:

```typescript
export type ConditionField = '금액' | '부서' | '프로젝트' | '예산항목' | '새필드';
```

그리고 `src/components/ConditionRow.tsx`의 `FIELD_OPTIONS` 배열에 추가:

```typescript
const FIELD_OPTIONS: ConditionField[] = ['금액', '부서', '프로젝트', '예산항목', '새필드'];
```

### 스타일 변경

`tailwind.config.js`에서 색상을 변경:

```javascript
colors: {
  primary: {
    DEFAULT: '#E3002B',  // 원하는 색상으로 변경
    hover: '#c7002a',
    light: '#FFF5F7',
  }
}
```

### Mock 데이터 수정

`src/services/mockApi.ts`에서 Mock 데이터를 수정:

```typescript
const mockCorporations: Corporation[] = [
  { id: 'corp-1', name: '내 회사' },
  { id: 'corp-2', name: '자회사' },
];
```

## 🐛 문제 해결

### "Module not found" 에러

```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind CSS가 작동하지 않음

개발 서버를 재시작합니다:

```bash
# Ctrl+C로 서버 중지 후
npm run dev
```

### TypeScript 에러

VS Code를 사용하는 경우:
1. `Cmd/Ctrl + Shift + P`
2. "TypeScript: Restart TS Server" 선택

## 📚 다음 단계

- [API 연동 가이드](./API_GUIDE.md) - 실제 백엔드 API와 연동하기
- [컴포넌트 가이드](./COMPONENTS.md) - 각 컴포넌트 상세 설명
- [README.md](../README.md) - 전체 프로젝트 문서

## 💡 팁

1. **개발 중에는 Mock API 사용을 권장합니다** - 백엔드 준비를 기다리지 않고 바로 개발을 시작할 수 있습니다.

2. **React DevTools 설치** - Chrome/Firefox 확장 프로그램으로 컴포넌트 상태를 쉽게 디버깅할 수 있습니다.

3. **Tailwind CSS IntelliSense** - VS Code 확장 프로그램으로 Tailwind 클래스 자동완성을 사용할 수 있습니다.

4. **Hot Module Replacement (HMR)** - 코드 수정 시 자동으로 브라우저가 업데이트됩니다.

즐거운 개발 되세요! 🚀



