import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { expenseApi } from '@/services/expenseApi';
import { StatusBadge } from '@/components/expense/StatusBadge';
import { TypeBadge } from '@/components/expense/TypeBadge';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';

export function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['requests', 'recent'],
    queryFn: () => expenseApi.getRequests({}, 1, 5),
  });

  const requests = data?.data?.items || [];

  // 통계 (Mock)
  const stats = [
    { label: '진행 중', value: '3', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: '승인됨', value: '12', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: '이번 달', value: '15', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
          <p className="text-sm text-gray-600 mt-1">비용 요청 현황을 확인하세요</p>
        </div>
        <Link
          to="/new/pre/contract"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors"
        >
          <Plus className="w-5 h-5" />
          새 요청
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Requests */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">최근 요청</h2>
        </div>
        
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">로딩 중...</div>
        ) : requests.length === 0 ? (
          <div className="p-8 text-center text-gray-500">요청 내역이 없습니다</div>
        ) : (
          <div className="divide-y divide-gray-200">
            {requests.map((request) => (
              <Link
                key={request.id}
                to={`/requests/${request.id}`}
                className="block px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <TypeBadge type={request.type} />
                      <StatusBadge status={request.status} />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {request.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {request.departmentName} · {formatRelativeTime(request.createdAt)}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-lg font-semibold text-gray-900">
                      {formatCurrency(request.amount)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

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


