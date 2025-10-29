import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { expenseApi } from '@/services/expenseApi';
import { StatusBadge } from '@/components/expense/StatusBadge';
import { TypeBadge } from '@/components/expense/TypeBadge';
import { NewRequestModal } from '@/components/expense/NewRequestModal';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { RequestFilter, RequestStatus, RequestType } from '@/types/expense';

export function RequestList() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<RequestType | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['requests', 'list', statusFilter, typeFilter, search],
    queryFn: () => {
      const filter: RequestFilter = {};
      if (statusFilter !== 'all') filter.status = statusFilter;
      if (typeFilter !== 'all') filter.type = typeFilter;
      return expenseApi.getRequests({ ...filter, search }, 1, 50);
    },
  });

  const requests = data?.data?.items || [];

  // 통계 계산
  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === 'pending' || r.status === 'in_approval').length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">요청 목록</h1>
          <p className="text-sm text-gray-600 mt-1">모든 비용 요청을 확인하고 관리하세요</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors"
        >
          <Plus className="w-5 h-5" />
          새 요청
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600">전체</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600">진행중</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600">승인됨</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.approved}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600">반려됨</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="제목 검색..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as RequestStatus | 'all')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
            >
              <option value="all">전체 상태</option>
              <option value="draft">임시저장</option>
              <option value="pending">검토 대기</option>
              <option value="in_approval">승인 진행 중</option>
              <option value="approved">승인됨</option>
              <option value="rejected">반려됨</option>
              <option value="cancelled">취소됨</option>
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as RequestType | 'all')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
            >
              <option value="all">전체 유형</option>
              <option value="pre_purchase">🛒 구매 요청</option>
              <option value="pre_contract">📝 계약 요청</option>
              <option value="pre_budget">💰 예산 조정</option>
              <option value="post_personal">🧾 개인 비용</option>
              <option value="post_general">📋 일반 비용</option>
            </select>
          </div>
        </div>
      </div>

      {/* New Request Modal */}
      <NewRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">로딩 중...</div>
        ) : requests.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {search ? '검색 결과가 없습니다' : '요청 내역이 없습니다'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    제목
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    유형
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    금액
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    상태
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    작성자
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    작성일
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {requests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link
                        to={`/requests/${request.id}`}
                        className="text-sm font-medium text-gray-900 hover:text-[#E3002B]"
                      >
                        {request.title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">{request.departmentName}</p>
                    </td>
                    <td className="px-6 py-4">
                      <TypeBadge type={request.type} />
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {formatCurrency(request.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {request.createdByName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(request.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

