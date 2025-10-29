# API 연동 가이드

## 개발 환경 설정

### Mock API 사용하기

백엔드 API가 준비되지 않은 상황에서는 Mock API를 사용할 수 있습니다.

#### 1. API 서비스 교체

`src/services/api.ts` 대신 `src/services/mockApi.ts`를 사용하도록 변경:

```typescript
// src/components/ApprovalLineCustom.tsx 또는 src/hooks/useApprovalLineConfig.ts

// 실제 API 사용
import { apiService } from '@/services/api';

// Mock API 사용 (개발 중)
import { mockApiService as apiService } from '@/services/mockApi';
```

#### 2. Mock 데이터 커스터마이징

`src/services/mockApi.ts` 파일에서 Mock 데이터를 수정할 수 있습니다:

```typescript
const mockCorporations: Corporation[] = [
  { id: 'corp-1', name: '네오위즈' },
  { id: 'corp-2', name: '네오위즈 홀딩스' },
  // 추가...
];
```

## 실제 API 연동

### 환경 변수 설정

프로젝트 루트에 `.env` 파일 생성:

```env
VITE_API_BASE_URL=https://api.example.com/v1
```

### API 엔드포인트 명세

#### 1. 결재 라인 설정 목록 조회

```http
GET /api/approval-lines?page=1&pageSize=10
```

**Response:**
```json
{
  "items": [
    {
      "id": "config-1",
      "name": "고액 결재 라인",
      "conditionGroups": [...],
      "approvalSteps": [...],
      "approvalLine": "팀장 → 본부장 → 임원",
      "exceptUsers": "인턴, 수습",
      "additionalOptions": {
        "allowSkipMemo": false,
        "allowApiMemoOnly": true
      },
      "policyTarget": {
        "type": "all"
      },
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10
}
```

#### 2. 특정 결재 라인 설정 조회

```http
GET /api/approval-lines/:id
```

**Response:**
```json
{
  "id": "config-1",
  "name": "고액 결재 라인",
  "conditionGroups": [
    {
      "id": "group-1",
      "conditions": [
        {
          "id": "cond-1",
          "field": "금액",
          "operator": ">",
          "value": 5000000
        }
      ]
    }
  ],
  "approvalSteps": [
    {
      "step": 1,
      "approvers": [
        {
          "id": "user-1",
          "name": "김철수",
          "position": "대리",
          "department": "경영지원본부"
        }
      ]
    }
  ],
  "approvalLine": "팀장 → 본부장 → 임원",
  "exceptUsers": "인턴, 수습",
  "additionalOptions": {
    "allowSkipMemo": false,
    "allowApiMemoOnly": true
  },
  "policyTarget": {
    "type": "all"
  },
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### 3. 결재 라인 설정 생성

```http
POST /api/approval-lines
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "고액 결재 라인",
  "conditionGroups": [...],
  "approvalSteps": [...],
  "approvalLine": "팀장 → 본부장 → 임원",
  "exceptUsers": "인턴, 수습",
  "additionalOptions": {
    "allowSkipMemo": false,
    "allowApiMemoOnly": true
  },
  "policyTarget": {
    "type": "all"
  }
}
```

**Response:**
```json
{
  "id": "config-123",
  "name": "고액 결재 라인",
  ...
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### 4. 결재 라인 설정 수정

```http
PUT /api/approval-lines/:id
Content-Type: application/json
```

**Request Body:** (수정할 필드만 포함)
```json
{
  "name": "수정된 결재 라인",
  "approvalLine": "팀장 → 본부장"
}
```

#### 5. 결재 라인 설정 삭제

```http
DELETE /api/approval-lines/:id
```

**Response:**
```json
{
  "message": "결재 라인 설정이 삭제되었습니다."
}
```

#### 6. 법인 목록 조회

```http
GET /api/corporations
```

**Response:**
```json
[
  {
    "id": "corp-1",
    "name": "네오위즈"
  },
  {
    "id": "corp-2",
    "name": "네오위즈 홀딩스"
  }
]
```

#### 7. 본부 목록 조회

```http
GET /api/departments
```

**Response:**
```json
[
  {
    "id": "dept-1",
    "name": "경영지원본부"
  },
  {
    "id": "dept-2",
    "name": "개발본부"
  }
]
```

#### 8. 승인자 검색

```http
GET /api/approvers/search?q=김철수
```

**Response:**
```json
[
  {
    "id": "user-1",
    "name": "김철수",
    "position": "대리",
    "department": "경영지원본부"
  }
]
```

## 인증

### 토큰 저장

로그인 후 받은 토큰을 localStorage에 저장:

```typescript
localStorage.setItem('auth_token', 'your-jwt-token');
```

### 요청 헤더

모든 API 요청에 자동으로 Authorization 헤더가 추가됩니다:

```http
Authorization: Bearer your-jwt-token
```

### 인증 실패 처리

401 응답 시 자동으로 토큰을 삭제하고 로그인 페이지로 리다이렉트합니다.

## 에러 처리

### 에러 응답 형식

```json
{
  "success": false,
  "error": "에러 메시지"
}
```

### 클라이언트에서 처리

```typescript
const response = await apiService.createApprovalLineConfig(config);

if (response.success) {
  // 성공
  console.log(response.data);
} else {
  // 실패
  console.error(response.error);
  alert(response.error);
}
```

## 타입 정의

모든 API 관련 타입은 `src/types/index.ts`에 정의되어 있습니다.

### 주요 타입

- `ApprovalLineConfig` - 결재 라인 설정 전체 구조
- `ConditionGroup` - 조건 그룹 (OR로 연결)
- `Condition` - 개별 조건
- `ApprovalStep` - 결재 단계
- `Approver` - 승인자 정보
- `PolicyTarget` - 정책 적용 대상
- `ApiResponse<T>` - API 응답 래퍼

## 테스트

### Mock API 테스트

Mock API는 실제 네트워크 요청 없이 로컬에서 동작하며, 실제 API와 동일한 인터페이스를 제공합니다.

```typescript
import { mockApiService } from '@/services/mockApi';

// 테스트
const response = await mockApiService.getApprovalLineConfigs(1, 10);
console.log(response);
```

### 네트워크 지연 시뮬레이션

Mock API는 실제 API처럼 지연 시간을 시뮬레이션합니다 (200-500ms).

```typescript
// mockApi.ts 내부
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async getCorporations() {
  await delay(200); // 200ms 지연
  return { success: true, data: mockCorporations };
}
```



