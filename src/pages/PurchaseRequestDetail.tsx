import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, User, Building2 } from 'lucide-react';

export function PurchaseRequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock 데이터 (실제로는 API에서 가져옴)
  const request = {
    id: id,
    summary: '개발팀 노트북 10대 구매',
    status: 'approved',
    category: 'IT지원팀 - 구매지원 (서비스)',
    itemName: 'Apple MacBook Pro 16인치 M3 Pro',
    quantity: 10,
    unitPrice: 3500000,
    totalAmount: 35000000,
    vendorName: '(주)애플코리아',
    deliveryDate: '2024-02-15',
    description: '신입 개발자 10명 입사 예정으로 인한 노트북 구매 필요',
    createdAt: '2024-01-15',
    createdBy: '홍길동 (IT개발팀)',
    approvedAt: '2024-01-18',
  };

  const canCreateContract = request.status === 'approved';

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{request.summary}</h1>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">
              승인됨
            </span>
          </div>
          <p className="text-sm text-gray-600">구매 요청 #{request.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* 기본 정보 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">구매 정보</h2>
            
            <dl className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">카테고리</dt>
                <dd className="text-sm text-gray-900">{request.category}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">품목명</dt>
                <dd className="text-sm text-gray-900">{request.itemName}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">수량</dt>
                <dd className="text-sm text-gray-900">{request.quantity}개</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">단가</dt>
                <dd className="text-sm text-gray-900">{request.unitPrice.toLocaleString()}원</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">총 금액</dt>
                <dd className="text-lg font-bold text-gray-900">{request.totalAmount.toLocaleString()}원</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">공급업체</dt>
                <dd className="text-sm text-gray-900">{request.vendorName}</dd>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-sm font-medium text-gray-500">납품 희망일</dt>
                <dd className="text-sm text-gray-900">{request.deliveryDate}</dd>
              </div>
            </dl>
          </div>

          {/* 설명 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">구매 사유</h2>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {request.description}
            </p>
          </div>

          {/* 진행 상태 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">진행 현황</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-green-600"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">구매 요청 승인 완료</p>
                  <p className="text-xs text-gray-500 mt-1">{request.approvedAt}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">계약 진행 대기 중</p>
                  <p className="text-xs text-gray-400 mt-1">선정된 업체와 계약을 진행해주세요</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* 계약 진행 */}
          {canCreateContract && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-3">다음 단계</h3>
              <p className="text-sm text-gray-600 mb-4">
                구매 요청이 승인되었습니다. 선정된 업체와 계약을 진행해주세요.
              </p>
              <Link
                to={`/new/pre/contract?from_purchase=${request.id}`}
                className="block w-full px-4 py-3 bg-[#E3002B] text-white text-center rounded-lg hover:bg-[#c7002a] transition-colors font-medium"
              >
                <FileText className="w-5 h-5 inline-block mr-2" />
                계약 요청 생성
              </Link>
            </div>
          )}

          {/* 요청자 정보 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">요청 정보</h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">요청자</p>
                  <p className="text-sm text-gray-900">{request.createdBy}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">요청일</p>
                  <p className="text-sm text-gray-900">{request.createdAt}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">공급업체</p>
                  <p className="text-sm text-gray-900">{request.vendorName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


