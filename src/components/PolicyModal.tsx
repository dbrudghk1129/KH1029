import React, { useState, useEffect } from 'react';
import type { PolicyTarget, PolicyTargetType, Corporation, Department } from '@/types';
import { apiService } from '@/services/api';

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  policyTarget: PolicyTarget;
  onChange: (target: PolicyTarget) => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  isOpen,
  onClose,
  policyTarget,
  onChange,
}) => {
  const [localTarget, setLocalTarget] = useState<PolicyTarget>(policyTarget);
  const [corporations, setCorporations] = useState<Corporation[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setLoading(true);
    const [corpRes, deptRes] = await Promise.all([
      apiService.getCorporations(),
      apiService.getDepartments(),
    ]);

    if (corpRes.success && corpRes.data) {
      setCorporations(corpRes.data);
    }
    if (deptRes.success && deptRes.data) {
      setDepartments(deptRes.data);
    }
    setLoading(false);
  };

  const handleTypeChange = (type: PolicyTargetType) => {
    setLocalTarget({ ...localTarget, type });
  };

  const handleCorporationToggle = (corpId: string) => {
    const current = localTarget.corporations || [];
    const updated = current.includes(corpId)
      ? current.filter((id) => id !== corpId)
      : [...current, corpId];
    setLocalTarget({ ...localTarget, corporations: updated });
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = Array.from(e.target.selectedOptions);
    const selected = options.map((opt) => opt.value);
    setLocalTarget({ ...localTarget, departments: selected });
  };

  const handleConfirm = () => {
    onChange(localTarget);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg max-w-lg w-11/12 shadow-xl">
        <div className="bg-info-light px-4 py-3 rounded-t-lg font-semibold text-info">
          전체 직원 대상 설정
        </div>

        <div className="p-8">
          <h3 className="text-lg font-bold mb-4">정책 적용 대상</h3>
          <p className="text-sm text-gray-600 mb-6">
            위에서 설정한 결재 정책을 적용할 대상을 선택하세요.
          </p>

          {loading ? (
            <div className="text-center py-8 text-gray-500">로딩 중...</div>
          ) : (
            <div className="mb-5">
              {/* 전체 직원 */}
              <div className="flex items-start mb-4">
                <input
                  type="radio"
                  id="all-staff"
                  name="target"
                  checked={localTarget.type === 'all'}
                  onChange={() => handleTypeChange('all')}
                  className="mr-3 mt-1 w-[18px] h-[18px] cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="all-staff" className="font-semibold text-sm block mb-1 cursor-pointer">
                    ● 전체 직원
                  </label>
                </div>
              </div>

              {/* 법인 */}
              <div className="flex items-start mb-4">
                <input
                  type="radio"
                  id="dept-staff"
                  name="target"
                  checked={localTarget.type === 'corporation'}
                  onChange={() => handleTypeChange('corporation')}
                  className="mr-3 mt-1 w-[18px] h-[18px] cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="dept-staff" className="font-semibold text-sm block mb-3 cursor-pointer">
                    법인
                  </label>
                  <div className="ml-8">
                    {corporations.map((corp) => (
                      <label key={corp.id} className="flex items-center mb-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={localTarget.corporations?.includes(corp.id) || false}
                          onChange={() => handleCorporationToggle(corp.id)}
                          disabled={localTarget.type !== 'corporation'}
                          className="mr-2"
                        />
                        {corp.name}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* 본부 */}
              <div className="flex items-start mb-4">
                <input
                  type="radio"
                  id="custom"
                  name="target"
                  checked={localTarget.type === 'department'}
                  onChange={() => handleTypeChange('department')}
                  className="mr-3 mt-1 w-[18px] h-[18px] cursor-pointer"
                />
                <div className="flex-1">
                  <label htmlFor="custom" className="font-semibold text-sm block mb-3 cursor-pointer">
                    본부
                  </label>
                  <select
                    multiple
                    value={localTarget.departments || []}
                    onChange={handleDepartmentChange}
                    disabled={localTarget.type !== 'department'}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm mt-3 focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
                    size={4}
                  >
                    <option value="" disabled>
                      본부를 선택하세요 (다중 선택 가능)
                    </option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleConfirm}
            className="w-full bg-primary text-white py-2.5 rounded font-semibold hover:bg-primary-hover transition-colors mt-5"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};



