import React, { useState, useEffect } from 'react';
import type {
  ApprovalLineConfig,
  ConditionGroup,
  ApprovalStep,
  AdditionalOptions,
  PolicyTarget,
  ApprovalScope,
} from '@/types';
import { apiService } from '@/services/api';
import { Sidebar } from './Sidebar';
import { ScopeSelector } from './ScopeSelector';
import { ConditionSection } from './ConditionSection';
import { ApprovalStepSection } from './ApprovalStepSection';
import { AdditionalOptionsSection } from './AdditionalOptionsSection';
import { PolicyModal } from './PolicyModal';

const MENU_ITEMS = [
  { id: 'budget', label: '예산 관리' },
  { id: 'result', label: '결과 관리' },
  { id: 'approval', label: '결재라인 설정', active: true },
  { id: 'progress', label: '진행 구성' },
];

const DEFAULT_CONDITION_GROUP: ConditionGroup = {
  id: `group-${Date.now()}`,
  conditions: [
    {
      id: `condition-${Date.now()}`,
      field: '금액',
      operator: '>',
      value: 5000000,
    },
  ],
};

const DEFAULT_APPROVAL_STEPS: ApprovalStep[] = [
  {
    step: 1,
    approvers: [
      { id: '1', name: '1차승인자' },
      { id: '2', name: '2차승인자' },
      { id: '3', name: '3차승인자' },
      { id: '4', name: 'Head of Corp dev & Strategy' },
    ],
  },
];

export const ApprovalLineCustom: React.FC = () => {
  const [selectedScope, setSelectedScope] = useState<ApprovalScope>('비용');
  const [conditionGroups, setConditionGroups] = useState<ConditionGroup[]>([
    DEFAULT_CONDITION_GROUP,
  ]);
  const [approvalSteps, setApprovalSteps] = useState<ApprovalStep[]>(DEFAULT_APPROVAL_STEPS);
  const [approvalLine, setApprovalLine] = useState('');
  const [exceptUsers, setExceptUsers] = useState('');
  const [additionalOptions, setAdditionalOptions] = useState<AdditionalOptions>({
    allowSkipMemo: false,
    allowApiMemoOnly: false,
  });
  const [policyTarget, setPolicyTarget] = useState<PolicyTarget>({
    type: 'all',
  });
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [configId, setConfigId] = useState<string | undefined>();

  // 페이지 로드 시 기존 설정이 있다면 불러오기 (예시)
  useEffect(() => {
    loadExistingConfig();
  }, []);

  const loadExistingConfig = async () => {
    // 실제로는 URL 파라미터나 다른 방법으로 ID를 받아올 수 있습니다
    // 여기서는 예시로 첫 번째 설정을 불러옵니다
    const response = await apiService.getApprovalLineConfigs(1, 1);
    
    if (response.success && response.data && response.data.items.length > 0) {
      const config = response.data.items[0];
      setConfigId(config.id);
      setSelectedScope(config.scope);
      setConditionGroups(config.conditionGroups);
      setApprovalSteps(config.approvalSteps);
      setApprovalLine(config.approvalLine);
      setExceptUsers(config.exceptUsers);
      setAdditionalOptions(config.additionalOptions);
      setPolicyTarget(config.policyTarget);
    }
  };

  const handleSave = async () => {
    const config: Omit<ApprovalLineConfig, 'id' | 'createdAt' | 'updatedAt'> = {
      name: `${selectedScope} 결재라인`,
      scope: selectedScope,
      conditionGroups,
      approvalSteps,
      approvalLine,
      exceptUsers,
      additionalOptions,
      policyTarget,
    };

    setIsSaving(true);

    let response;
    if (configId) {
      response = await apiService.updateApprovalLineConfig(configId, config);
    } else {
      response = await apiService.createApprovalLineConfig(config);
    }

    setIsSaving(false);

    if (response.success) {
      alert(response.message || '설정이 저장되었습니다!');
      if (response.data?.id) {
        setConfigId(response.data.id);
      }
    } else {
      alert(response.error || '저장에 실패했습니다.');
    }
  };

  const handleMenuClick = (id: string) => {
    console.log('Menu clicked:', id);
    // 실제로는 라우팅 처리
  };

  const handleShowWizard = () => {
    alert('결재 마법사 기능은 준비 중입니다.');
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar menuItems={MENU_ITEMS} onMenuClick={handleMenuClick} />

      <main className="flex-1 py-10 px-16 bg-white">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">결재라인 커스텀 설정</h1>
            <p className="text-gray-600 text-sm">
              결재 프로세스 및 조건을 직접 설정할 수 있습니다.
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-primary text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? '저장 중...' : '저장하기'}
          </button>
        </div>

        <ScopeSelector
          selectedScope={selectedScope}
          onChange={setSelectedScope}
        />

        <ConditionSection
          conditionGroups={conditionGroups}
          onChange={setConditionGroups}
        />

        <ApprovalStepSection
          approvalSteps={approvalSteps}
          approvalLine={approvalLine}
          exceptUsers={exceptUsers}
          onApprovalLineChange={setApprovalLine}
          onExceptUsersChange={setExceptUsers}
          onShowWizard={handleShowWizard}
        />

        <AdditionalOptionsSection
          options={additionalOptions}
          onChange={setAdditionalOptions}
          onShowPolicyModal={() => setIsPolicyModalOpen(true)}
        />

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-primary text-white px-6 py-2.5 rounded font-semibold text-sm hover:bg-primary-hover transition-colors mt-5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? '저장 중...' : '저장하기'}
        </button>
      </main>

      <PolicyModal
        isOpen={isPolicyModalOpen}
        onClose={() => setIsPolicyModalOpen(false)}
        policyTarget={policyTarget}
        onChange={setPolicyTarget}
      />
    </div>
  );
};


