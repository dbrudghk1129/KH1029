import { useState, useEffect, useCallback } from 'react';
import type {
  ApprovalLineConfig,
  ConditionGroup,
  ApprovalStep,
  AdditionalOptions,
  PolicyTarget,
  ApprovalScope,
} from '@/types';
import { apiService } from '@/services/api';
// 개발 중에는 mockApiService를 사용할 수 있습니다
// import { mockApiService as apiService } from '@/services/mockApi';

interface UseApprovalLineConfigReturn {
  selectedScope: ApprovalScope;
  conditionGroups: ConditionGroup[];
  approvalSteps: ApprovalStep[];
  approvalLine: string;
  exceptUsers: string;
  additionalOptions: AdditionalOptions;
  policyTarget: PolicyTarget;
  configId: string | undefined;
  isSaving: boolean;
  isLoading: boolean;
  error: string | null;
  setSelectedScope: (scope: ApprovalScope) => void;
  setConditionGroups: (groups: ConditionGroup[]) => void;
  setApprovalSteps: (steps: ApprovalStep[]) => void;
  setApprovalLine: (line: string) => void;
  setExceptUsers: (users: string) => void;
  setAdditionalOptions: (options: AdditionalOptions) => void;
  setPolicyTarget: (target: PolicyTarget) => void;
  saveConfig: (name?: string) => Promise<boolean>;
  loadConfig: (id: string) => Promise<void>;
}

export const useApprovalLineConfig = (
  initialConfigId?: string
): UseApprovalLineConfigReturn => {
  const [selectedScope, setSelectedScope] = useState<ApprovalScope>('비용');
  const [conditionGroups, setConditionGroups] = useState<ConditionGroup[]>([
    {
      id: `group-${Date.now()}`,
      conditions: [
        {
          id: `condition-${Date.now()}`,
          field: '금액',
          operator: '>',
          value: 5000000,
        },
      ],
    },
  ]);

  const [approvalSteps, setApprovalSteps] = useState<ApprovalStep[]>([
    {
      step: 1,
      approvers: [
        { id: '1', name: '1차승인자' },
        { id: '2', name: '2차승인자' },
        { id: '3', name: '3차승인자' },
        { id: '4', name: 'Head of Corp dev & Strategy' },
      ],
    },
  ]);

  const [approvalLine, setApprovalLine] = useState('');
  const [exceptUsers, setExceptUsers] = useState('');
  const [additionalOptions, setAdditionalOptions] = useState<AdditionalOptions>({
    allowSkipMemo: false,
    allowApiMemoOnly: false,
  });
  const [policyTarget, setPolicyTarget] = useState<PolicyTarget>({
    type: 'all',
  });

  const [configId, setConfigId] = useState<string | undefined>(initialConfigId);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadConfig = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);

    const response = await apiService.getApprovalLineConfig(id);

    if (response.success && response.data) {
      const config = response.data;
      setConfigId(config.id);
      setSelectedScope(config.scope);
      setConditionGroups(config.conditionGroups);
      setApprovalSteps(config.approvalSteps);
      setApprovalLine(config.approvalLine);
      setExceptUsers(config.exceptUsers);
      setAdditionalOptions(config.additionalOptions);
      setPolicyTarget(config.policyTarget);
    } else {
      setError(response.error || '설정을 불러오는데 실패했습니다.');
    }

    setIsLoading(false);
  }, []);

  const saveConfig = useCallback(
    async (name = '커스텀 결재라인'): Promise<boolean> => {
      const config: Omit<ApprovalLineConfig, 'id' | 'createdAt' | 'updatedAt'> = {
        name,
        scope: selectedScope,
        conditionGroups,
        approvalSteps,
        approvalLine,
        exceptUsers,
        additionalOptions,
        policyTarget,
      };

      setIsSaving(true);
      setError(null);

      let response;
      if (configId) {
        response = await apiService.updateApprovalLineConfig(configId, config);
      } else {
        response = await apiService.createApprovalLineConfig(config);
      }

      setIsSaving(false);

      if (response.success) {
        if (response.data?.id) {
          setConfigId(response.data.id);
        }
        return true;
      } else {
        setError(response.error || '저장에 실패했습니다.');
        return false;
      }
    },
    [
      selectedScope,
      conditionGroups,
      approvalSteps,
      approvalLine,
      exceptUsers,
      additionalOptions,
      policyTarget,
      configId,
    ]
  );

  useEffect(() => {
    if (initialConfigId) {
      loadConfig(initialConfigId);
    }
  }, [initialConfigId, loadConfig]);

  return {
    selectedScope,
    conditionGroups,
    approvalSteps,
    approvalLine,
    exceptUsers,
    additionalOptions,
    policyTarget,
    configId,
    isSaving,
    isLoading,
    error,
    setSelectedScope,
    setConditionGroups,
    setApprovalSteps,
    setApprovalLine,
    setExceptUsers,
    setAdditionalOptions,
    setPolicyTarget,
    saveConfig,
    loadConfig,
  };
};


