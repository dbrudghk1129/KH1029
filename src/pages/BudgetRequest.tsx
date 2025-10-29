import { useState } from 'react';
// TODO: refine types later
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function BudgetRequest() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [currentBudget, setCurrentBudget] = useState('');
  const [requestedBudget, setRequestedBudget] = useState('');
  const [reason, setReason] = useState('');

  const adjustmentAmount = Number(requestedBudget) - Number(currentBudget);

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">예산 조정 요청</h1>
          <p className="text-sm text-gray-600 mt-1">부서 또는 프로젝트 예산 증액/감액을 요청합니다</p>
        </div>
      </div>

      <div className="max-w-3xl">
        <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: Q1 마케팅 예산 증액 요청"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                현재 예산
              </label>
              <input
                type="number"
                value={currentBudget}
                onChange={(e) => setCurrentBudget(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                조정 후 예산
              </label>
              <input
                type="number"
                value={requestedBudget}
                onChange={(e) => setRequestedBudget(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B]"
              />
            </div>
          </div>

          {adjustmentAmount !== 0 && !isNaN(adjustmentAmount) && (
            <div className={`p-4 rounded-lg ${adjustmentAmount > 0 ? 'bg-blue-50' : 'bg-red-50'}`}>
              <p className="text-sm font-medium">
                {adjustmentAmount > 0 ? '증액' : '감액'}: {Math.abs(adjustmentAmount).toLocaleString()}원
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              조정 사유 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={6}
              placeholder="예산 조정이 필요한 이유를 상세히 작성해주세요..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button className="flex-1 px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a]">
              제출
            </button>
            <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              임시저장
            </button>
            <button onClick={() => navigate(-1)} className="px-4 py-2 text-gray-600 hover:text-gray-900">
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


