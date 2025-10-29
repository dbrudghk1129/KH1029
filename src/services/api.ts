import axios, { AxiosInstance } from 'axios';
import type {
  ApprovalLineConfig,
  ApprovalLineListResponse,
  ApiResponse,
  Corporation,
  Department,
  Approver,
} from '@/types';

// API 기본 설정
// TODO: refine types later
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:3000/api';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 요청 인터셉터 (인증 토큰 추가 등)
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 응답 인터셉터 (에러 처리)
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // 인증 실패 시 로그인 페이지로 리다이렉트
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // 결재 라인 설정 조회
  async getApprovalLineConfigs(
    page = 1,
    pageSize = 10
  ): Promise<ApiResponse<ApprovalLineListResponse>> {
    try {
      const response = await this.client.get('/approval-lines', {
        params: { page, pageSize },
      });
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '결재 라인 설정 조회에 실패했습니다.',
      };
    }
  }

  // 특정 결재 라인 설정 조회
  async getApprovalLineConfig(id: string): Promise<ApiResponse<ApprovalLineConfig>> {
    try {
      const response = await this.client.get(`/approval-lines/${id}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '결재 라인 설정 조회에 실패했습니다.',
      };
    }
  }

  // 결재 라인 설정 생성
  async createApprovalLineConfig(
    config: Omit<ApprovalLineConfig, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<ApprovalLineConfig>> {
    try {
      const response = await this.client.post('/approval-lines', config);
      return {
        success: true,
        data: response.data,
        message: '결재 라인 설정이 저장되었습니다.',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || '결재 라인 설정 저장에 실패했습니다.',
      };
    }
  }

  // 결재 라인 설정 수정
  async updateApprovalLineConfig(
    id: string,
    config: Partial<ApprovalLineConfig>
  ): Promise<ApiResponse<ApprovalLineConfig>> {
    try {
      const response = await this.client.put(`/approval-lines/${id}`, config);
      return {
        success: true,
        data: response.data,
        message: '결재 라인 설정이 수정되었습니다.',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || '결재 라인 설정 수정에 실패했습니다.',
      };
    }
  }

  // 결재 라인 설정 삭제
  async deleteApprovalLineConfig(id: string): Promise<ApiResponse<void>> {
    try {
      await this.client.delete(`/approval-lines/${id}`);
      return {
        success: true,
        message: '결재 라인 설정이 삭제되었습니다.',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '결재 라인 설정 삭제에 실패했습니다.',
      };
    }
  }

  // 법인 목록 조회
  async getCorporations(): Promise<ApiResponse<Corporation[]>> {
    try {
      const response = await this.client.get('/corporations');
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '법인 목록 조회에 실패했습니다.',
      };
    }
  }

  // 본부 목록 조회
  async getDepartments(): Promise<ApiResponse<Department[]>> {
    try {
      const response = await this.client.get('/departments');
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '본부 목록 조회에 실패했습니다.',
      };
    }
  }

  // 승인자 검색
  async searchApprovers(query: string): Promise<ApiResponse<Approver[]>> {
    try {
      const response = await this.client.get('/approvers/search', {
        params: { q: query },
      });
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || '승인자 검색에 실패했습니다.',
      };
    }
  }
}

// 싱글톤 인스턴스 생성
// 개발 중에는 Mock API 사용
import { mockApiService } from './mockApi';
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false'; // 기본값 true

export const apiService = USE_MOCK ? mockApiService : new ApiService();


