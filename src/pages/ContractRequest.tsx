import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, X, Link as LinkIcon, ExternalLink, FileText } from 'lucide-react';
import { expenseApi } from '@/services/expenseApi';
import { approvalAdmin } from '@/services/approvalAdmin';
import { ApprovalPreview } from '@/components/expense/ApprovalPreview';
import { formatCurrency } from '@/lib/utils';
import type { Request } from '@/types/expense';

export function ContractRequest() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  
  // 구매 요청으로부터 연결된 경우
  const purchaseRequestId = searchParams.get('from_purchase');

  // Form State
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [projectId, setProjectId] = useState('');
  const [contractorName, setContractorName] = useState('');
  const [contractType, setContractType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [linkedPurchaseId, setLinkedPurchaseId] = useState(purchaseRequestId || '');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  // 구매 요청 정보 조회 (연결된 경우)
  const { data: purchaseRequest } = useQuery({
    queryKey: ['request', linkedPurchaseId],
    queryFn: () => expenseApi.getRequestById(linkedPurchaseId!),
    enabled: !!linkedPurchaseId,
  });

  // 구매 요청 정보로 자동 입력
  const loadPurchaseRequest = (purchaseData: any) => {
    const selectedVendor = purchaseData.metadata?.vendors?.find((v: any) => v.selected);
    
    setTitle(`${purchaseData.title} - 계약 체결`);
    setAmount(selectedVendor?.quotedAmount?.toString() || purchaseData.amount.toString());
    setDescription(`구매 요청: ${purchaseData.title}\n\n${purchaseData.description || ''}`);
    setDepartmentId(purchaseData.departmentId);
    setProjectId(purchaseData.projectId || '');
    setContractorName(selectedVendor?.name || purchaseData.recipientName);
    setContractType('구매');
    
    // 납품일을 계약 시작일로 설정
    if (selectedVendor?.deliveryDate) {
      setStartDate(selectedVendor.deliveryDate);
    }
  };

  React.useEffect(() => {
    if (purchaseRequest?.data) {
      loadPurchaseRequest(purchaseRequest.data);
    }
  }, [purchaseRequest]);

  // 구매 요청 선택 핸들러
  const handleSelectPurchase = (selectedPurchase: any) => {
    setLinkedPurchaseId(selectedPurchase.id);
    loadPurchaseRequest(selectedPurchase);
    setShowPurchaseModal(false);
  };

  // Data Queries
  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: expenseApi.getDepartments,
  });

  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: expenseApi.getProjects,
  });

  // 승인된 구매 요청 목록 조회
  const { data: purchaseRequests } = useQuery({
    queryKey: ['requests', 'pre_purchase', 'approved'],
    queryFn: () => expenseApi.getRequests({ type: 'pre_purchase', status: 'approved' }, 1, 50),
  });

  // Approval Line Query
  const { data: approvalLineData } = useQuery({
    queryKey: ['approvalLine', 'pre_contract', departmentId, amount],
    queryFn: () => approvalAdmin.getApprovalLine('pre_contract', departmentId, Number(amount)),
    enabled: !!departmentId && !!amount && Number(amount) > 0,
  });

  const approvalLine = approvalLineData?.data?.approvalLine || [];

  // Submit Mutation
  // TODO: refine types later
  const createMutation = useMutation({
    mutationFn: (request: Omit<Request, 'id' | 'createdAt' | 'updatedAt'>) => 
      expenseApi.createRequest(request as any),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['requests'] });
      navigate('/requests');
    },
  });

  const handleSubmit = (status: 'draft' | 'pending') => {
    if (!title || !amount || !departmentId) {
      alert('필수 항목을 입력해주세요.');
      return;
    }

    const newRequest: Omit<Request, 'id' | 'createdAt' | 'updatedAt'> = {
      type: 'pre_contract',
      status,
      title,
      description,
      amount: Number(amount),
      currency: 'KRW',
      departmentId,
      departmentName: departments?.find(d => d.id === departmentId)?.name || '',
      projectId: projectId || undefined,
      projectName: projects?.find(p => p.id === projectId)?.name,
      recipientType: 'vendor',
      recipientId: '',
      recipientName: contractorName,
      approvalLine,
      createdById: 'user-001',
      createdByName: '홍길동',
      metadata: {
        contractType,
        startDate,
        endDate,
      },
    };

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
          <h1 className="text-2xl font-bold text-gray-900">계약 요청</h1>
          <p className="text-sm text-gray-600 mt-1">새로운 계약 건을 요청합니다</p>
        </div>
        {!linkedPurchaseId ? (
          <button
            onClick={() => setShowPurchaseModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <LinkIcon className="w-4 h-4" />
            구매 요청 불러오기
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <LinkIcon className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-700">구매 요청 연결됨</span>
            </div>
            <button
              onClick={() => {
                setLinkedPurchaseId('');
                setTitle('');
                setAmount('');
                setDescription('');
                setDepartmentId('');
                setProjectId('');
                setContractorName('');
                setContractType('');
                setStartDate('');
                setEndDate('');
              }}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="연결 해제"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* 구매 요청 선택 모달 */}
      {showPurchaseModal && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40"
            onClick={() => setShowPurchaseModal(false)}
          ></div>

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] flex flex-col">
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">구매 요청 선택</h2>
                  <p className="text-sm text-gray-500 mt-1">승인 완료된 구매 요청을 선택하세요</p>
                </div>
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {purchaseRequests?.data?.items && purchaseRequests.data.items.length > 0 ? (
                  <div className="space-y-3">
                    {purchaseRequests.data.items.map((req: any) => {
                      const selectedVendor = req.metadata?.vendors?.find((v: any) => v.selected);
                      return (
                        <button
                          key={req.id}
                          onClick={() => handleSelectPurchase(req)}
                          className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-1">{req.title}</h3>
                              <p className="text-sm text-gray-600 line-clamp-2">{req.description}</p>
                            </div>
                            <div className="ml-4 text-right">
                              <p className="text-lg font-bold text-blue-600">
                                {formatCurrency(selectedVendor?.quotedAmount || req.amount)}
                              </p>
                              <p className="text-xs text-gray-500">{req.departmentName}</p>
                            </div>
                          </div>
                          
                          {selectedVendor && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">
                                  선정 업체
                                </span>
                                <span className="text-sm font-medium text-gray-900">
                                  {selectedVendor.name}
                                </span>
                                <span className="text-xs text-gray-500">
                                  · 평가 점수: {selectedVendor.evaluationScore}/100
                                </span>
                              </div>
                            </div>
                          )}
                          
                          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                            <span>ID: {req.id}</span>
                            <span>승인일: {new Date(req.updatedAt).toLocaleDateString('ko-KR')}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">승인 완료된 구매 요청이 없습니다.</p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <p className="text-xs text-gray-600 text-center">
                  💡 Tip: 승인 완료된 구매 요청만 표시됩니다. 구매 요청을 선택하면 관련 정보가 자동으로 입력됩니다.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* 연결된 구매 요청 정보 */}
          {linkedPurchaseId && purchaseRequest?.data && (
            <div className="bg-white border-2 border-blue-400 rounded-lg overflow-hidden">
              {/* Header */}
              <div className="bg-blue-50 px-6 py-4 border-b border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <LinkIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-blue-900">연결된 구매 요청</h3>
                      <p className="text-xs text-blue-600">승인 완료된 구매 요청을 기반으로 계약을 진행합니다</p>
                    </div>
                  </div>
                  <Link
                    to={`/requests/${linkedPurchaseId}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    상세보기
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">구매 요청 ID</p>
                    <p className="text-sm font-medium text-gray-900">{purchaseRequest.data.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">요청 제목</p>
                    <p className="text-sm font-medium text-gray-900">{purchaseRequest.data.title}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">요청 금액</p>
                    <p className="text-sm font-semibold text-blue-700">
                      {formatCurrency(purchaseRequest.data.amount)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">요청 부서</p>
                    <p className="text-sm font-medium text-gray-900">
                      {purchaseRequest.data.departmentName}
                    </p>
                  </div>
                </div>

                {/* 선정된 업체 정보 */}
                {purchaseRequest.data.metadata?.vendors && (
                  <>
                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">✓ 선정된 업체</h4>
                      {(() => {
                        const selectedVendor = purchaseRequest.data.metadata.vendors.find(
                          (v: any) => v.selected
                        );
                        return selectedVendor ? (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h5 className="font-semibold text-gray-900">{selectedVendor.name}</h5>
                              <span className="px-2 py-0.5 bg-green-600 text-white text-xs font-semibold rounded">
                                선정됨
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-gray-600">견적 금액: </span>
                                <span className="font-semibold text-green-700">
                                  {formatCurrency(selectedVendor.quotedAmount)}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">납품 예정일: </span>
                                <span className="font-medium text-gray-900">
                                  {selectedVendor.deliveryDate}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">평가 점수: </span>
                                <span className="font-medium text-gray-900">
                                  {selectedVendor.evaluationScore}/100
                                </span>
                              </div>
                              {selectedVendor.businessNumber && (
                                <div>
                                  <span className="text-gray-600">사업자번호: </span>
                                  <span className="font-medium text-gray-900">
                                    {selectedVendor.businessNumber}
                                  </span>
                                </div>
                              )}
                            </div>
                            {selectedVendor.notes && (
                              <p className="text-xs text-gray-600 mt-3 pt-3 border-t border-green-200">
                                📝 {selectedVendor.notes}
                              </p>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">선정된 업체가 없습니다.</p>
                        );
                      })()}
                    </div>
                  </>
                )}

                {/* 구매 요청 첨부파일 */}
                {purchaseRequest.data.attachments && purchaseRequest.data.attachments.length > 0 && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">📎 구매 요청 첨부파일</h4>
                    <div className="space-y-2">
                      {purchaseRequest.data.attachments.map((file: any, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded"
                        >
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span>{file.name}</span>
                          <span className="text-xs text-gray-500">({file.size})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 기본 정보 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  제목 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: 2024년 회계 시스템 개발 계약"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  계약 금액 <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                />
                {amount && (
                  <p className="text-sm text-gray-600 mt-1">
                    {formatCurrency(Number(amount))}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  설명
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="계약 내용에 대해 간략히 설명해주세요..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent resize-none"
                />
              </div>
            </div>
          </div>

          {/* 부서 및 프로젝트 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">부서 및 프로젝트</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  부서 <span className="text-red-500">*</span>
                </label>
                <select
                  value={departmentId}
                  onChange={(e) => setDepartmentId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                >
                  <option value="">부서 선택</option>
                  {departments?.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  프로젝트
                </label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                >
                  <option value="">프로젝트 선택 (선택사항)</option>
                  {projects?.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 계약 상세 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">계약 상세</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  계약 업체명
                </label>
                <input
                  type="text"
                  value={contractorName}
                  onChange={(e) => setContractorName(e.target.value)}
                  placeholder="예: (주)테크솔루션"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  계약 유형
                </label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                >
                  <option value="">계약 유형 선택</option>
                  <option value="service">용역 계약</option>
                  <option value="purchase">구매 계약</option>
                  <option value="license">라이선스 계약</option>
                  <option value="consulting">컨설팅 계약</option>
                  <option value="other">기타</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    계약 시작일
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    계약 종료일
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E3002B] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 첨부 파일 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">첨부 파일</h2>
            
            <button className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#E3002B] hover:bg-gray-50 transition-colors w-full justify-center">
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">파일 업로드</span>
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Approval Preview */}
          {approvalLine.length > 0 && (
            <ApprovalPreview approvalLine={approvalLine} />
          )}

          {/* Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-3">
            <button
              onClick={() => handleSubmit('pending')}
              disabled={createMutation.isPending}
              className="w-full px-4 py-2 bg-[#E3002B] text-white rounded-lg hover:bg-[#c7002a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createMutation.isPending ? '제출 중...' : '검토 요청'}
            </button>
            <button
              onClick={() => handleSubmit('draft')}
              disabled={createMutation.isPending}
              className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              임시저장
            </button>
            <button
              onClick={() => navigate(-1)}
              className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

