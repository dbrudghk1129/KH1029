/**
 * 비용 요청 Mock API 서비스
 */

// TODO: refine types later
import type {
  Request,
  PaginatedResponse,
  RequestFilter,
  Contract,
  Vendor,
  ApiResponse,
  // ApprovalStep, // unused
} from '@/types/expense';

// Delay helper
// TODO: refine types later
const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

// Mock 데이터
const mockRequests: Request[] = [
  // 구매 요청 - 승인됨 (업체 선정 완료)
  {
    id: 'req-001',
    type: 'pre_purchase',
    status: 'approved',
    title: '개발팀 업무용 노트북 10대 구매',
    description: '신규 입사자 및 노후 장비 교체를 위한 업무용 노트북 구매\n\n- 모델: Apple MacBook Pro 16인치\n- 수량: 10대\n- 용도: 개발 업무용\n- 납품 희망일: 2024-02-15',
    amount: 30000000,
    currency: 'KRW',
    departmentId: 'dept-002',
    departmentName: 'IT개발팀',
    projectId: 'proj-003',
    projectName: '인프라 개선',
    recipientType: 'vendor',
    recipientId: 'vendor-002',
    recipientName: '(주)테크몰',
    approvalLine: [
      { order: 1, role: '작성자', displayName: '홍길동', userId: 'user-001' },
      { order: 2, role: '팀장', displayName: '김팀장', userId: 'user-002', approvedAt: '2024-01-15T09:30:00Z' },
      { order: 3, role: '실무협의', displayName: '이실무', userId: 'user-003', approvedAt: '2024-01-15T14:20:00Z' },
      { order: 4, role: '실/부장', displayName: '박부장', userId: 'user-004', approvedAt: '2024-01-16T10:15:00Z' },
      { order: 5, role: '조직장', displayName: '최조직장', userId: 'user-005', approvedAt: '2024-01-16T15:45:00Z' },
      { order: 6, role: '황옥님', displayName: '황옥님', userId: 'user-006', approvedAt: '2024-01-17T09:00:00Z' },
    ],
    createdById: 'user-001',
    createdByName: '홍길동',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-17T09:00:00Z',
    // TODO: refine types later
    attachments: [
      { name: '노트북_사양서.pdf', size: '2.3MB', url: '#' } as any,
      { name: '예산_계획서.xlsx', size: '156KB', url: '#' } as any,
    ],
    metadata: {
      category: 'IT지원팀 - 구매지원 (서비스)',
      itemName: 'Apple MacBook Pro 16인치',
      quantity: 10,
      unitPrice: 3000000,
      deliveryDate: '2024-02-15',
      // 업체 선정 정보
      vendors: [
        {
          name: '(주)테크몰',
          businessNumber: '123-45-67890',
          quotedAmount: 29500000,
          deliveryDate: '2024-02-10',
          evaluationScore: 95,
          notes: '최저가, 빠른 납품 가능',
          selected: true,
        },
        {
          name: '(주)컴퓨터마트',
          businessNumber: '234-56-78901',
          quotedAmount: 30200000,
          deliveryDate: '2024-02-15',
          evaluationScore: 88,
          notes: 'AS 우수',
          selected: false,
        },
        {
          name: '(주)디지털플러스',
          businessNumber: '345-67-89012',
          quotedAmount: 31000000,
          deliveryDate: '2024-02-20',
          evaluationScore: 82,
          notes: '정품 인증 확실',
          selected: false,
        },
      ],
    },
  },
  // 계약 요청 (구매 요청에서 연결됨)
  {
    id: 'req-002',
    type: 'pre_contract',
    status: 'in_approval',
    title: '개발팀 업무용 노트북 10대 구매 - 계약 체결',
    description: `구매 요청: 개발팀 업무용 노트북 10대 구매

신규 입사자 및 노후 장비 교체를 위한 업무용 노트북 구매

- 모델: Apple MacBook Pro 16인치
- 수량: 10대
- 용도: 개발 업무용
- 납품 희망일: 2024-02-15

[계약 상세]
- 계약 유형: 물품 공급 계약
- 공급자: (주)테크몰
- 계약 금액: 29,500,000원 (VAT 포함)
- 납품 일정: 계약 체결 후 7영업일 이내
- 품질 보증: 제조사 1년 무상 A/S
- 대금 지급: 납품 완료 후 30일 이내`,
    amount: 29500000,
    currency: 'KRW',
    departmentId: 'dept-002',
    departmentName: 'IT개발팀',
    projectId: 'proj-003',
    projectName: '인프라 개선',
    recipientType: 'vendor',
    recipientId: 'vendor-002',
    recipientName: '(주)테크몰',
    approvalLine: [
      { order: 1, role: '기안자', displayName: '홍길동', userId: 'user-001' },
      { order: 2, role: '실무협의', displayName: '이실무', userId: 'user-003', approvedAt: '2024-01-21T10:00:00Z' },
      { order: 3, role: '팀장', displayName: '김팀장', userId: 'user-002', approvedAt: '2024-01-21T14:30:00Z' },
      { order: 4, role: '실/부장', displayName: '박부장', userId: 'user-004' },
      { order: 5, role: '조직장', displayName: '최조직장', userId: 'user-005' },
      { order: 6, role: '황옥님', displayName: '황옥님', userId: 'user-006' },
    ],
    createdById: 'user-001',
    createdByName: '홍길동',
    createdAt: '2024-01-21T09:00:00Z',
    updatedAt: '2024-01-21T14:30:00Z',
    // TODO: refine types later
    attachments: [
      { name: '노트북_구매계약서_초안.pdf', size: '1.8MB', url: '#' } as any,
      { name: '(주)테크몰_사업자등록증.pdf', size: '256KB', url: '#' } as any,
      { name: '제품_사양서.pdf', size: '2.3MB', url: '#' } as any,
    ],
    metadata: {
      contractType: '구매',
      startDate: '2024-02-01',
      endDate: '2024-02-15',
      linkedPurchaseId: 'req-001', // 연결된 구매 요청
      // 계약서에서 추출된 정보
      contractDetails: {
        contractNumber: 'CON-2024-001',
        vendor: {
          name: '(주)테크몰',
          businessNumber: '123-45-67890',
          representative: '김대표',
          address: '서울특별시 강남구 테헤란로 123',
          contact: '02-1234-5678',
        },
        items: [
          {
            name: 'Apple MacBook Pro 16인치 (M3 Pro)',
            quantity: 10,
            unitPrice: 2950000,
            totalPrice: 29500000,
            specs: 'M3 Pro 12코어 CPU, 18코어 GPU, 36GB RAM, 512GB SSD',
          },
        ],
        paymentTerms: '납품 완료 후 30일 이내 계좌 이체',
        deliveryTerms: '계약 체결 후 7영업일 이내 납품',
        warrantyTerms: '제조사 1년 무상 A/S',
        specialTerms: [
          '초기 불량 발생 시 7일 이내 무상 교체',
          '납품 지연 시 일 1% 위약금 적용',
        ],
      },
      // 법무 검토 정보
      legalReview: {
        status: 'completed',
        reviewer: '법무팀 이변호사',
        reviewedAt: '2024-01-20T16:00:00Z',
        comments: '계약 조항 검토 완료. 승인 가능.',
      },
    },
  },
  {
    id: 'req-003',
    type: 'post_personal',
    status: 'approved',
    title: '서울-부산 출장 경비 정산',
    description: 'AI 컨퍼런스 참석 및 거래처 미팅',
    amount: 450000,
    currency: 'KRW',
    departmentId: 'dept-002',
    departmentName: 'IT개발팀',
    recipientType: 'employee',
    recipientId: 'user-004',
    recipientName: '박개발',
    approvalLine: [
      { order: 1, role: '작성자', displayName: '박개발', userId: 'user-004' },
      { order: 2, role: '팀장', displayName: '정팀장', userId: 'user-005', approvedAt: '2024-01-14T14:20:00Z' },
    ],
    createdById: 'user-004',
    createdByName: '박개발',
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
    metadata: {
      expenseType: 'travel',
      purpose: '출장',
    },
  },
  {
    id: 'req-004',
    type: 'pre_budget',
    status: 'pending',
    title: 'Q1 마케팅 예산 증액 요청',
    description: '신규 캠페인 런칭에 따른 추가 예산 필요',
    amount: 30000000,
    currency: 'KRW',
    departmentId: 'dept-003',
    departmentName: '마케팅본부',
    projectId: 'proj-002',
    projectName: '봄 시즌 캠페인',
    recipientType: 'internal',
    recipientId: 'dept-003',
    recipientName: '마케팅본부',
    approvalLine: [
      { order: 1, role: '작성자', displayName: '최마케터', userId: 'user-006' },
      { order: 2, role: '본부장', displayName: '강본부장', userId: 'user-007' },
      { order: 3, role: 'CFO', displayName: '조CFO', userId: 'user-008' },
    ],
    createdById: 'user-006',
    createdByName: '최마케터',
    createdAt: '2024-01-16T11:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
  },
];

