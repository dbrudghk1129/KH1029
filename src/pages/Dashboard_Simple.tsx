import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { NewRequestModal } from '@/components/expense/NewRequestModal';

export function DashboardSimple() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
          <p className="text-sm text-gray-600 mt-1">비용 요청 현황을 확인하세요</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors"
        >
          <Plus className="w-5 h-5" />
          새 요청
        </button>
      </div>

      {/* New Request Modal */}
      <NewRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">진행 중</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">3</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">승인됨</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">이번 달</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">15</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">최근 요청</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    계약 요청
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                    승인 진행 중
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  2024 회계시스템 개발 용역 계약
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  재무본부 · 2일 전
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="text-lg font-semibold text-gray-900">
                  85,000,000원
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 py-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    개인 비용
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    승인됨
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  서울-부산 출장 경비 정산
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  IT개발팀 · 3일 전
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="text-lg font-semibold text-gray-900">
                  450,000원
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200">
          <Link
            to="/requests"
            className="text-sm text-[#E3002B] hover:text-[#c7002a] font-medium"
          >
            전체 보기 →
          </Link>
        </div>
      </div>
    </div>
  );
}

