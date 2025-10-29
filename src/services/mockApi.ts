/**
 * Mock API Service
 * 개발 중 백엔드 API가 준비되지 않았을 때 사용할 수 있는 Mock 데이터
 */
import type {
  ApprovalLineConfig,
  ApprovalLineListResponse,
  ApiResponse,
  Corporation,
  Department,
  Approver,
} from '@/types';

// Mock 데이터
const mockCorporations: Corporation[] = [
  { id: 'corp-1', name: '네오위즈' },
  { id: 'corp-2', name: '네오위즈 홀딩스' },
];

const mockDepartments: Department[] = [
  { id: 'dept-1', name: '경영지원본부' },
  { id: 'dept-2', name: '개발본부' },
  { id: 'dept-3', name: '사업본부' },
  { id: 'dept-4', name: '마케팅본부' },
];

const mockApprovers: Approver[] = [
  { id: 'user-1', name: '김철수', position: '대리', department: '경영지원본부' },
  { id: 'user-2', name: '이영희', position: '과장', department: '개발본부' },
  { id: 'user-3', name: '박민수', position: '차장', department: '사업본부' },
  { id: 'user-4', name: '정수진', position: '부장', department: '마케팅본부' },
];

const mockApprovalLineConfigs: ApprovalLineConfig[] = [
  // 구매 요청 - 50만원 미만
  {
    id: 'config-purchase-1',
    name: '구매 요청 (50만원 미만)',
    scope: '구매',
    conditionGroups: [
      {
        id: 'group-1',
        conditions: [
          {
            id: 'cond-1',
            field: '금액',
            operator: '<',
            value: 500000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '작성자' },
          { id: 'user-2', name: '팀장' },
        ],
      },
    ],
    approvalLine: '작성자 → 팀장',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 구매 요청 - 50~100만원
  {
    id: 'config-purchase-2',
    name: '구매 요청 (50~100만원)',
    scope: '구매',
    conditionGroups: [
      {
        id: 'group-2',
        conditions: [
          {
            id: 'cond-2-1',
            field: '금액',
            operator: '>',
            value: 500000,
          },
          {
            id: 'cond-2-2',
            field: '금액',
            operator: '<',
            value: 1000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '작성자' },
          { id: 'user-2', name: '팀장' },
          { id: 'user-3', name: '실무협의' },
        ],
      },
    ],
    approvalLine: '작성자 → 팀장 → 실무협의',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 구매 요청 - 100~200만원
  {
    id: 'config-purchase-3',
    name: '구매 요청 (100~200만원)',
    scope: '구매',
    conditionGroups: [
      {
        id: 'group-3',
        conditions: [
          {
            id: 'cond-3-1',
            field: '금액',
            operator: '>',
            value: 1000000,
          },
          {
            id: 'cond-3-2',
            field: '금액',
            operator: '<',
            value: 2000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '작성자' },
          { id: 'user-2', name: '실무협의' },
          { id: 'user-3', name: '팀장' },
          { id: 'user-4', name: '실/부장' },
        ],
      },
    ],
    approvalLine: '작성자 → 실무협의 → 팀장 → 실/부장',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 구매 요청 - 200만원 이상
  {
    id: 'config-purchase-4',
    name: '구매 요청 (200만원 이상)',
    scope: '구매',
    conditionGroups: [
      {
        id: 'group-4',
        conditions: [
          {
            id: 'cond-4',
            field: '금액',
            operator: '>',
            value: 2000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '작성자' },
          { id: 'user-2', name: '실무협의' },
          { id: 'user-3', name: '팀장' },
          { id: 'user-4', name: '실/부장' },
          { id: 'user-5', name: '조직장' },
          { id: 'user-6', name: '황옥님' },
        ],
      },
    ],
    approvalLine: '작성자 → 실무협의 → 팀장 → 실/부장 → 조직장 → 황옥님 승인',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 계약 요청 (금액 무관)
  {
    id: 'config-contract-1',
    name: '계약 요청 (금액 무관)',
    scope: '계약',
    conditionGroups: [
      {
        id: 'group-5',
        conditions: [],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '기안자' },
          { id: 'user-2', name: '실무협의' },
          { id: 'user-3', name: '팀장' },
          { id: 'user-4', name: '실/부장' },
          { id: 'user-5', name: '조직장' },
          { id: 'user-6', name: '황옥님' },
        ],
      },
    ],
    approvalLine: '기안자 → 실무협의 → 팀장 → 실/부장 → 조직장 → 황옥님 승인',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 예산 조정 - 1,000만원 미만
  {
    id: 'config-budget-1',
    name: '예산 조정 (1,000만원 미만)',
    scope: '예산',
    conditionGroups: [
      {
        id: 'group-6',
        conditions: [
          {
            id: 'cond-6',
            field: '금액',
            operator: '<',
            value: 10000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '기안자' },
          { id: 'user-2', name: '팀장' },
          { id: 'user-3', name: '본부장' },
        ],
      },
    ],
    approvalLine: '기안자 → 팀장 → 본부장',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 예산 조정 - 1,000~5,000만원
  {
    id: 'config-budget-2',
    name: '예산 조정 (1,000~5,000만원)',
    scope: '예산',
    conditionGroups: [
      {
        id: 'group-7',
        conditions: [
          {
            id: 'cond-7-1',
            field: '금액',
            operator: '>',
            value: 10000000,
          },
          {
            id: 'cond-7-2',
            field: '금액',
            operator: '<',
            value: 50000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '기안자' },
          { id: 'user-2', name: '팀장' },
          { id: 'user-3', name: '본부장' },
          { id: 'user-4', name: 'CFO' },
        ],
      },
    ],
    approvalLine: '기안자 → 팀장 → 본부장 → CFO',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // 예산 조정 - 5,000만원 이상
  {
    id: 'config-budget-3',
    name: '예산 조정 (5,000만원 이상)',
    scope: '예산',
    conditionGroups: [
      {
        id: 'group-8',
        conditions: [
          {
            id: 'cond-8',
            field: '금액',
            operator: '>',
            value: 50000000,
          },
        ],
      },
    ],
    approvalSteps: [
      {
        step: 1,
        approvers: [
          { id: 'user-1', name: '기안자' },
          { id: 'user-2', name: '팀장' },
          { id: 'user-3', name: '본부장' },
          { id: 'user-4', name: 'CFO' },
          { id: 'user-5', name: 'CEO' },
        ],
      },
    ],
    approvalLine: '기안자 → 팀장 → 본부장 → CFO → CEO',
    exceptUsers: '',
    additionalOptions: {
      allowSkipMemo: false,
      allowApiMemoOnly: false,
    },
    policyTarget: {
      type: 'all',
    },
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// 지연 시뮬레이션 함수
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class MockApiService {
  private configs: ApprovalLineConfig[] = [...mockApprovalLineConfigs];

  async getApprovalLineConfigs(
    page = 1,
    pageSize = 10
  ): Promise<ApiResponse<ApprovalLineListResponse>> {
    await delay(500);

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const items = this.configs.slice(start, end);

    return {
      success: true,
      data: {
        items,
        total: this.configs.length,
        page,
        pageSize,
      },
    };
  }

  async getApprovalLineConfig(id: string): Promise<ApiResponse<ApprovalLineConfig>> {
    await delay(300);

    const config = this.configs.find((c) => c.id === id);

    if (config) {
      return {
        success: true,
        data: config,
      };
    }

    return {
      success: false,
      error: '결재 라인 설정을 찾을 수 없습니다.',
    };
  }

  async createApprovalLineConfig(
    config: Omit<ApprovalLineConfig, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<ApprovalLineConfig>> {
    await delay(500);

    const newConfig: ApprovalLineConfig = {
      ...config,
      id: `config-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.configs.push(newConfig);

    return {
      success: true,
      data: newConfig,
      message: '결재 라인 설정이 저장되었습니다.',
    };
  }

  async updateApprovalLineConfig(
    id: string,
    config: Partial<ApprovalLineConfig>
  ): Promise<ApiResponse<ApprovalLineConfig>> {
    await delay(500);

    const index = this.configs.findIndex((c) => c.id === id);

    if (index === -1) {
      return {
        success: false,
        error: '결재 라인 설정을 찾을 수 없습니다.',
      };
    }

    this.configs[index] = {
      ...this.configs[index],
      ...config,
      updatedAt: new Date().toISOString(),
    };

    return {
      success: true,
      data: this.configs[index],
      message: '결재 라인 설정이 수정되었습니다.',
    };
  }

  async deleteApprovalLineConfig(id: string): Promise<ApiResponse<void>> {
    await delay(300);

    const index = this.configs.findIndex((c) => c.id === id);

    if (index === -1) {
      return {
        success: false,
        error: '결재 라인 설정을 찾을 수 없습니다.',
      };
    }

    this.configs.splice(index, 1);

    return {
      success: true,
      message: '결재 라인 설정이 삭제되었습니다.',
    };
  }

  async getCorporations(): Promise<ApiResponse<Corporation[]>> {
    await delay(200);

    return {
      success: true,
      data: mockCorporations,
    };
  }

  async getDepartments(): Promise<ApiResponse<Department[]>> {
    await delay(200);

    return {
      success: true,
      data: mockDepartments,
    };
  }

  async searchApprovers(query: string): Promise<ApiResponse<Approver[]>> {
    await delay(300);

    const filtered = mockApprovers.filter(
      (approver) =>
        approver.name.includes(query) ||
        approver.department?.includes(query) ||
        approver.position?.includes(query)
    );

    return {
      success: true,
      data: filtered,
    };
  }
}

export const mockApiService = new MockApiService();


