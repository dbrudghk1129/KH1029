# 컴포넌트 가이드

## 컴포넌트 구조

```
src/components/
├── ApprovalLineCustom.tsx          # 메인 컴포넌트
├── Sidebar.tsx                      # 사이드바
├── ConditionSection.tsx             # 조건 설정 섹션
├── ConditionRow.tsx                 # 개별 조건 행
├── ApprovalStepSection.tsx          # 결재 단계 섹션
├── AdditionalOptionsSection.tsx     # 추가 옵션 섹션
└── PolicyModal.tsx                  # 정책 적용 대상 모달
```

## 1. ApprovalLineCustom (메인 컴포넌트)

결재 라인 커스텀 설정 페이지의 메인 컴포넌트입니다.

### 주요 기능
- 전체 상태 관리
- API 연동 (저장/불러오기)
- 하위 컴포넌트 조합

### Props
없음 (최상위 컴포넌트)

### 사용 예시

```typescript
import { ApprovalLineCustom } from '@/components/ApprovalLineCustom';

function App() {
  return <ApprovalLineCustom />;
}
```

### 상태 관리

```typescript
const [conditionGroups, setConditionGroups] = useState<ConditionGroup[]>([...]);
const [approvalSteps, setApprovalSteps] = useState<ApprovalStep[]>([...]);
const [approvalLine, setApprovalLine] = useState('');
const [exceptUsers, setExceptUsers] = useState('');
const [additionalOptions, setAdditionalOptions] = useState<AdditionalOptions>({...});
const [policyTarget, setPolicyTarget] = useState<PolicyTarget>({...});
const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
const [isSaving, setIsSaving] = useState(false);
const [configId, setConfigId] = useState<string | undefined>();
```

## 2. Sidebar

사이드바 메뉴 컴포넌트입니다.

### Props

```typescript
interface SidebarProps {
  menuItems: MenuItem[];
  onMenuClick?: (id: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  active?: boolean;
}
```

### 사용 예시

```typescript
const menuItems = [
  { id: 'budget', label: '예산 관리' },
  { id: 'approval', label: '결재라인 설정', active: true },
];

<Sidebar 
  menuItems={menuItems} 
  onMenuClick={(id) => console.log(id)} 
/>
```

## 3. ConditionSection

조건 설정 섹션 컴포넌트입니다.

### Props

```typescript
interface ConditionSectionProps {
  conditionGroups: ConditionGroup[];
  onChange: (groups: ConditionGroup[]) => void;
}
```

### 주요 기능
- 조건 그룹 관리 (OR로 연결)
- 조건 추가/삭제
- AND/OR 연산자 표시

### 사용 예시

```typescript
<ConditionSection
  conditionGroups={conditionGroups}
  onChange={setConditionGroups}
/>
```

### 동작 방식

1. **조건 추가**: `+ AND condition` 버튼 클릭 시 현재 그룹에 조건 추가
2. **그룹 추가**: `+ OR condition` 버튼 클릭 시 새 조건 그룹 추가
3. **조건 삭제**: 각 조건의 삭제 버튼 클릭

## 4. ConditionRow

개별 조건을 표시하고 편집하는 컴포넌트입니다.

### Props

```typescript
interface ConditionRowProps {
  condition: Condition;
  onChange: (condition: Condition) => void;
  onDelete: () => void;
}
```

### 필드 옵션

```typescript
const FIELD_OPTIONS: ConditionField[] = ['금액', '부서', '프로젝트', '예산항목'];
```

### 연산자 옵션

```typescript
const OPERATOR_OPTIONS = [
  { value: '>', label: '보다 큰 (>)' },
  { value: '<', label: '보다 작은 (<)' },
  { value: '=', label: '같음 (=)' },
  { value: 'includes', label: '포함' },
  { value: 'excludes', label: '제외' },
];
```

### 사용 예시

```typescript
<ConditionRow
  condition={{
    id: '1',
    field: '금액',
    operator: '>',
    value: 5000000
  }}
  onChange={(c) => handleChange(c)}
  onDelete={() => handleDelete()}
/>
```

## 5. ApprovalStepSection

결재 단계 설정 섹션 컴포넌트입니다.

### Props

```typescript
interface ApprovalStepSectionProps {
  approvalSteps: ApprovalStep[];
  approvalLine: string;
  exceptUsers: string;
  onApprovalLineChange: (value: string) => void;
  onExceptUsersChange: (value: string) => void;
  onShowWizard: () => void;
}
```

