import React from 'react';
import type { ApprovalScope } from '@/types';

interface ScopeSelectorProps {
  selectedScope: ApprovalScope;
  onChange: (scope: ApprovalScope) => void;
}

const SCOPE_OPTIONS: { value: ApprovalScope; label: string; icon: string; description: string }[] = [
  { 
    value: '구매', 
    label: '구매 요청', 
    icon: '🛒',
    description: '물품/서비스 구매 요청 결재 (구매 → 계약 전 단계)'
  },
  { 
    value: '계약', 
    label: '계약 요청', 
    icon: '📝',
    description: '파트너 계약, 용역 계약 등의 계약 관련 결재'
  },
  { 
    value: '예산', 
    label: '예산 조정', 
    icon: '💰',
    description: '예산 증액/감액 요청 결재'
  },
  { 
    value: '비용', 
    label: '비용 정산', 
    icon: '🧾',
    description: '개인/법인카드 비용 정산 결재'
  },
  { 
    value: '휴가', 
    label: '휴가', 
    icon: '🏖️',
    description: '연차, 반차, 병가 등의 휴가 신청 결재'
  },
  { 
    value: '인사', 
    label: '인사', 
    icon: '👥',
    description: '채용, 승진, 전보 등의 인사 관련 결재'
  },
  { 
    value: '기타', 
    label: '기타', 
    icon: '📋',
    description: '위 항목에 해당하지 않는 기타 결재'
  },
];

export const ScopeSelector: React.FC<ScopeSelectorProps> = ({
  selectedScope,
  onChange,
}) => {
  return (
    <section className="mb-10 p-6 border-2 border-primary rounded-lg bg-white shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-1">
            결재 범위 선택
          </h2>
          <p className="text-sm text-gray-600">
            이 결재 라인이 적용될 범위를 선택하세요
          </p>
        </div>
        <div className="text-4xl">
          {SCOPE_OPTIONS.find(opt => opt.value === selectedScope)?.icon}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {SCOPE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`
              p-4 rounded-lg border-2 transition-all duration-200 text-left
              ${selectedScope === option.value
                ? 'border-primary bg-primary-light shadow-md scale-105'
                : 'border-gray-200 bg-white hover:border-primary hover:shadow'
              }
            `}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{option.icon}</span>
              <span className={`
                text-base font-bold
                ${selectedScope === option.value ? 'text-primary' : 'text-gray-800'}
              `}>
                {option.label}
              </span>
              {selectedScope === option.value && (
                <span className="ml-auto text-primary">✓</span>
              )}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              {option.description}
            </p>
          </button>
        ))}
      </div>

      {/* 선택된 범위 요약 */}
      <div className="mt-5 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-700">선택된 범위:</span>
          <span className="text-2xl">
            {SCOPE_OPTIONS.find(opt => opt.value === selectedScope)?.icon}
          </span>
          <span className="text-base font-bold text-primary">{selectedScope}</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {SCOPE_OPTIONS.find(opt => opt.value === selectedScope)?.description}
        </p>
      </div>
    </section>
  );
};