const mockContracts: Contract[] = [
  {
    id: 'contract-001',
    requestId: 'req-001',
    vendorId: 'vendor-001',
    vendorName: '(주)테크솔루션',
    title: '회계시스템 개발 용역',
    amount: 85000000,
    currency: 'KRW',
    startDate: '2024-02-01',
    endDate: '2024-12-31',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
  },
];

const mockVendors: Vendor[] = [
  {
    id: 'vendor-001',
    name: '(주)테크솔루션',
    businessNumber: '123-45-67890',
    representative: '김대표',
    address: '서울시 강남구 테헤란로 123',
    contact: '02-1234-5678',
    email: 'contact@techsol.co.kr',
    accountNumber: '1234-567-890123',
    bankName: '신한은행',
  },
  {
    id: 'vendor-002',
    name: '(주)오피스몰',
    businessNumber: '234-56-78901',
    representative: '이대표',
    address: '서울시 마포구 월드컵북로 456',
    contact: '02-2345-6789',
    email: 'info@officemall.co.kr',
  },
];

interface Department {
  id: string;
  name: string;
  code: string;
}

interface Project {
  id: string;
  name: string;
  code: string;
  departmentId: string;
}

const mockDepartments: Department[] = [
  { id: 'dept-001', name: '재무본부', code: 'FIN' },
  { id: 'dept-002', name: 'IT개발팀', code: 'DEV' },
  { id: 'dept-003', name: '마케팅본부', code: 'MKT' },
  { id: 'dept-004', name: '인사팀', code: 'HR' },
  { id: 'dept-005', name: '영업본부', code: 'SALES' },
];