### 주요 기능
- 승인자 태그 표시
- 승인 라인 텍스트 입력
- 제외자 텍스트 입력
- 결재 마법사 연동

### 사용 예시

```typescript
<ApprovalStepSection
  approvalSteps={approvalSteps}
  approvalLine={approvalLine}
  exceptUsers={exceptUsers}
  onApprovalLineChange={setApprovalLine}
  onExceptUsersChange={setExceptUsers}
  onShowWizard={() => alert('마법사 열기')}
/>
```

## 6. AdditionalOptionsSection

추가 설정 옵션 섹션 컴포넌트입니다.

### Props

```typescript
interface AdditionalOptionsSectionProps {
  options: AdditionalOptions;
  onChange: (options: AdditionalOptions) => void;
  onShowPolicyModal: () => void;
}
```

### 옵션 항목
- `allowSkipMemo`: 메모 생략 허용
- `allowApiMemoOnly`: API(Memo) 값만 허용

### 사용 예시

```typescript
<AdditionalOptionsSection
  options={additionalOptions}
  onChange={setAdditionalOptions}
  onShowPolicyModal={() => setModalOpen(true)}
/>
```

## 7. PolicyModal

정책 적용 대상 설정 모달 컴포넌트입니다.

### Props

```typescript
interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  policyTarget: PolicyTarget;
  onChange: (target: PolicyTarget) => void;
}
```

### 적용 대상 타입
- `all`: 전체 직원
- `corporation`: 법인별
- `department`: 본부별

### 주요 기능
- API로부터 법인/본부 목록 로드
- 라디오 버튼으로 타입 선택
- 체크박스/셀렉트로 상세 선택

### 사용 예시

```typescript
<PolicyModal
  isOpen={isPolicyModalOpen}
  onClose={() => setIsPolicyModalOpen(false)}
  policyTarget={policyTarget}
  onChange={setPolicyTarget}
/>
```

### 모달 외부 클릭 시 닫기

```typescript
<div 
  onClick={(e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }}
>
  {/* 모달 내용 */}
</div>
```

## Custom Hook

### useApprovalLineConfig

결재 라인 설정 관련 로직을 재사용 가능한 Hook으로 분리했습니다.

#### 사용 예시

```typescript
import { useApprovalLineConfig } from '@/hooks/useApprovalLineConfig';

function MyComponent() {
  const {
    conditionGroups,
    approvalSteps,
    approvalLine,
    exceptUsers,
    additionalOptions,
    policyTarget,
    isSaving,
    isLoading,
    error,
    setConditionGroups,
    setApprovalSteps,
    saveConfig,
    loadConfig,
  } = useApprovalLineConfig('config-id'); // 선택적 ID

  const handleSave = async () => {
    const success = await saveConfig('커스텀 결재라인');
    if (success) {
      alert('저장되었습니다!');
    }
  };

  return (
    <button onClick={handleSave} disabled={isSaving}>
      저장
    </button>
  );
}
```

## 스타일링 가이드

### Tailwind CSS 클래스 활용

```typescript
// 버튼
className="bg-primary text-white px-6 py-2.5 rounded font-semibold hover:bg-primary-hover"

// 입력 필드
className="px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"

// 섹션
className="mb-10 p-6 border border-dashed border-gray-300 rounded-lg bg-gray-50"

// 태그
className="bg-white border border-primary text-primary px-4 py-2 rounded-full text-xs font-semibold"
```

### 커스텀 색상

```javascript
// tailwind.config.js
colors: {
  primary: {
    DEFAULT: '#E3002B',
    hover: '#c7002a',
    light: '#FFF5F7',
  }
}
```

## 컴포넌트 확장 가이드

### 새로운 조건 필드 추가

1. `src/types/index.ts`에 타입 추가:

```typescript
export type ConditionField = '금액' | '부서' | '프로젝트' | '예산항목' | '신규필드';
```

2. `src/components/ConditionRow.tsx`에 옵션 추가:

```typescript
const FIELD_OPTIONS: ConditionField[] = [..., '신규필드'];
```

### 새로운 승인 단계 추가

`ApprovalStepSection.tsx`를 수정하여 다단계 승인 프로세스를 구현할 수 있습니다.

```typescript
const approvalSteps: ApprovalStep[] = [
  { step: 1, approvers: [...] },
  { step: 2, approvers: [...] },
  { step: 3, approvers: [...] },
];
```



