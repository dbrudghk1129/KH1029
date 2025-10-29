import React from 'react';
import type { Condition, ConditionField, ComparisonOperator } from '@/types';

interface ConditionRowProps {
  condition: Condition;
  onChange: (condition: Condition) => void;
  onDelete: () => void;
}

const FIELD_OPTIONS: ConditionField[] = ['금액', '부서', '프로젝트', '예산항목'];

const OPERATOR_OPTIONS: { value: ComparisonOperator; label: string }[] = [
  { value: '>', label: '보다 큰 (>)' },
  { value: '<', label: '보다 작은 (<)' },
  { value: '=', label: '같음 (=)' },
  { value: 'includes', label: '포함' },
  { value: 'excludes', label: '제외' },
];

export const ConditionRow: React.FC<ConditionRowProps> = ({
  condition,
  onChange,
  onDelete,
}) => {
  const handleFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...condition, field: e.target.value as ConditionField });
  };

  const handleOperatorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...condition, operator: e.target.value as ComparisonOperator });
  };

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = condition.field === '금액' ? Number(e.target.value) : e.target.value;
    onChange({ ...condition, value });
  };

  const isNumericField = condition.field === '금액';

  return (
    <div className="flex gap-3 items-center mb-3">
      <select
        value={condition.field}
        onChange={handleFieldChange}
        className="min-w-[150px] px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      >
        {FIELD_OPTIONS.map((field) => (
          <option key={field} value={field}>
            {field}
          </option>
        ))}
      </select>

      <select
        value={condition.operator}
        onChange={handleOperatorChange}
        className="min-w-[150px] px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      >
        {OPERATOR_OPTIONS.map((op) => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>

      <input
        type={isNumericField ? 'number' : 'text'}
        value={condition.value}
        onChange={handleValueChange}
        placeholder={isNumericField ? '금액 입력' : '값 입력'}
        className={`
          px-3 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
          ${isNumericField ? 'w-52' : 'flex-1'}
        `}
      />

      <button
        onClick={onDelete}
        className="bg-gray-100 text-gray-600 border border-gray-300 px-3 py-2 rounded text-xs hover:bg-gray-200 transition-colors"
      >
        삭제
      </button>
    </div>
  );
};



