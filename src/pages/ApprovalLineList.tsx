import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { apiService } from '@/services/api';
import { formatRelativeTime } from '@/lib/utils';
import type { ApprovalLineConfig, ApprovalScope } from '@/types';

export function ApprovalLineList() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterScope, setFilterScope] = useState<ApprovalScope | 'all'>('all');

  // 결재라인 목록 조회
  const { data, isLoading } = useQuery({
    queryKey: ['approvalLines', filterScope],
    queryFn: async () => {
      const response = await apiService.getApprovalLineConfigs(1, 100);
      if (response.success && response.data) {
        return response.data.items;
      }
      return [];
    },
  });

  const approvalLines = data || [];

  // 필터링
  const filteredLines = approvalLines.filter((line) => {
    const matchScope = filterScope === 'all' || line.scope === filterScope;
    const matchKeyword =
      !searchKeyword ||
      line.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      line.scope.includes(searchKeyword);
    return matchScope && matchKeyword;
  });

  const handleDelete = async (id: string) => {
    if (!confirm('이 결재라인 설정을 삭제하시겠습니까?')) return;
    
    const response = await apiService.deleteApprovalLineConfig(id);
    if (response.success) {
      alert('삭제되었습니다.');
      window.location.reload();
    } else {
      alert('삭제 실패: ' + response.error);
    }
  };

  const getScopeIcon = (scope: ApprovalScope) => {
    const icons: Record<ApprovalScope, string> = {
      구매: '🛒',
      계약: '📝',
      예산: '💰',
      비용: '🧾',
      휴가: '🏖️',
      인사: '👥',
      기타: '📋',
    };
    return icons[scope] || '📋';
  };

  const getScopeColor = (scope: ApprovalScope) => {
    const colors: Record<ApprovalScope, string> = {
      구매: 'bg-orange-100 text-orange-700',
      계약: 'bg-purple-100 text-purple-700',
      예산: 'bg-indigo-100 text-indigo-700',
      비용: 'bg-green-100 text-green-700',
      휴가: 'bg-blue-100 text-blue-700',
      인사: 'bg-pink-100 text-pink-700',
      기타: 'bg-gray-100 text-gray-700',
    };
    return colors[scope] || 'bg-gray-100 text-gray-700';
  };

  const getConditionSummary = (line: ApprovalLineConfig) => {
    if (line.conditionGroups.length === 0) return '조건 없음';
    const firstGroup = line.conditionGroups[0];
    if (firstGroup.conditions.length === 0) return '조건 없음';
    
    const conditions = firstGroup.conditions.map((c) => {
      const operatorMap: Record<string, string> = {
        '>': '초과',
        '<': '미만',
        '=': '같음',
        includes: '포함',
        excludes: '제외',
      };
      const value = typeof c.value === 'number' 
        ? c.value.toLocaleString() + '원'
        : c.value;
      return `${c.field} ${operatorMap[c.operator] || c.operator} ${value}`;
    });
    
    return conditions.slice(0, 2).join(', ') + (conditions.length > 2 ? ' 외' : '');
  };

  const getApprovalLineSummary = (line: ApprovalLineConfig) => {
    if (line.approvalSteps.length === 0) return '결재라인 미설정';
    
    const steps = line.approvalSteps[0]?.approvers?.map((a) => a.name).slice(0, 3) || [];
    return steps.join(' → ') + (line.approvalSteps[0]?.approvers?.length > 3 ? ' 외' : '');
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">결재라인 설정 관리</h1>
          <p className="text-sm text-gray-600 mt-1">설정된 결재라인 목록을 관리합니다</p>
        </div>
        <Link
          to="/approval-settings"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors"
        >
          <Plus className="w-5 h-5" />
          새 결재라인 설정
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 검색 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="이름 또는 타입으로 검색..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
            />
          </div>

          {/* 타입 필터 */}
          <div>
            <select
              value={filterScope}
              onChange={(e) => setFilterScope(e.target.value as ApprovalScope | 'all')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
            >
              <option value="all">전체 타입</option>
              <option value="구매">🛒 구매 요청</option>
              <option value="계약">📝 계약 요청</option>
              <option value="예산">💰 예산 조정</option>
              <option value="비용">🧾 비용 정산</option>
              <option value="휴가">🏖️ 휴가</option>
              <option value="인사">👥 인사</option>
              <option value="기타">📋 기타</option>
            </select>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-lg border border-gray-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-gray-700">
            <div className="col-span-1">번호</div>
            <div className="col-span-2">타입</div>
            <div className="col-span-2">이름</div>
            <div className="col-span-3">조건</div>
            <div className="col-span-2">결재라인</div>
            <div className="col-span-1">수정일</div>
            <div className="col-span-1 text-center">관리</div>
          </div>
        </div>

        {/* Body */}
        <div className="divide-y divide-gray-200">
          {isLoading ? (
            <div className="px-6 py-12 text-center text-gray-500">로딩 중...</div>
          ) : filteredLines.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-500">
              설정된 결재라인이 없습니다.
            </div>
          ) : (
            filteredLines.map((line, index) => (
              <div
                key={line.id || index}
                className="px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* 번호 */}
                  <div className="col-span-1 text-sm text-gray-900">{index + 1}</div>

                  {/* 타입 */}
                  <div className="col-span-2">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getScopeColor(
                        line.scope
                      )}`}
                    >
                      <span>{getScopeIcon(line.scope)}</span>
                      <span>{line.scope}</span>
                    </span>
                  </div>

                  {/* 이름 */}
                  <div className="col-span-2 text-sm font-medium text-gray-900">
                    {line.name}
                  </div>

                  {/* 조건 */}
                  <div className="col-span-3 text-sm text-gray-600">
                    {getConditionSummary(line)}
                  </div>

                  {/* 결재라인 */}
                  <div className="col-span-2 text-sm text-gray-600">
                    {getApprovalLineSummary(line)}
                  </div>

                  {/* 수정일 */}
                  <div className="col-span-1 text-xs text-gray-500">
                    {line.updatedAt ? formatRelativeTime(line.updatedAt) : '-'}
                  </div>

                  {/* 관리 */}
                  <div className="col-span-1 flex items-center justify-center gap-2">
                    <button
                      onClick={() => navigate(`/approval-settings?id=${line.id}`)}
                      className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="상세보기"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate(`/approval-settings?id=${line.id}&mode=edit`)}
                      className="p-1.5 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                      title="수정"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => line.id && handleDelete(line.id)}
                      className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {filteredLines.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              총 <span className="font-semibold text-gray-900">{filteredLines.length}</span>개의
              설정
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                이전
              </button>
              <button className="px-3 py-1 text-sm bg-[#E3002B] text-white rounded">1</button>
              <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                2
              </button>
              <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                다음
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


