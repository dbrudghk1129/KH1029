import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// TODO: refine types later
import { ArrowLeft, CreditCard, Plus, Users, Building2 } from 'lucide-react';

interface Budget {
  id: string;
  code: string;
  name: string;
  totalAmount: number;
  usedAmount: number;
  remainingAmount: number;
  department: string;
  status: 'active' | 'low' | 'exceeded';
}

interface CardTransaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  category: string;
  cardNumber: string;
  selected: boolean;
  department?: string;
  attendees?: string[];
}

export function ExpenseRequest() {
  const navigate = useNavigate();
  const [expenseType, setExpenseType] = useState<'personal' | 'general'>('personal');
  const [selectedCard, setSelectedCard] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
  
  // Mock 예산 목록
  const [budgets] = useState<Budget[]>([
    {
      id: 'budget-1',
      code: 'NWZ25-625960',
      name: 'WORKS AI 파일앗 프로그램 비용 신청',
      totalAmount: 9361000,
      usedAmount: 3274417,
      remainingAmount: 6086583,
      department: 'IT개발팀',
      status: 'active',
    },
    {
      id: 'budget-2',
      code: 'NWZ25-618047',
      name: '2025년 노무자문비용 지급의 건 김앤장',
      totalAmount: 13200000,
      usedAmount: 8800000,
      remainingAmount: 4400000,
      department: '인사팀',
      status: 'low',
    },
    {
      id: 'budget-3',
      code: 'NWZ25-618046',
      name: '2025년 노무자문비용 지급의 건 노무법인 랑',
      totalAmount: 7920000,
      usedAmount: 6600000,
      remainingAmount: 1320000,
      department: '인사팀',
      status: 'low',
    },
    {
      id: 'budget-4',
      code: 'NWZ24-604056',
      name: '[NWZ] 2024년 3월 통초회 비용 지급 건',
      totalAmount: 6090675,
      usedAmount: 6001765,
      remainingAmount: 88910,
      department: '마케팅본부',
      status: 'exceeded',
    },
  ]);
  
  // Mock 카드 거래 내역
  const [transactions, setTransactions] = useState<CardTransaction[]>([
    { id: '1', date: '2024-01-15', merchant: '스타벅스 강남점', amount: 15000, category: '식음료', cardNumber: '1234', selected: false },
    { id: '2', date: '2024-01-16', merchant: 'KTX', amount: 59800, category: '교통', cardNumber: '1234', selected: false },
    { id: '3', date: '2024-01-17', merchant: '호텔신라', amount: 180000, category: '숙박', cardNumber: '1234', selected: false },
    { id: '4', date: '2024-01-18', merchant: '올리브영', amount: 35000, category: '복리후생', cardNumber: '1234', selected: false },
    { id: '5', date: '2024-01-19', merchant: 'GS25 편의점', amount: 8500, category: '식음료', cardNumber: '1234', selected: false },
  ]);

  const [manualExpenses, setManualExpenses] = useState<any[]>([]);

  const toggleTransaction = (id: string) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, selected: !t.selected } : t
    ));
  };

  const toggleAllTransactions = () => {
    const allSelected = transactions.every(t => t.selected);
    setTransactions(transactions.map(t => ({ ...t, selected: !allSelected })));
  };

  const updateTransactionDepartment = (id: string, department: string) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, department } : t
    ));
  };

  const updateTransactionAttendees = (id: string, attendees: string) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, attendees: attendees.split(',').map(a => a.trim()) } : t
    ));
  };

  const addManualExpense = () => {
    setManualExpenses([...manualExpenses, {
      id: Date.now().toString(),
      date: '',
      merchant: '',
      amount: 0,
      category: '',
      department: '',
      attendees: [],
    }]);
  };

  const selectedTotal = transactions
    .filter(t => t.selected)
    .reduce((sum, t) => sum + t.amount, 0);

  const selectedCount = transactions.filter(t => t.selected).length;

  const getBudgetStatusColor = (status: Budget['status']) => {
    switch (status) {
      case 'active':
        return 'border-green-300 bg-green-50';
      case 'low':
        return 'border-yellow-300 bg-yellow-50';
      case 'exceeded':
        return 'border-red-300 bg-red-50';
    }
  };

  const getBudgetStatusText = (status: Budget['status']) => {
    switch (status) {
      case 'active':
        return '여유';
      case 'low':
        return '부족 예상';
      case 'exceeded':
        return '초과 위험';
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">비용 정산 요청</h1>
          <p className="text-sm text-gray-600 mt-1">할당된 예산을 선택하고 카드 사용 내역을 정산합니다</p>
        </div>
      </div>

      <div className="max-w-6xl space-y-6">
        {/* 예산 선택 */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">품의 정산</h2>
              <p className="text-sm text-gray-600 mt-1">
                정산할 예산을 선택하세요 {selectedBudget && `(${budgets.find(b => b.id === selectedBudget)?.code})`}
              </p>
            </div>
            <button
              onClick={() => navigate('/new/pre/budget')}
              className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
            >
              예산 조정 요청
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
              {budgets.map((budget) => {
                const usagePercent = (budget.usedAmount / budget.totalAmount) * 100;
                const isSelected = selectedBudget === budget.id;
                
                return (
                  <div
                    key={budget.id}
                    onClick={() => setSelectedBudget(budget.id)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : `${getBudgetStatusColor(budget.status)} hover:shadow-md`
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-gray-600 bg-white px-2 py-0.5 rounded">
                            {budget.code}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                            budget.status === 'active' 
                              ? 'bg-green-100 text-green-700'
                              : budget.status === 'low'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {getBudgetStatusText(budget.status)}
                          </span>
                          <span className="text-xs text-gray-500">{budget.department}</span>
                        </div>
                        
                        <h3 className="font-medium text-gray-900 mb-2">{budget.name}</h3>
                        
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">총 예산</span>
                            <span className="font-medium">{budget.totalAmount.toLocaleString()}원</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">집행액</span>
                            <span className="text-blue-600">{budget.usedAmount.toLocaleString()}원</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">잔액</span>
                            <span className={`font-bold ${
                              budget.remainingAmount > 1000000 
                                ? 'text-green-600' 
                                : budget.remainingAmount > 0 
                                ? 'text-yellow-600' 
                                : 'text-red-600'
                            }`}>
                              {budget.remainingAmount.toLocaleString()}원
                            </span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                usagePercent < 70 
                                  ? 'bg-green-500' 
                                  : usagePercent < 90 
                                  ? 'bg-yellow-500' 
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${Math.min(usagePercent, 100)}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {usagePercent.toFixed(1)}% 집행
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="ml-4">
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 예산 부족 경고 */}
                    {budget.status === 'exceeded' && (
                      <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded">
                        <p className="text-xs text-red-700">
                          ⚠️ 예산이 거의 소진되었습니다. 추가 집행 시 예산 조정이 필요할 수 있습니다.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!selectedBudget && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-800">
                  💡 정산할 예산을 먼저 선택해주세요. 예산이 부족한 경우 "예산 조정 요청"을 이용하세요.
                </p>
              </div>
            )}
          </div>
        </div>
        {/* 비용 유형 선택 (예산 선택 후에만 활성화) */}
        {selectedBudget && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              비용 유형 <span className="text-red-500">*</span>
            </label>
          <div className="flex gap-4">
            <button
              onClick={() => setExpenseType('personal')}
              className={`flex-1 px-4 py-3 border-2 rounded-lg transition-all ${
                expenseType === 'personal'
                  ? 'border-[#E3002B] bg-red-50 text-[#E3002B]'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="font-medium">개인 기업카드</div>
              <div className="text-xs mt-1">법인카드, 개인카드 사용 내역</div>
            </button>
            <button
              onClick={() => setExpenseType('general')}
              className={`flex-1 px-4 py-3 border-2 rounded-lg transition-all ${
                expenseType === 'general'
                  ? 'border-[#E3002B] bg-red-50 text-[#E3002B]'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="font-medium">일반 비용</div>
              <div className="text-xs mt-1">현금, 계좌이체 등</div>
            </button>
          </div>
        </div>
        )}

        {/* 카드 연동 (개인 기업카드 선택 시) */}
        {selectedBudget && expenseType === 'personal' && (
          <>
            {/* 카드 선택 & 기간 */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">카드 사용 내역 조회</h2>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    카드 선택
                  </label>
                  <select
                    value={selectedCard}
                    onChange={(e) => setSelectedCard(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">카드 선택</option>
                    <option value="card-1">신한 법인카드 (1234)</option>
                    <option value="card-2">국민 개인카드 (5678)</option>
                    <option value="card-3">삼성 법인카드 (9012)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    시작일
                  </label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    종료일
                  </label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                조회
              </button>
            </div>

            {/* 거래 내역 목록 */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-900">거래 내역</h2>
                  <span className="text-sm text-gray-600">
                    {selectedCount}개 선택 / 총 {transactions.length}개
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-blue-600">
                    {selectedTotal.toLocaleString()}원
                  </span>
                  <button
                    onClick={toggleAllTransactions}
                    className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
                  >
                    전체 선택
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-start gap-4">
                      {/* 체크박스 */}
                      <input
                        type="checkbox"
                        checked={transaction.selected}
                        onChange={() => toggleTransaction(transaction.id)}
                        className="mt-1 w-5 h-5 text-blue-600"
                      />

                      {/* 거래 정보 */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-medium text-gray-900">{transaction.merchant}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {transaction.date} · {transaction.category}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-semibold text-gray-900">
                              {transaction.amount.toLocaleString()}원
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              카드: ****{transaction.cardNumber}
                            </p>
                          </div>
                        </div>

                        {/* 선택된 경우 추가 입력 */}
                        {transaction.selected && (
                          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                  <Building2 className="w-4 h-4" />
                                  귀속 부서
                                </label>
                                <select
                                  value={transaction.department || ''}
                                  onChange={(e) => updateTransactionDepartment(transaction.id, e.target.value)}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">부서 선택</option>
                                  <option value="재무본부">재무본부</option>
                                  <option value="IT개발팀">IT개발팀</option>
                                  <option value="마케팅본부">마케팅본부</option>
                                  <option value="인사팀">인사팀</option>
                                </select>
                              </div>
                              
                              <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                  <Users className="w-4 h-4" />
                                  참석자
                                </label>
                                <input
                                  type="text"
                                  placeholder="이름1, 이름2 (쉼표로 구분)"
                                  onChange={(e) => updateTransactionAttendees(transaction.id, e.target.value)}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 수동 입력 (일반 비용) */}
        {selectedBudget && expenseType === 'general' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">비용 내역 추가</h2>
              <button
                onClick={addManualExpense}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                항목 추가
              </button>
            </div>
            
            <p className="text-sm text-gray-600">
              현금, 계좌이체 등 카드가 아닌 방법으로 지출한 비용을 입력하세요.
            </p>
          </div>
        )}

        {/* 제출 버튼 */}
        {selectedBudget && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600">선택된 항목</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {selectedCount}건 · {selectedTotal.toLocaleString()}원
                </p>
                {selectedBudget && selectedTotal > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    정산 후 잔액: {(budgets.find(b => b.id === selectedBudget)!.remainingAmount - selectedTotal).toLocaleString()}원
                  </p>
                )}
              </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                취소
              </button>
              <button
                className="px-6 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a]"
                disabled={selectedCount === 0}
              >
                {selectedCount}건 정산 요청
              </button>
            </div>
          </div>
          
          {/* 예산 초과 경고 */}
          {selectedBudget && selectedTotal > 0 && 
           budgets.find(b => b.id === selectedBudget)!.remainingAmount < selectedTotal && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded">
              <p className="text-sm text-red-800 font-medium mb-2">
                ⚠️ 예산 초과 경고
              </p>
              <p className="text-xs text-red-700 mb-3">
                선택한 비용({selectedTotal.toLocaleString()}원)이 잔여 예산을 초과합니다.
                예산 조정 후 다시 시도해주세요.
              </p>
              <button
                onClick={() => navigate('/new/pre/budget')}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700"
              >
                예산 조정 요청하기
              </button>
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}

