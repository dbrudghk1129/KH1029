// 비용 요청 포털 타입 정의

// TODO: refine types later
export type RequestType =
  | 'pre_purchase'      // 사전: 구매 요청
  | 'pre_contract'      // 사전: 계약 요청
  | 'pre_budget'        // 사전: 예산 조정 요청
  | 'post_payment'      // 사후: 지급 요청 (계약 연계)
  | 'post_personal'     // 사후: 개인 비용
  | 'post_general';     // 사후: 일반 비용

export type RequestStatus =
  | 'draft'             // 임시저장
  | 'pending'           // 검토 대기
  | 'in_approval'       // 승인 진행 중
  | 'approved'          // 승인됨
  | 'rejected'          // 반려됨
  | 'cancelled';        // 취소됨

export type RecipientType = 'vendor' | 'employee' | 'internal';

export type Currency = 'KRW' | 'USD' | 'EUR' | 'JPY';

// 첨부파일
export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string; // mime type
  size: number; // bytes
  uploadedAt: string;
}

// 결재자 정보
export interface ApprovalStep {
  order: number;
  userId: string;
  role: string;
  displayName: string;
  approvedAt?: string;
  comments?: string;
}

// 계약 정보 (사전 승인 완료된 계약)
export interface Contract {
  id: string;
  requestId: string;
  vendorId: string;
  vendorName: string;
  title: string;
  amount: number;
  currency: Currency;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'terminated';
  createdAt: string;
}

// 업체 정보
export interface Vendor {
  id: string;
  name: string;
  businessNumber: string;  // 사업자등록번호
  representative: string;
  address: string;
  contact: string;
  email: string;
  accountNumber?: string;
  bankName?: string;
}

// 부서 정보
export interface Department {
  id: string;
  code: string;
  name: string;
}

// 프로젝트 정보
export interface Project {
  id: string;
  code: string;
  name: string;
  departmentId: string;
}

// 통합 Request 타입
export interface Request {
  id: string;
  type: RequestType;
  status: RequestStatus;
  title: string;
  description?: string;
  amount: number;
  currency: Currency;
  
  // 조직 정보
  departmentId: string;
  departmentName: string;
  projectId?: string;
  projectName?: string;
  
  // 수취인 정보
  recipientType: RecipientType;
  recipientId: string;
  recipientName: string;
  
  // 결재라인
  approvalLine: ApprovalStep[];
  
  // 생성자/일시
  createdById: string;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  
  // 첨부파일
  attachments?: Attachment[];
  
  // 메타데이터 (타입별 추가 정보)
  metadata?: Record<string, any>;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// 결재라인 조회 응답
export interface ApprovalLineResponse {
  approvalLine: ApprovalStep[];
}

// 요청 목록 필터
export interface RequestFilter {
  status?: RequestStatus;
  type?: RequestType;
  departmentId?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}


