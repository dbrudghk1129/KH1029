// 결재 범위 타입
export type ApprovalScope = '구매' | '계약' | '예산' | '비용' | '휴가' | '인사' | '기타';

// 조건 연산자 타입
export type ComparisonOperator = '>' | '<' | '=' | 'includes' | 'excludes';

// 조건 필드 타입
export type ConditionField = '금액' | '부서' | '프로젝트' | '예산항목';

// 논리 연산자
export type LogicOperator = 'AND' | 'OR';

// 조건 타입
export interface Condition {
  id: string;
  field: ConditionField;
  operator: ComparisonOperator;
  value: string | number;
}

// 조건 그룹 (AND로 연결된 조건들)
export interface ConditionGroup {
  id: string;
  conditions: Condition[];
}

// 승인자 정보
export interface Approver {
  id: string;
  name: string;
  position?: string;
  department?: string;
}

// 결재 단계
export interface ApprovalStep {
  step: number;
  approvers: Approver[];
  description?: string;
}

// 정책 적용 대상 타입
export type PolicyTargetType = 'all' | 'corporation' | 'department';

// 법인 타입
export interface Corporation {
  id: string;
  name: string;
}

// 본부 타입
export interface Department {
  id: string;
  name: string;
}

// 정책 적용 대상
export interface PolicyTarget {
  type: PolicyTargetType;
  corporations?: string[]; // corporation IDs
  departments?: string[]; // department IDs
}

// 추가 옵션
export interface AdditionalOptions {
  allowSkipMemo: boolean;
  allowApiMemoOnly: boolean;
}

// 결재 라인 설정 (전체)
export interface ApprovalLineConfig {
  id?: string;
  name: string;
  scope: ApprovalScope; // 결재 범위 (비용, 휴가 등)
  conditionGroups: ConditionGroup[]; // OR로 연결된 조건 그룹들
  approvalSteps: ApprovalStep[];
  approvalLine: string; // 승인 라인 텍스트
  exceptUsers: string; // 제외자 텍스트
  additionalOptions: AdditionalOptions;
  policyTarget: PolicyTarget;
  createdAt?: string;
  updatedAt?: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// 결재 라인 목록 조회 응답
export interface ApprovalLineListResponse {
  items: ApprovalLineConfig[];
  total: number;
  page: number;
  pageSize: number;
}


