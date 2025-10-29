import React from 'react';
import type { ConditionGroup, Condition } from '@/types';
import { ConditionRow } from './ConditionRow';

interface ConditionSectionProps {
  conditionGroups: ConditionGroup[];
  onChange: (groups: ConditionGroup[]) => void;
}

export const ConditionSection: React.FC<ConditionSectionProps> = ({
  conditionGroups,
  onChange,
}) => {
  const handleConditionChange = (groupIndex: number, conditionIndex: number, condition: Condition) => {
    const newGroups = [...conditionGroups];
    newGroups[groupIndex].conditions[conditionIndex] = condition;
    onChange(newGroups);
  };

  const handleConditionDelete = (groupIndex: number, conditionIndex: number) => {
    if (!confirm('이 조건을 삭제하시겠습니까?')) return;

    const newGroups = [...conditionGroups];
    newGroups[groupIndex].conditions.splice(conditionIndex, 1);
    
    // 조건이 없는 그룹은 삭제
    if (newGroups[groupIndex].conditions.length === 0) {
      newGroups.splice(groupIndex, 1);
    }
    
    onChange(newGroups);
  };

  const handleAddConditionToGroup = (groupIndex: number) => {
    const newGroups = [...conditionGroups];
    const newCondition: Condition = {
      id: `condition-${Date.now()}`,
      field: '금액',
      operator: '>',
      value: 0,
    };
    newGroups[groupIndex].conditions.push(newCondition);
    onChange(newGroups);
  };

  const handleAddOrGroup = () => {
    const newGroup: ConditionGroup = {
      id: `group-${Date.now()}`,
      conditions: [
        {
          id: `condition-${Date.now()}`,
          field: '금액',
          operator: '>',
          value: 0,
        },
      ],
    };
    onChange([...conditionGroups, newGroup]);
  };

  return (
    <section className="mb-10 p-6 border border-dashed border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-base font-bold mb-5 text-gray-800">
        조건 설정 (If this happens)
      </h2>

      {conditionGroups.map((group, groupIndex) => (
        <div key={group.id}>
          {groupIndex > 0 && (
            <div className="bg-white border border-primary text-primary px-4 py-1.5 rounded text-xs font-semibold my-2 inline-block">
              OR
            </div>
          )}

          {group.conditions.map((condition, conditionIndex) => (
            <div key={condition.id}>
              {conditionIndex > 0 && (
                <div className="bg-white border border-primary text-primary px-4 py-1.5 rounded text-xs font-semibold my-2 inline-block">
                  AND
                </div>
              )}
              <ConditionRow
                condition={condition}
                onChange={(c) => handleConditionChange(groupIndex, conditionIndex, c)}
                onDelete={() => handleConditionDelete(groupIndex, conditionIndex)}
              />
            </div>
          ))}

          <button
            onClick={() => handleAddConditionToGroup(groupIndex)}
            className="bg-white border border-primary text-primary px-4 py-2 rounded text-xs font-semibold hover:bg-primary-light transition-colors mt-2"
          >
            + AND condition
          </button>
        </div>
      ))}

      <button
        onClick={handleAddOrGroup}
        className="bg-white border border-primary text-primary px-4 py-2 rounded text-xs font-semibold hover:bg-primary-light transition-colors mt-4"
      >
        + OR condition
      </button>
    </section>
  );
};



