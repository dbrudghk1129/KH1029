import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 금액 포맷팅
export function formatCurrency(amount: number, currency: string = 'KRW'): string {
  if (currency === 'KRW') {
    return `${amount.toLocaleString('ko-KR')}원`;
  }
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
  }).format(amount);
}

// 날짜 포맷팅
export function formatDate(date: string | Date, formatStr: string = 'yyyy.MM.dd'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, formatStr, { locale: ko });
}

// 상대 시간 (예: "3일 전")
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInMs = now.getTime() - dateObj.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 1) return '방금 전';
  if (diffInMinutes < 60) return `${diffInMinutes}분 전`;
  if (diffInHours < 24) return `${diffInHours}시간 전`;
  if (diffInDays < 7) return `${diffInDays}일 전`;
  
  return formatDate(dateObj);
}

// 파일 크기 포맷팅
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// 상태 레이블
export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    draft: '임시저장',
    pending: '검토 대기',
    in_approval: '승인 진행 중',
    approved: '승인됨',
    rejected: '반려됨',
    cancelled: '취소됨',
    DRAFT: '임시저장',
    SUBMITTED: '제출됨',
    IN_APPROVAL: '결재중',
    APPROVED: '승인됨',
    REJECTED: '반려됨',
    PAID: '지급완료',
    CANCELLED: '취소됨',
  };
  return labels[status] || status;
}

// 상태 색상
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-700',
    pending: 'bg-blue-100 text-blue-700',
    in_approval: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-500',
    DRAFT: 'bg-gray-100 text-gray-800',
    SUBMITTED: 'bg-blue-100 text-blue-800',
    IN_APPROVAL: 'bg-yellow-100 text-yellow-800',
    APPROVED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
    PAID: 'bg-purple-100 text-purple-800',
    CANCELLED: 'bg-gray-100 text-gray-600',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// 요청 타입 레이블
export function getRequestTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    pre_contract: '계약 요청',
    pre_budget: '예산 조정',
    post_payment: '지급 요청',
    post_personal: '개인 비용',
    post_general: '일반 비용',
    PRE_CONTRACT: '계약 요청',
    PRE_BUDGET: '예산 조정',
    POST_PAYMENT: '지급 요청',
    POST_EXPENSE: '비용 정산',
  };
  return labels[type] || type;
}

// 요청 타입 색상
export function getRequestTypeColor(type: string): string {
  const colors: Record<string, string> = {
    pre_contract: 'bg-purple-100 text-purple-700',
    pre_budget: 'bg-indigo-100 text-indigo-700',
    post_payment: 'bg-blue-100 text-blue-700',
    post_personal: 'bg-green-100 text-green-700',
    post_general: 'bg-gray-100 text-gray-700',
    PRE_CONTRACT: 'bg-indigo-100 text-indigo-800',
    PRE_BUDGET: 'bg-cyan-100 text-cyan-800',
    POST_PAYMENT: 'bg-orange-100 text-orange-800',
    POST_EXPENSE: 'bg-pink-100 text-pink-800',
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
}

// 파일 확장자 추출
export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2);
}

// 이메일 유효성 검증
export function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// 사업자등록번호 포맷팅
export function formatBusinessNumber(number: string): string {
  if (!number) return '';
  const cleaned = number.replace(/\D/g, '');
  if (cleaned.length !== 10) return number;
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 5)}-${cleaned.slice(5)}`;
}

// 전화번호 포맷팅
export function formatPhoneNumber(phone: string): string {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
}

// Debounce 함수
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  // TODO: refine types later
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// 객체 deep clone
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

