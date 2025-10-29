import { X, FileText, DollarSign, Receipt, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NewRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewRequestModal({ isOpen, onClose }: NewRequestModalProps) {
  if (!isOpen) return null;

  const requestTypes = [
    {
      type: 'pre_purchase',
      title: '구매 요청',
      description: '물품 또는 서비스 구매 요청',
      icon: ShoppingCart,
      color: 'bg-orange-50 text-orange-600',
      borderColor: 'border-orange-200 hover:border-orange-400',
      path: '/new/pre/purchase',
    },
    {
      type: 'pre_contract',
      title: '계약 요청',
      description: '신규 계약 체결을 위한 사전 승인 요청',
      icon: FileText,
      color: 'bg-purple-50 text-purple-600',
      borderColor: 'border-purple-200 hover:border-purple-400',
      path: '/new/pre/contract',
    },
    {
      type: 'post_expense',
      title: '비용 정산',
      description: '개인 또는 일반 비용 정산 요청',
      icon: Receipt,
      color: 'bg-green-50 text-green-600',
      borderColor: 'border-green-200 hover:border-green-400',
      path: '/new/post/expense',
    },
    {
      type: 'pre_budget',
      title: '예산 조정',
      description: '부서/프로젝트 예산 증액 또는 감액 요청',
      icon: DollarSign,
      color: 'bg-indigo-50 text-indigo-600',
      borderColor: 'border-indigo-200 hover:border-indigo-400',
      path: '/new/pre/budget',
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900">새 요청</h2>
              <p className="text-sm text-gray-600 mt-1">요청 유형을 선택해주세요</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* 사전 요청 */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                사전 요청 (Pre-Approval)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requestTypes.slice(0, 2).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.type}
                      to={item.path}
                      onClick={onClose}
                      className={`block p-6 border-2 ${item.borderColor} rounded-lg transition-all hover:shadow-md`}
                    >
                      <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* 구분선 */}
            <div className="border-t border-gray-200 my-4"></div>

            {/* 사후 정산 */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                사후 정산 (Post-Approval)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {requestTypes.slice(2, 4).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.type}
                      to={item.path}
                      onClick={onClose}
                      className={`block p-6 border-2 ${item.borderColor} rounded-lg transition-all hover:shadow-md`}
                    >
                      <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              💡 Tip: 각 요청 유형에 따라 자동으로 결재 라인이 설정됩니다
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