const mockProjects: Project[] = [
  { id: 'proj-001', name: '회계시스템 고도화', code: 'ACC-2024', departmentId: 'dept-001' },
  { id: 'proj-002', name: '봄 시즌 캠페인', code: 'MKT-Q1', departmentId: 'dept-003' },
  { id: 'proj-003', name: '모바일 앱 리뉴얼', code: 'APP-V2', departmentId: 'dept-002' },
];

// API Functions
export const expenseApi = {
  async getRequests(
    filter: RequestFilter = {},
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<PaginatedResponse<Request>>> {
    await delay(300);

    let filtered = [...mockRequests];

    // Apply filters
    if (filter.status) {
      filtered = filtered.filter(r => r.status === filter.status);
    }
    if (filter.type) {
      filtered = filtered.filter(r => r.type === filter.type);
    }
    if (filter.departmentId) {
      filtered = filtered.filter(r => r.departmentId === filter.departmentId);
    }
    if (filter.search) {
      const search = filter.search.toLowerCase();
      filtered = filtered.filter(
        r => r.title.toLowerCase().includes(search) || 
             r.description?.toLowerCase().includes(search)
      );
    }

    // Pagination
    const start = (page - 1) * limit;
    const end = start + limit;
    const items = filtered.slice(start, end);

    return {
      success: true,
      data: {
        items,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  },

  async getRequestById(id: string): Promise<ApiResponse<Request>> {
    await delay(200);

    const request = mockRequests.find(r => r.id === id);
    if (!request) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '요청을 찾을 수 없습니다.',
        },
      };
    }

    return {
      success: true,
      data: request,
    };
  },

  async createRequest(request: Omit<Request, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Request>> {
    await delay(500);

    const newRequest: Request = {
      ...request,
      id: `req-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockRequests.unshift(newRequest);

    return {
      success: true,
      data: newRequest,
    };
  },

  async updateRequest(id: string, updates: Partial<Request>): Promise<ApiResponse<Request>> {
    await delay(500);

    const index = mockRequests.findIndex(r => r.id === id);
    if (index === -1) {
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: '요청을 찾을 수 없습니다.',
        },
      };
    }

    const updated = {
      ...mockRequests[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    mockRequests[index] = updated;

    return {
      success: true,
      data: updated,
    };
  },

  async getContracts(): Promise<Contract[]> {
    await delay(200);
    return mockContracts;
  },

  async getVendors(): Promise<Vendor[]> {
    await delay(200);
    return mockVendors;
  },

  async getDepartments(): Promise<Department[]> {
    await delay(100);
    return mockDepartments;
  },

  async getProjects(): Promise<Project[]> {
    await delay(100);
    return mockProjects;
  },
};
