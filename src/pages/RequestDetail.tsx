import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText, CheckCircle, Clock, XCircle, Plus, Upload, Star, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { expenseApi } from '@/services/expenseApi';
import { StatusBadge } from '@/components/expense/StatusBadge';
import { TypeBadge } from '@/components/expense/TypeBadge';
import { formatCurrency, formatDate } from '@/lib/utils';

type TabType = 'info' | 'process' | 'approval' | 'contract';

export function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('info');

  const { data, isLoading } = useQuery({
    queryKey: ['request', id],
    queryFn: () => expenseApi.getRequestById(id!),
    enabled: !!id,
  });

  const request = data?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">로딩 중...</div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="text-gray-500">요청을 찾을 수 없습니다.</div>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a]"
        >
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  // 결재 라인 진행 상태
  const getApprovalStatus = (index: number) => {
    if (request.status === 'draft') return 'pending';
    if (request.status === 'rejected') return index === 0 ? 'rejected' : 'pending';
    if (request.status === 'approved') return 'approved';
    // in_approval 상태에서는 현재 진행 중인 단계까지만 approved
    if (request.status === 'in_approval') {
      return index <= 1 ? 'approved' : index === 2 ? 'in_progress' : 'pending';
    }
    return 'pending';
  };

  // 구매 프로세스 단계
  const purchaseSteps = [
    { id: 1, name: '구매 요청', status: 'completed' as const },
    { id: 2, name: '견적 요청 및 접수', status: 'in_progress' as const },
    { id: 3, name: '업체 평가', status: 'pending' as const },
    { id: 4, name: '최종 업체 선정', status: 'pending' as const },
    { id: 5, name: '계약 진행', status: 'pending' as const },
  ];

  // 계약 프로세스 단계
  const contractSteps = [
    { id: 1, name: '계약 요청', status: 'completed' as const },
    { id: 2, name: '법무 검토', status: 'completed' as const },
    { id: 3, name: '계약서 작성 (DocuSign)', status: 'in_progress' as const },
    { id: 4, name: '상대방 서명', status: 'pending' as const },
    { id: 5, name: '계약 완료', status: 'pending' as const },
  ];

  // DocuSign Mock 데이터
  const docusignData = {
    envelopeId: 'env-2024-abc123',
    status: 'sent', // created, sent, delivered, signed, completed
    documentName: '개발팀 노트북 구매 계약서.pdf',
    createdDate: '2024-01-20T10:30:00Z',
    sentDate: '2024-01-20T14:00:00Z',
    signers: [
      { 
        name: '홍길동 (당사)', 
        email: 'hong@company.com', 
        status: 'completed',
        signedDate: '2024-01-20T15:30:00Z'
      },
      { 
        name: '김대표 (주)테크몰', 
        email: 'kim@techmall.com', 
        status: 'sent',
        signedDate: null
      },
    ],
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{request.title}</h1>
            <StatusBadge status={request.status} />
            <TypeBadge type={request.type} />
          </div>
          <p className="text-sm text-gray-600">
            {request.departmentName} · {request.createdByName} · {formatDate(request.createdAt)}
          </p>
        </div>
      </div>

      {/* Tabs */}
      {/* TODO: refine types later */}
      {(request.type === 'pre_purchase' || request.type === 'pre_contract') && (
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'info'
                  ? 'border-[#E3002B] text-[#E3002B]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 기본 정보
            </button>
            {request.type === 'pre_purchase' && (
              <button
                onClick={() => setActiveTab('process')}
                className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'process'
                    ? 'border-[#E3002B] text-[#E3002B]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                🏢 구매 프로세스
              </button>
            )}
            {request.type === 'pre_contract' && (
              <button
                onClick={() => setActiveTab('contract')}
                className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'contract'
                    ? 'border-[#E3002B] text-[#E3002B]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                📝 계약 프로세스
              </button>
            )}
          </nav>
        </div>
      )}

      {/* Tab Content - 기본 정보 */}
      {activeTab === 'info' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* 기본 정보 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">요청 금액</p>
                <p className="text-xl font-bold text-[#E3002B]">
                  {formatCurrency(request.amount, request.currency)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">부서</p>
                <p className="text-base font-medium text-gray-900">{request.departmentName}</p>
              </div>
              {request.projectName && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">프로젝트</p>
                  <p className="text-base font-medium text-gray-900">{request.projectName}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600 mb-1">작성자</p>
                <p className="text-base font-medium text-gray-900">{request.createdByName}</p>
              </div>
            </div>
          </div>

          {/* 상세 내용 */}
          {request.description && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">상세 내용</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{request.description}</p>
            </div>
          )}

          {/* 계약 요청 전용: 연결된 구매 요청 */}
          {request.type === 'pre_contract' && request.metadata?.linkedPurchaseId && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <LinkIcon className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900">연결된 구매 요청</h3>
              </div>
              <p className="text-sm text-blue-700 mb-3">
                이 계약은 구매 요청에서 선정된 업체와 진행됩니다.
              </p>
              <Link
                to={`/requests/${request.metadata.linkedPurchaseId}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                <FileText className="w-4 h-4" />
                구매 요청 보기
              </Link>
            </div>
          )}

          {/* 계약 요청 전용: 계약서 정보 */}
          {request.type === 'pre_contract' && request.metadata?.contractDetails && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">📄 계약서 정보 (자동 추출)</h2>
              
              {/* 계약 기본 정보 */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">계약 번호: </span>
                    <span className="font-mono font-medium text-gray-900">
                      {request.metadata.contractDetails.contractNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">계약 유형: </span>
                    <span className="font-medium text-gray-900">{request.metadata.contractType}</span>
                  </div>
                </div>
              </div>

              {/* 공급자 정보 */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-3">공급자 (을)</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">회사명: </span>
                      <span className="font-medium text-gray-900">
                        {request.metadata.contractDetails.vendor.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">사업자등록번호: </span>
                      <span className="font-mono font-medium text-gray-900">
                        {request.metadata.contractDetails.vendor.businessNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">대표자: </span>
                      <span className="font-medium text-gray-900">
                        {request.metadata.contractDetails.vendor.representative}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">연락처: </span>
                      <span className="font-medium text-gray-900">
                        {request.metadata.contractDetails.vendor.contact}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600">주소: </span>
                      <span className="font-medium text-gray-900">
                        {request.metadata.contractDetails.vendor.address}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 계약 품목 */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-3">계약 품목</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">품목명</th>
                        <th className="px-4 py-2 text-center font-medium text-gray-700">수량</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-700">단가</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-700">합계</th>
                      </tr>
                    </thead>
                    <tbody>
                      {request.metadata.contractDetails.items.map((item: any, idx: number) => (
                        <tr key={idx} className="border-b border-gray-100">
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">{item.name}</div>
                            {item.specs && (
                              <div className="text-xs text-gray-600 mt-1">{item.specs}</div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center text-gray-900">{item.quantity}</td>
                          <td className="px-4 py-3 text-right text-gray-900">
                            {formatCurrency(item.unitPrice)}
                          </td>
                          <td className="px-4 py-3 text-right font-medium text-gray-900">
                            {formatCurrency(item.totalPrice)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 계약 조건 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">💰 대금 지급 조건</p>
                  <p className="text-sm text-gray-900">{request.metadata.contractDetails.paymentTerms}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">🚚 납품 조건</p>
                  <p className="text-sm text-gray-900">{request.metadata.contractDetails.deliveryTerms}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">🛡️ 품질 보증</p>
                  <p className="text-sm text-gray-900">{request.metadata.contractDetails.warrantyTerms}</p>
                </div>
              </div>

              {/* 특약 사항 */}
              {request.metadata.contractDetails.specialTerms && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">⚠️ 특약 사항</h4>
                  <ul className="space-y-1">
                    {request.metadata.contractDetails.specialTerms.map((term: string, idx: number) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                        <span>•</span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* 계약 요청 전용: 법무 검토 */}
          {request.type === 'pre_contract' && request.metadata?.legalReview && (
            <div className={`rounded-lg border p-6 ${
              request.metadata.legalReview.status === 'completed'
                ? 'bg-green-50 border-green-200'
                : 'bg-yellow-50 border-yellow-200'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">⚖️ 법무 검토</h2>
                  <p className="text-sm text-gray-600">
                    검토자: {request.metadata.legalReview.reviewer}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  request.metadata.legalReview.status === 'completed'
                    ? 'bg-green-600 text-white'
                    : 'bg-yellow-600 text-white'
                }`}>
                  {request.metadata.legalReview.status === 'completed' ? '✓ 검토 완료' : '⏱ 검토 중'}
                </span>
              </div>
              <div className="text-sm text-gray-700 space-y-1">
                <p>
                  <span className="text-gray-600">검토 완료일: </span>
                  <span className="font-medium">
                    {formatDate(request.metadata.legalReview.reviewedAt, 'yyyy.MM.dd HH:mm')}
                  </span>
                </p>
                {request.metadata.legalReview.comments && (
                  <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                    <p className="text-xs text-gray-600 mb-1">검토 의견</p>
                    <p className="text-sm text-gray-900">{request.metadata.legalReview.comments}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 구매 요청 전용: 업체 선정 */}
          {request.type === 'pre_purchase' && request.metadata?.vendors && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">🏢 업체 선정</h2>
              <div className="space-y-3">
                {request.metadata.vendors.map((vendor: any, index: number) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      vendor.selected
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {vendor.selected && (
                            <span className="px-2 py-0.5 bg-green-600 text-white text-xs font-semibold rounded">
                              선정됨
                            </span>
                          )}
                          <h3 className="text-base font-semibold text-gray-900">
                            {vendor.name}
                          </h3>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600">견적 금액: </span>
                            <span className="font-medium text-gray-900">
                              {formatCurrency(vendor.quotedAmount)}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600">납품 예정일: </span>
                            <span className="font-medium text-gray-900">
                              {vendor.deliveryDate}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600">평가 점수: </span>
                            <span className="font-medium text-gray-900">
                              {vendor.evaluationScore}/100
                            </span>
                          </div>
                          {vendor.businessNumber && (
                            <div>
                              <span className="text-gray-600">사업자번호: </span>
                              <span className="font-medium text-gray-900">
                                {vendor.businessNumber}
                              </span>
                            </div>
                          )}
                        </div>
                        {vendor.notes && (
                          <p className="text-xs text-gray-600 mt-2">📝 {vendor.notes}</p>
                        )}
                      </div>
                      {vendor.selected && request.status === 'approved' && (
                        <Link
                          to={`/new/pre/contract?from_purchase=${request.id}`}
                          className="ml-4 px-4 py-2 bg-[#E3002B] text-white text-sm font-medium rounded-lg hover:bg-[#c7002a] transition-colors whitespace-nowrap"
                        >
                          계약 진행 →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {request.status === 'approved' && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 구매 요청이 승인되었습니다. 선정된 업체와 계약을 진행하세요.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 첨부파일 */}
          {request.attachments && request.attachments.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">📎 첨부파일</h2>
              <div className="space-y-2">
                {request.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                        <p className="text-xs text-gray-500">{file.size}</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-600 hover:text-[#E3002B] transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* 결재 진행 상황 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">✅ 결재 진행 상황</h2>
            <div className="space-y-4">
              {request.approvalLine.map((step, index) => {
                const status = getApprovalStatus(index);
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      {status === 'approved' ? (
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                      ) : status === 'in_progress' ? (
                        <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-yellow-600" />
                        </div>
                      ) : status === 'rejected' ? (
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                          <XCircle className="w-5 h-5 text-red-600" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-white"></div>
                      )}
                      {index < request.approvalLine.length - 1 && (
                        <div
                          className={`w-0.5 h-8 ${
                            status === 'approved' ? 'bg-green-300' : 'bg-gray-200'
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm font-medium text-gray-900">{step.displayName}</p>
                      <p className="text-xs text-gray-500">{step.role}</p>
                      {status === 'approved' && (
                        <p className="text-xs text-green-600 mt-1">승인 완료</p>
                      )}
                      {status === 'in_progress' && (
                        <p className="text-xs text-yellow-600 mt-1">검토 중</p>
                      )}
                      {status === 'rejected' && (
                        <p className="text-xs text-red-600 mt-1">반려</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">📋 요청 정보</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600 mb-1">요청 ID</p>
                <p className="font-mono text-gray-900">{request.id}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">생성일</p>
                <p className="text-gray-900">{formatDate(request.createdAt, 'yyyy.MM.dd HH:mm')}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">최종 수정일</p>
                <p className="text-gray-900">{formatDate(request.updatedAt, 'yyyy.MM.dd HH:mm')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Tab Content - 구매 프로세스 */}
      {activeTab === 'process' && request.type === 'pre_purchase' && (
        <div className="space-y-6">
          {/* 프로세스 단계 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">구매 프로세스 관리</h2>
            <div className="space-y-6">
              {purchaseSteps.map((step, index) => (
                <div key={step.id}>
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      {step.status === 'completed' ? (
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                      ) : step.status === 'in_progress' ? (
                        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                          <Clock className="w-6 h-6 text-yellow-600" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center">
                          <span className="text-gray-400 text-sm font-medium">{step.id}</span>
                        </div>
                      )}
                      {index < purchaseSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-16 ${
                            step.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-base font-semibold text-gray-900 mb-2">
                        {step.id}단계: {step.name}
                      </h3>
                      {step.status === 'completed' && (
                        <span className="text-sm text-green-600">✓ 완료</span>
                      )}
                      {step.status === 'in_progress' && (
                        <span className="text-sm text-yellow-600">⏱ 진행 중</span>
                      )}
                      {step.status === 'pending' && (
                        <span className="text-sm text-gray-500">⏸ 대기</span>
                      )}
                    </div>
                  </div>

                  {/* 2단계: 견적 접수 */}
                  {step.id === 2 && step.status === 'in_progress' && (
                    <div className="ml-14 mt-4 space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-600">견적 접수 업체 관리</p>
                        <button className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E3002B] text-white text-sm rounded-lg hover:bg-[#c7002a]">
                          <Plus className="w-4 h-4" />
                          업체 추가
                        </button>
                      </div>

                      {request.metadata?.vendors?.map((vendor: any, idx: number) => (
                        <div key={idx} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">{vendor.name}</h4>
                              <p className="text-xs text-gray-500 mt-1">
                                사업자번호: {vendor.businessNumber}
                              </p>
                            </div>
                            {vendor.selected && (
                              <span className="px-2 py-1 bg-green-600 text-white text-xs font-semibold rounded">
                                선정됨
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                            <div>
                              <span className="text-gray-600">견적 금액: </span>
                              <span className="font-medium text-gray-900">
                                {formatCurrency(vendor.quotedAmount)}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-600">납품일: </span>
                              <span className="font-medium text-gray-900">{vendor.deliveryDate}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">평가 점수: </span>
                              <span className="font-medium text-gray-900">
                                {vendor.evaluationScore}/100
                              </span>
                            </div>
                          </div>
                          {vendor.notes && (
                            <p className="text-xs text-gray-600 mb-3">📝 {vendor.notes}</p>
                          )}
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                              <Star className="w-3 h-3 inline mr-1" />
                              평가하기
                            </button>
                            {!vendor.selected && (
                              <button className="px-3 py-1.5 bg-green-600 text-white text-xs rounded hover:bg-green-700">
                                선정하기
                              </button>
                            )}
                            <button className="px-3 py-1.5 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300">
                              수정
                            </button>
                            <button className="px-3 py-1.5 bg-red-100 text-red-700 text-xs rounded hover:bg-red-200">
                              제외
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 3단계: 업체 평가 */}
                  {step.id === 3 && (
                    <div className="ml-14 mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">평가 항목</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">• 가격 경쟁력</span>
                          <span className="text-gray-600">30%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">• 납품 일정</span>
                          <span className="text-gray-600">25%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">• AS 지원</span>
                          <span className="text-gray-600">20%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">• 품질</span>
                          <span className="text-gray-600">15%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">• 이전 거래 실적</span>
                          <span className="text-gray-600">10%</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 히스토리 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">📁 프로세스 히스토리</h2>
            <div className="space-y-3">
              <div className="flex gap-3 text-sm">
                <span className="text-gray-500 whitespace-nowrap">2024-01-15 09:00</span>
                <span className="text-gray-700">구매 요청 생성 (홍길동)</span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="text-gray-500 whitespace-nowrap">2024-01-20 14:30</span>
                <span className="text-gray-700">(주)테크몰 견적 접수 (구매담당자)</span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="text-gray-500 whitespace-nowrap">2024-01-21 10:15</span>
                <span className="text-gray-700">(주)컴퓨터마트 견적 접수 (구매담당자)</span>
              </div>
              <div className="flex gap-3 text-sm">
                <span className="text-gray-500 whitespace-nowrap">2024-01-21 16:45</span>
                <span className="text-gray-700">(주)디지털플러스 견적 접수 (구매담당자)</span>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Tab Content - 계약 프로세스 */}
      {activeTab === 'contract' && request.type === 'pre_contract' && (
        <div className="space-y-6">
          {/* 프로세스 단계 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">계약 프로세스 관리</h2>
            <div className="space-y-6">
              {contractSteps.map((step, index) => (
                <div key={step.id}>
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      {step.status === 'completed' ? (
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                      ) : step.status === 'in_progress' ? (
                        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                          <Clock className="w-6 h-6 text-yellow-600" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center">
                          <span className="text-gray-400 text-sm font-medium">{step.id}</span>
                        </div>
                      )}
                      {index < contractSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-16 ${
                            step.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-base font-semibold text-gray-900 mb-2">
                        {step.id}단계: {step.name}
                      </h3>
                      {step.status === 'completed' && (
                        <span className="text-sm text-green-600">✓ 완료</span>
                      )}
                      {step.status === 'in_progress' && (
                        <span className="text-sm text-yellow-600">⏱ 진행 중</span>
                      )}
                      {step.status === 'pending' && (
                        <span className="text-sm text-gray-500">⏸ 대기</span>
                      )}
                    </div>
                  </div>

                  {/* 2단계: 법무 검토 */}
                  {step.id === 2 && step.status === 'in_progress' && (
                    <div className="ml-14 mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">법무팀 검토 요청</h4>
                          <p className="text-sm text-gray-600">계약서 초안 검토 진행 중</p>
                        </div>
                      </div>
                      <div className="text-sm text-gray-700 space-y-1 mb-4">
                        <p>• 담당자: 법무팀 이변호사</p>
                        <p>• 요청일: 2024-01-20</p>
                        <p>• 예상 완료일: 2024-01-22</p>
                      </div>

                      {/* 검토 의견 작성 */}
                      <div className="border-t border-yellow-300 pt-4 mt-4">
                        <h5 className="text-sm font-semibold text-gray-900 mb-2">검토 의견 작성</h5>
                        <textarea
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                          rows={4}
                          placeholder="계약서 검토 의견을 작성하세요...&#10;예) 제3조 계약 기간 명시 필요&#10;     제5조 손해배상 조항 수정 권고"
                        ></textarea>
                        
                        {/* 검토 결과 선택 */}
                        <div className="mt-3 flex items-center gap-3">
                          <label className="text-sm font-medium text-gray-700">검토 결과:</label>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" />
                              승인
                            </button>
                            <button className="px-3 py-1.5 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700 flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              조건부 승인
                            </button>
                            <button className="px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 flex items-center gap-1">
                              <XCircle className="w-4 h-4" />
                              반려
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 2단계: 법무 검토 완료 */}
                  {step.id === 2 && step.status === 'completed' && (
                    <div className="ml-14 mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">법무팀 검토 완료 ✓</h4>
                          <p className="text-sm text-gray-600">계약서 검토가 완료되었습니다</p>
                        </div>
                        <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded">
                          승인
                        </span>
                      </div>
                      <div className="text-sm text-gray-700 space-y-1 mb-3">
                        <p>• 담당자: 법무팀 이변호사</p>
                        <p>• 검토 완료일: 2024-01-20 16:00</p>
                      </div>
                      <div className="bg-white border border-green-200 rounded p-3">
                        <p className="text-xs text-gray-600 mb-1">검토 의견</p>
                        <p className="text-sm text-gray-900">
                          계약 조항 검토 완료. 특이사항 없음. 승인 가능합니다.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 3단계: DocuSign 계약서 작성 */}
                  {step.id === 3 && step.status === 'in_progress' && (
                    <div className="ml-14 mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="mb-3">
                        <h4 className="font-semibold text-gray-900 mb-1">DocuSign 전자계약 준비</h4>
                        <p className="text-sm text-gray-600">최종 계약서를 업로드하고 서명자를 지정하세요</p>
                      </div>

                      {/* 계약서 파일 업로드 */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          최종 계약서 첨부
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">클릭하여 파일 선택 또는 드래그 & 드롭</p>
                          <p className="text-xs text-gray-500 mt-1">PDF 파일 권장 (최대 10MB)</p>
                        </div>
                        
                        {/* 업로드된 파일 */}
                        <div className="mt-3 bg-white border border-gray-200 rounded p-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">노트북_구매계약서_최종.pdf</p>
                              <p className="text-xs text-gray-500">1.8 MB</p>
                            </div>
                          </div>
                          <button className="text-red-600 hover:text-red-800 text-sm">삭제</button>
                        </div>
                      </div>

                      {/* 서명자 지정 */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          서명자 지정
                        </label>
                        <div className="space-y-2">
                          <div className="bg-white border border-gray-200 rounded p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-900">서명자 1 (갑)</span>
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">필수</span>
                            </div>
                            <input
                              type="text"
                              value="홍길동 (hong@company.com)"
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              readOnly
                            />
                          </div>
                          <div className="bg-white border border-gray-200 rounded p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-900">서명자 2 (을)</span>
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">필수</span>
                            </div>
                            <input
                              type="email"
                              placeholder="상대방 이메일 입력 (예: kim@techmall.com)"
                              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* DocuSign 발송 */}
                      <div className="flex gap-2">
                        <button className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 flex items-center justify-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          DocuSign으로 발송
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50">
                          임시저장
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 3단계: 완료 */}
                  {step.id === 3 && step.status === 'completed' && (
                    <div className="ml-14 mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <h4 className="font-semibold text-gray-900">DocuSign 계약서 발송 완료</h4>
                      </div>
                      <p className="text-sm text-gray-600 mt-2 ml-7">
                        계약서가 양측 서명자에게 발송되었습니다.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* DocuSign 상태 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">📄 DocuSign 계약서 상태</h2>
              <a
                href={`https://app.docusign.com/documents/details/${docusignData.envelopeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                <ExternalLink className="w-4 h-4" />
                DocuSign에서 열기
              </a>
            </div>

            {/* 문서 정보 */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{docusignData.documentName}</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Envelope ID: </span>
                      <span className="font-mono text-gray-900">{docusignData.envelopeId}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">상태: </span>
                      <span className={`font-semibold ${
                        docusignData.status === 'completed' ? 'text-green-600' :
                        docusignData.status === 'sent' ? 'text-blue-600' :
                        'text-gray-600'
                      }`}>
                        {docusignData.status === 'sent' ? '발송됨' :
                         docusignData.status === 'completed' ? '완료' :
                         docusignData.status === 'delivered' ? '전달됨' : '작성 중'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">생성일: </span>
                      <span className="text-gray-900">{formatDate(docusignData.createdDate, 'yyyy.MM.dd HH:mm')}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">발송일: </span>
                      <span className="text-gray-900">{formatDate(docusignData.sentDate, 'yyyy.MM.dd HH:mm')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 서명자 상태 */}
            <h3 className="font-semibold text-gray-900 mb-3">서명자 현황</h3>
            <div className="space-y-3">
              {docusignData.signers.map((signer, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex flex-col items-center">
                    {signer.status === 'completed' ? (
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                    ) : signer.status === 'sent' ? (
                      <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-yellow-600" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-white"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{signer.name}</p>
                    <p className="text-sm text-gray-600">{signer.email}</p>
                    {signer.status === 'completed' && signer.signedDate && (
                      <p className="text-sm text-green-600 mt-1">
                        ✓ 서명 완료: {formatDate(signer.signedDate, 'yyyy.MM.dd HH:mm')}
                      </p>
                    )}
                    {signer.status === 'sent' && (
                      <p className="text-sm text-yellow-600 mt-1">⏱ 서명 대기 중</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 히스토리 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">📁 계약 프로세스 히스토리</h2>
            <div className="space-y-4">
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-18 09:00</span>
                  <span className="text-gray-700">계약 요청 생성 (홍길동)</span>
                </div>
              </div>
              
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-18 14:30</span>
                  <span className="text-gray-700">법무팀 검토 요청 (관리자)</span>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded p-3 border-l-4 border-blue-500">
                <div className="flex gap-3 text-sm mb-2">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-19 10:15</span>
                  <span className="text-gray-700 font-medium">💬 법무팀 검토 의견 (이변호사)</span>
                </div>
                <div className="ml-24 text-sm text-gray-600 bg-white rounded p-2 border border-gray-200">
                  <p>제8조 계약 해지 조항 검토 완료.</p>
                  <p className="mt-1">납품 지연 시 위약금 비율 조정 권고 (1% → 0.5%)</p>
                </div>
              </div>

              <div className="bg-green-50 rounded p-3 border-l-4 border-green-500">
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-20 16:00</span>
                  <span className="text-gray-700 font-medium">✓ 법무팀 검토 완료 - 승인 (이변호사)</span>
                </div>
                <div className="ml-24 text-sm text-gray-600 bg-white rounded p-2 border border-green-200 mt-2">
                  계약 조항 검토 완료. 특이사항 없음. 승인 가능합니다.
                </div>
              </div>
              
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-20 10:30</span>
                  <span className="text-gray-700">DocuSign 문서 생성 (법무팀)</span>
                </div>
              </div>
              
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-20 14:00</span>
                  <span className="text-gray-700">계약서 발송 - 홍길동님 서명 요청</span>
                </div>
              </div>
              
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-20 15:30</span>
                  <span className="text-gray-700">✓ 홍길동님 서명 완료</span>
                </div>
              </div>
              
              <div>
                <div className="flex gap-3 text-sm">
                  <span className="text-gray-500 whitespace-nowrap">2024-01-20 15:32</span>
                  <span className="text-gray-700">계약서 발송 - 김대표님 서명 요청</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 구매/계약이 아닌 경우 기존 레이아웃 유지 */}
      {request.type !== 'pre_purchase' && request.type !== 'pre_contract' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h2>
              <p className="text-gray-700">{request.description || '상세 내용이 없습니다.'}</p>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">결재 현황</h2>
              <div className="space-y-3">
                {request.approvalLine.map((step, idx) => (
                  <div key={idx} className="text-sm">
                    <p className="font-medium text-gray-900">{step.displayName}</p>
                    <p className="text-xs text-gray-500">{step.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
