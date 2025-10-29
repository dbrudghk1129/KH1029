import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
// TODO: refine types later
import { ArrowLeft, Search, Upload } from 'lucide-react';
import { expenseApi } from '@/services/expenseApi';
import { approvalAdmin } from '@/services/approvalAdmin';
import { ApprovalPreview } from '@/components/expense/ApprovalPreview';
import { formatCurrency } from '@/lib/utils';

interface Budget {
  id: string;
  year: string;
  department: string;
  service: string;
  category: string;
  scopeType: string;
  currentAmount: number;
  usedAmount: number;
  remainingAmount: number;
}

export function BudgetAdjustment() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // 조회 조건
  const [searchYear, setSearchYear] = useState('2025');
  const [searchDept, setSearchDept] = useState('');
  const [searchService, setSearchService] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  // 선택된 예산
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);

  // 조정 요청 정보
  const [title, setTitle] = useState('');
  const [adjustmentType, setAdjustmentType] = useState<'increase' | 'decrease'>('increase');
  const [adjustmentAmount, setAdjustmentAmount] = useState('');
  const [reason, setReason] = useState('');
  const [departmentId, setDepartmentId] = useState('');

  // Mock 예산 목록
  const [budgetList] = useState<Budget[]>([
    {
      id: 'BUD-001',
      year: '2025년',
      department: 'Ops & Support',
      service: 'NWZ_공통',
      category: 'IT 비품',
      scopeType: '년',
      currentAmount: 6400000,
      usedAmount: 2100000,
      remainingAmount: 4300000,
    },
    {
      id: 'BUD-002',
      year: '2025년',
      department: 'Ops & Support',
      service: 'NWZ_공통',
      category: 'IT 비품',
      scopeType: '년',
      currentAmount: 12895000,
      usedAmount: 8200000,
      remainingAmount: 4695000,
    },
    {
      id: 'BUD-003',
      year: '2025년',
      department: 'Ops & Support',
      service: 'NWZ_공통',
      category: 'IT 비품',
      scopeType: '년',
      currentAmount: 131545,
      usedAmount: 50000,
      remainingAmount: 81545,
    },
    {
      id: 'BUD-004',
      year: '2025년',
      department: 'Ops & Support',
      service: 'NWZ_STAFF',
      category: 'IT 비품',
      scopeType: '년',
      currentAmount: 3121000,
      usedAmount: 1200000,
      remainingAmount: 1921000,
    },
    {
      id: 'BUD-005',
      year: '2025년',
      department: 'Ops & Support',
      service: 'NWZ_공통',
      category: 'IT 비품',
      scopeType: '년',
      currentAmount: 0,
      usedAmount: 0,
      remainingAmount: 0,
    },
  ]);

  // 결재라인 조회
  // TODO: refine types later
  const { data: approvalLineData } = useQuery({
    queryKey: ['approvalLine', departmentId, adjustmentAmount],
    queryFn: () =>
      approvalAdmin.getApprovalLine('pre_budget', departmentId, Number(adjustmentAmount)),
    enabled: !!departmentId && !!adjustmentAmount && Number(adjustmentAmount) > 0,
  });

  // 생성 Mutation
  const createMutation = useMutation({
    mutationFn: expenseApi.createRequest,
    onSuccess: (data) => {
      alert('예산 조정 요청이 성공적으로 생성되었습니다!');
      queryClient.invalidateQueries({ queryKey: ['requests'] });
      navigate(`/requests/${data.data?.id}`);
    },
    onError: (error) => {
      alert(`예산 조정 요청 생성 실패: ${error.message}`);
    },
  });

  const handleSearch = () => {
    // 실제로는 API 호출
    console.log('검색:', { searchYear, searchDept, searchService, searchCategory });
  };

  const handleSelectBudget = (budget: Budget) => {
    setSelectedBudget(budget);
    // 자동으로 제목 설정
    setTitle(`${budget.year} ${budget.department} - ${budget.service} 예산 조정`);
    // 부서 ID 자동 설정 (Mock: 실제로는 budget에서 가져옴)
    setDepartmentId('dept-001');
  };

  const handleSubmit = () => {
    if (!selectedBudget || !title || !adjustmentAmount || !reason) {
      alert('모든 필수 항목을 입력해주세요.');
      return;
    }

    // TODO: refine types later
    const newRequest = {
      type: 'pre_budget',
      title,
      amount: Number(adjustmentAmount),
      currency: 'KRW',
      description: reason,
      departmentId,
      metadata: {
        budgetId: selectedBudget.id,
        adjustmentType,
        currentAmount: selectedBudget.currentAmount,
        newAmount:
          adjustmentType === 'increase'
            ? selectedBudget.currentAmount + Number(adjustmentAmount)
            : selectedBudget.currentAmount - Number(adjustmentAmount),
      },
    } as any;
    createMutation.mutate(newRequest);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">예산 조정 요청</h1>
          <p className="text-sm text-gray-600 mt-1">기존 예산을 조회하고 증액/감액을 요청합니다</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* 예산 조회 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">예산 조회 선택</h2>

            {/* 검색 조건 */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    예산년도
                  </label>
                  <input
                    type="text"
                    value={searchYear}
                    onChange={(e) => setSearchYear(e.target.value)}
                    placeholder="2025년"
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">조직</label>
                  <input
                    type="text"
                    value={searchDept}
                    onChange={(e) => setSearchDept(e.target.value)}
                    placeholder="Ops & Support"
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">서비스</label>
                  <input
                    type="text"
                    value={searchService}
                    onChange={(e) => setSearchService(e.target.value)}
                    placeholder="NWZ_공통"
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">예산항목</label>
                  <input
                    type="text"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    placeholder="IT 비품"
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-3">
                <button
                  onClick={handleSearch}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
                >
                  <Search className="w-4 h-4" />
                  검색
                </button>
                <button
                  onClick={() => {
                    setSearchYear('2025');
                    setSearchDept('');
                    setSearchService('');
                    setSearchCategory('');
                  }}
                  className="px-4 py-1.5 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors"
                >
                  초기화
                </button>
              </div>
            </div>

            {/* 예산 목록 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        번호
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        조직
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        서비스
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        예산항목
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        투자항목
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                        특제단위
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-gray-700">
                        예산잔액
                      </th>
                      <th className="px-3 py-2 text-center text-xs font-semibold text-gray-700">
                        선정구분
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {budgetList.map((budget, index) => (
                      <tr
                        key={budget.id}
                        onClick={() => handleSelectBudget(budget)}
                        className={`cursor-pointer transition-colors ${
                          selectedBudget?.id === budget.id
                            ? 'bg-blue-50'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-3 py-2 text-gray-900">{index + 1}</td>
                        <td className="px-3 py-2 text-gray-900">{budget.department}</td>
                        <td className="px-3 py-2 text-gray-900">{budget.service}</td>
                        <td className="px-3 py-2 text-gray-900">{budget.category}</td>
                        <td className="px-3 py-2 text-gray-600">-</td>
                        <td className="px-3 py-2 text-gray-900">{budget.scopeType}</td>
                        <td className="px-3 py-2 text-right font-medium text-gray-900">
                          {formatCurrency(budget.currentAmount)}
                        </td>
                        <td className="px-3 py-2 text-center">
                          {selectedBudget?.id === budget.id ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 bg-green-500 text-white rounded-full text-xs">
                              ✓
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-gray-300 rounded-full text-xs"></span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="bg-gray-50 border-t border-gray-200 px-4 py-3 flex items-center justify-center gap-2">
                <button className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded">
                  ««
                </button>
                <button className="px-2 py-1 text-xs bg-[#E3002B] text-white rounded">1</button>
                <button className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded">
                  2
                </button>
                <button className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded">
                  3
                </button>
                <button className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded">
                  »»
                </button>
              </div>
            </div>
          </div>

          {/* 선택된 예산 정보 */}
          {selectedBudget && (
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-3">선택된 예산</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-blue-600 mb-1">조직</p>
                  <p className="text-sm font-medium text-blue-900">{selectedBudget.department}</p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 mb-1">서비스</p>
                  <p className="text-sm font-medium text-blue-900">{selectedBudget.service}</p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 mb-1">예산항목</p>
                  <p className="text-sm font-medium text-blue-900">{selectedBudget.category}</p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 mb-1">현재 예산</p>
                  <p className="text-sm font-bold text-blue-900">
                    {formatCurrency(selectedBudget.currentAmount)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 조정 요청 정보 */}
          {selectedBudget && (
            <>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">조정 요청 정보</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      제목 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="예: 2025년 IT개발팀 예산 증액 요청"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        조정 유형 <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="increase"
                            checked={adjustmentType === 'increase'}
                            onChange={(e) =>
                              setAdjustmentType(e.target.value as 'increase' | 'decrease')
                            }
                            className="mr-2"
                          />
                          <span className="text-sm">증액</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="decrease"
                            checked={adjustmentType === 'decrease'}
                            onChange={(e) =>
                              setAdjustmentType(e.target.value as 'increase' | 'decrease')
                            }
                            className="mr-2"
                          />
                          <span className="text-sm">감액</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        조정 금액 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={adjustmentAmount}
                        onChange={(e) => setAdjustmentAmount(e.target.value)}
                        placeholder="0"
                        min="0"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                      />
                    </div>
                  </div>

                  {adjustmentAmount && (
                    <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-600 mb-1">현재 예산</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {formatCurrency(selectedBudget.currentAmount)}
                          </p>
                        </div>
                        <div className="text-2xl text-gray-400">
                          {adjustmentType === 'increase' ? '+' : '-'}
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">조정 금액</p>
                          <p
                            className={`text-lg font-semibold ${
                              adjustmentType === 'increase' ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {formatCurrency(Number(adjustmentAmount))}
                          </p>
                        </div>
                        <div className="text-2xl text-gray-400">=</div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">조정 후 예산</p>
                          <p className="text-lg font-bold text-[#E3002B]">
                            {formatCurrency(
                              adjustmentType === 'increase'
                                ? selectedBudget.currentAmount + Number(adjustmentAmount)
                                : selectedBudget.currentAmount - Number(adjustmentAmount)
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      조정 사유 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={5}
                      placeholder="예산 조정이 필요한 상세 사유를 입력해주세요."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent resize-y"
                    />
                  </div>
                </div>
              </div>

              {/* 첨부파일 */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">첨부파일</h2>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">파일을 드래그 앤 드롭하거나 찾아보기</p>
                  <input type="file" multiple className="hidden" id="file-upload" />
                  <label
                    htmlFor="file-upload"
                    className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    파일 선택
                  </label>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => navigate(-1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors"
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? '생성 중...' : '예산 조정 요청 생성'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Approval Line Preview */}
        <div className="lg:col-span-1">
          {selectedBudget && (
            <>
              {/* TODO: refine types later */}
              <ApprovalPreview
                approvalLine={approvalLineData?.data?.approvalLine || []}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

