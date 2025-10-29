import { useState } from 'react';
// TODO: refine types later
// import type { ApprovalStep } from '@/types';
import { ApprovalLineChipInput } from './ApprovalLineChipInput';

interface ApprovalStepSectionProps {
  // approvalSteps: ApprovalStep[]; // TODO: refine types later - unused
  approvalLine: string;
  exceptUsers: string;
  onApprovalLineChange: (value: string) => void;
  onExceptUsersChange: (value: string) => void;
  // onShowWizard: () => void; // TODO: refine types later - unused
}

export const ApprovalStepSection: React.FC<ApprovalStepSectionProps> = ({
  // approvalSteps, // TODO: refine types later - unused
  approvalLine,
  exceptUsers,
  onApprovalLineChange,
  onExceptUsersChange,
  // onShowWizard, // TODO: refine types later - unused
}) => {
  // 승인 라인을 칩 배열로 관리
  const [approvalLineChips, setApprovalLineChips] = useState<string[]>(
    approvalLine ? approvalLine.split('→').map(s => s.trim()) : []
  );

  // 제외자를 칩 배열로 관리
  const [exceptUsersChips, setExceptUsersChips] = useState<string[]>(
    exceptUsers ? exceptUsers.split(',').map(s => s.trim()) : []
  );

  // 칩 변경 시 문자열로 변환하여 상위 컴포넌트에 전달
  const handleApprovalLineChipsChange = (chips: string[]) => {
    setApprovalLineChips(chips);
    onApprovalLineChange(chips.join(' → '));
  };

  const handleExceptUsersChipsChange = (chips: string[]) => {
    setExceptUsersChips(chips);
    onExceptUsersChange(chips.join(', '));
  };

  return (
    <section className="mb-10 p-6 border border-dashed border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-base font-bold mb-5 text-gray-800">
        결재 단계 설정 (Then this will happen)
      </h2>

      <div className="mb-8">
        <div className="text-sm font-semibold mb-3 text-gray-600">
          Approval line (승인 라인) 
          <span className="ml-2 text-xs font-normal text-gray-500">
            칩 형태로 순서대로 입력하세요
          </span>
        </div>
        <ApprovalLineChipInput
          chips={approvalLineChips}
          onChange={handleApprovalLineChipsChange}
          placeholder="승인 라인을 입력하세요 (예: 본인, 상위자, 팀장)"
        />
      </div>

      <div className="mb-8">
        <div className="text-sm font-semibold mb-3 text-gray-600">
          Except (제외자)
          <span className="ml-2 text-xs font-normal text-gray-500">
            제외할 승인자를 입력하세요
          </span>
        </div>
        <ApprovalLineChipInput
          chips={exceptUsersChips}
          onChange={handleExceptUsersChipsChange}
          placeholder="제외할 승인자를 입력하세요 (예: 인턴, 수습)"
        />
      </div>
    </section>
  );
};


