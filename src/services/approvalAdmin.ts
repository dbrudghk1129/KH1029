/**
 * 결재라인 어드민 연동 서비스
 * 기존 결재라인 어드민 시스템과 연동하여 승인 라인을 조회합니다.
 */

import axios, { AxiosInstance } from 'axios';
// TODO: refine types later
import type {
  // ApprovalLineQuery, // not exported
  ApprovalLineResponse,
  ApiResponse,
} from '@/types/expense';

// TODO: refine types later
const APPROVAL_ADMIN_URL = (import.meta.env.VITE_APPROVAL_ADMIN_URL as string) || 'http://localhost:3000/api';
const APPROVAL_ADMIN_TOKEN = (import.meta.env.VITE_APPROVAL_ADMIN_TOKEN as string) || '';
const USE_MOCK = (import.meta.env.VITE_USE_MOCK_API as string) === 'true';

class ApprovalAdminService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: APPROVAL_ADMIN_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${APPROVAL_ADMIN_TOKEN}`,
      },
    });
  }

  /**
   * 결재 라인 조회
   * @param type 요청 타입
   * @param departmentId 부서 ID
   * @param amount 금액
   * @returns 결재자 목록
   */
  async getApprovalLine(type: string, departmentId: string, amount: number): Promise<ApiResponse<ApprovalLineResponse>> {
    const query = { type, dept: departmentId, amount };
    
    // Mock 모드일 경우 Mock 데이터 반환
    if (USE_MOCK || true) {  // 현재는 항상 Mock 사용
      return this.getMockApprovalLine(query);
    }

    try {
      const response = await this.client.get<ApprovalLineResponse>('/approval-line', {
        params: query,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      console.error('결재 라인 조회 실패:', error);
      return {
        success: false,
        error: {
          code: 'FETCH_ERROR',
          message: error.response?.data?.message || '결재 라인 조회에 실패했습니다.',
        },
      };
    }
  }

  /**
   * Mock 결재 라인 생성
   * 실제 API가 준비되기 전까지 사용
   */
  private async getMockApprovalLine(query: any): Promise<ApiResponse<ApprovalLineResponse>> {
    // 지연 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 300));

    const { type, amount } = query;

    // 금액에 따른 결재 라인 생성 로직
    const approvalLine: any[] = [];

    // 공통: 작성자 + 팀장
    approvalLine.push(
      { order: 1, userId: 'user-001', role: '작성자', displayName: '홍길동' },
      { order: 2, userId: 'user-002', role: '팀장', displayName: '김팀장' }
    );

    // 요청 타입별 결재 라인 설정
    switch (type) {
      case 'pre_purchase': // 구매 요청
        if (amount < 500000) {
          // ~50만원: 작성자 → 팀장
          // 이미 추가됨
        } else if (amount < 1000000) {
          // 50~100만원: 작성자 → 팀장 → 실무협의
          approvalLine.push({ order: 3, userId: 'user-003', role: '실무협의', displayName: '이실무' });
        } else if (amount < 2000000) {
          // 100~200만원: 작성자 → 실무협의 → 팀장 → 실/부장
          approvalLine.push(
            { order: 3, userId: 'user-003', role: '실무협의', displayName: '이실무' },
            { order: 4, userId: 'user-004', role: '실/부장', displayName: '박부장' }
          );
        } else {
          // 200만원~: 작성자 → 실무협의 → 팀장 → 실/부장 → 조직장 → 황옥님 승인
          approvalLine.push(
            { order: 3, userId: 'user-003', role: '실무협의', displayName: '이실무' },
            { order: 4, userId: 'user-004', role: '실/부장', displayName: '박부장' },
            { order: 5, userId: 'user-005', role: '조직장', displayName: '최조직장' },
            { order: 6, userId: 'user-006', role: '황옥님', displayName: '황옥님' }
          );
        }
        break;

      case 'pre_contract': // 계약 요청
        // 금액 무관: 기안자 → 실무협의 → 팀장 → 실/부장 → 조직장 → 황옥님 승인
        approvalLine.push(
          { order: 3, userId: 'user-003', role: '실무협의', displayName: '이실무' },
          { order: 4, userId: 'user-004', role: '실/부장', displayName: '박부장' },
          { order: 5, userId: 'user-005', role: '조직장', displayName: '최조직장' },
          { order: 6, userId: 'user-006', role: '황옥님', displayName: '황옥님' }
        );
        break;

      case 'pre_budget': // 예산 조정
        if (amount < 10000000) {
          // ~1,000만원: 기안자 → 팀장 → 본부장
          approvalLine.push({ order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' });
        } else if (amount < 50000000) {
          // 1,000~5,000만원: 기안자 → 팀장 → 본부장 → CFO
          approvalLine.push(
            { order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' },
            { order: 4, userId: 'user-005', role: 'CFO', displayName: '조CFO' }
          );
        } else {
          // 5,000만원~: 기안자 → 팀장 → 본부장 → CFO → CEO
          approvalLine.push(
            { order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' },
            { order: 4, userId: 'user-005', role: 'CFO', displayName: '조CFO' },
            { order: 5, userId: 'user-006', role: 'CEO', displayName: '최CEO' }
          );
        }
        break;

      case 'post_personal': // 비용 정산 (개인)
      case 'post_general': // 비용 정산 (일반)
        if (amount < 1000000) {
          // ~100만원: 작성자 → 팀장
          // 이미 추가됨
        } else if (amount < 5000000) {
          // 100~500만원: 작성자 → 팀장 → 본부장
          approvalLine.push({ order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' });
        } else {
          // 500만원~: 작성자 → 팀장 → 본부장 → CFO
          approvalLine.push(
            { order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' },
            { order: 4, userId: 'user-005', role: 'CFO', displayName: '조CFO' }
          );
        }
        break;

      default:
        // 기본: 금액 기준
        if (amount >= 5000000) {
          approvalLine.push({ order: 3, userId: 'user-003', role: '본부장', displayName: '이본부장' });
        }
        if (amount >= 10000000) {
          approvalLine.push({ order: 4, userId: 'user-004', role: '임원', displayName: '박임원' });
        }
        if (amount >= 50000000) {
          approvalLine.push({ order: 5, userId: 'user-005', role: 'CFO', displayName: '조CFO' });
        }
        if (amount >= 100000000) {
          approvalLine.push({ order: 6, userId: 'user-006', role: 'CEO', displayName: '최CEO' });
        }
        break;
    }

    return {
      success: true,
      data: { approvalLine },
    };
  }
}

export const approvalAdminService = new ApprovalAdminService();
export const approvalAdmin = approvalAdminService;

