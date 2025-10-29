import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';

export function PurchaseRequest() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [category, setCategory] = useState('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [description, setDescription] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);

  const totalAmount = Number(quantity) * Number(unitPrice);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments([...attachments, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    // 필수 항목 검증
    if (!summary || !departmentId || !category || !itemName || !quantity || !unitPrice) {
      alert('필수 항목을 모두 입력해주세요.');
      return;
    }

    // Mock: 실제로는 API 호출 후 생성된 ID를 받아옴
    const mockRequestId = 'PUR-' + Date.now();
    
    alert(`구매 요청이 생성되었습니다!\nID: ${mockRequestId}`);
    
    // 상세 페이지로 이동
    navigate(`/purchase/${mockRequestId}`);
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">구매 요청 생성</h1>
          <p className="text-sm text-gray-600 mt-1">물품 또는 서비스 구매를 요청합니다</p>
        </div>
      </div>

      <div className="max-w-4xl">
        <div className="bg-white rounded-lg border border-gray-200">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded">
                구매 요청
              </span>
              <span className="text-sm text-gray-600">Project: Neo-Accounting</span>
            </div>
          </div>

          {/* Form */}
          <div className="p-6 space-y-6">
            {/* Summary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Summary <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="예: 노트북 10대 구매"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 구매 요청자 (부서) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                구매 요청자 <span className="text-red-500">*</span>
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">부서 선택</option>
                <option value="dept-001">IT개발팀 - 구매지원</option>
                <option value="dept-002">IT개발팀 - IT지원팀 계약</option>
                <option value="dept-003">마케팅 구매지원 - 관리/소프트웨어</option>
                <option value="dept-004">마케팅 구매지원 - CG (모델링/리깅 등)</option>
                <option value="dept-005">마케팅 구매지원 - 영상 편집스트</option>
                <option value="dept-006">마케팅 구매지원 - 정산 (2D, 3D, 실사)</option>
                <option value="dept-007">마케팅 구매지원 - 마케팅 대행사</option>
                <option value="dept-008">마케팅 구매지원 - 인쇄부문서</option>
                <option value="dept-009">마케팅 구매지원 - QA</option>
                <option value="dept-010">마케팅 구매지원 - FCT</option>
              </select>
            </div>

            {/* 카테고리 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카테고리 <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">분류 선택</option>
                <optgroup label="IT지원팀 구매지원">
                  <option value="it-service">IT지원팀 - 구매지원 (서비스)</option>
                  <option value="it-sw">IT지원팀 - IT지원팀 계약</option>
                  <option value="it-hq-rental">IT지원팀 - 본사/OA</option>
                </optgroup>
                <optgroup label="마케팅 구매지원">
                  <option value="mk-management">마케팅 구매지원 - 관리/소모품</option>
                  <option value="mk-cg">마케팅 구매지원 - CG (모델링/리깅 등)</option>
                  <option value="mk-video">마케팅 구매지원 - 영상 편집스트</option>
                  <option value="mk-render">마케팅 구매지원 - 정산 (2D, 3D, 실사)</option>
                  <option value="mk-agency">마케팅 구매지원 - 마케팅 대행사</option>
                  <option value="mk-print">마케팅 구매지원 - 인쇄부문서</option>
                  <option value="mk-qa">마케팅 구매지원 - QA</option>
                  <option value="mk-fct">마케팅 구매지원 - FCT</option>
                  <option value="mk-event">마케팅 구매지원 - 외주 계약</option>
                </optgroup>
                <optgroup label="총무팀 구매지원">
                  <option value="ga-welfare">총무팀 구매지원 - 환경/직업/복지</option>
                  <option value="ga-device">총무팀 구매지원 - 가구/소모품</option>
                </optgroup>
                <optgroup label="사복혜택팀 구매지원">
                  <option value="hr-medical">사복혜택팀 구매지원 - 건강관리/의료비제</option>
                  <option value="hr-support">사복혜택팀 구매지원 - 건강수선유지원수 급여</option>
                  <option value="hr-training">사복혜택팀 구매지원 - 건강수선유지원수 자비(증수/개)</option>
                  <option value="hr-training-manager">사복혜택팀 구매지원 - 사업/미래관리외 소모자비 (증수/개)</option>
                  <option value="hr-outsource">사복혜택팀 구매지원 - 건물 구조 인력관리</option>
                </optgroup>
              </select>
            </div>

            {/* 품목 정보 */}
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  품목명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="예: Apple MacBook Pro 16인치"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  수량 <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0"
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  단가 <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  총 금액
                </label>
                <input
                  type="text"
                  value={totalAmount > 0 && !isNaN(totalAmount) ? totalAmount.toLocaleString() + '원' : ''}
                  readOnly
                  className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-50 text-gray-700 font-semibold"
                />
              </div>
            </div>

            {/* 공급업체 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                공급업체/납품처
              </label>
              <input
                type="text"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                placeholder="예: (주)테크몰, Apple Korea 등"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 납품 희망일 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                납품 희망일
              </label>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <div className="border border-gray-300 rounded">
                <div className="bg-gray-50 border-b border-gray-300 px-3 py-2 flex items-center gap-2">
                  <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">Visual</button>
                  <button className="px-2 py-1 text-sm hover:bg-gray-200 rounded">Text</button>
                </div>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={8}
                  placeholder="구매가 필요한 이유와 용도를 상세히 작성해주세요..."
                  className="w-full px-4 py-3 focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* Attachment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Attachment
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Drop files to attach, or browse.</p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  파일 선택
                </label>
              </div>
              
              {attachments.length > 0 && (
                <div className="mt-3 space-y-2">
                  {attachments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 워크플로우 안내 */}
            <div className="bg-blue-50 border border-blue-200 rounded p-4">
              <p className="text-sm text-blue-800 font-medium mb-2">
                📌 구매 프로세스 안내
              </p>
              <ol className="text-xs text-blue-700 space-y-1 ml-4 list-decimal">
                <li>구매 요청 생성 및 승인</li>
                <li>업체 선정 (견적 비교, 평가)</li>
                <li><strong>계약 요청 생성</strong> (선정된 업체와 계약 진행)</li>
                <li>계약 체결 및 발주</li>
              </ol>
              <p className="text-xs text-blue-600 mt-2">
                💡 구매 요청이 승인되면 <strong>"계약 진행"</strong> 버튼이 활성화됩니다.
              </p>
            </div>

            {/* Observers 안내 */}
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
              <p className="text-xs text-yellow-800">
                <strong>Observers = Watcher 등록필요</strong> - 이슈와 요청 정보를 받아 관찰할 수 있습니다.
              </p>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded transition-colors"
            >
              취소
            </button>
            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                구매 요청 생성
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

