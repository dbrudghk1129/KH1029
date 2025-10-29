import React from 'react';
import type { AdditionalOptions } from '@/types';

interface AdditionalOptionsSectionProps {
  options: AdditionalOptions;
  onChange: (options: AdditionalOptions) => void;
  onShowPolicyModal: () => void;
}

export const AdditionalOptionsSection: React.FC<AdditionalOptionsSectionProps> = ({
  options,
  onChange,
  onShowPolicyModal,
}) => {
  return (
    <section className="mb-10 p-6 border border-dashed border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-base font-bold mb-5 text-gray-800">추가 설정 옵션</h2>

      <div className="my-5">
        <div className="flex items-center mb-3">
          <input
            type="checkbox"
            id="skip-memo"
            checked={options.allowSkipMemo}
            onChange={(e) => onChange({ ...options, allowSkipMemo: e.target.checked })}
            className="mr-2 w-[18px] h-[18px] cursor-pointer"
          />
          <label htmlFor="skip-memo" className="text-sm cursor-pointer">
            메모 생략 허용
          </label>
        </div>
        <div className="flex items-center mb-3">
          <input
            type="checkbox"
            id="allow-attach"
            checked={options.allowApiMemoOnly}
            onChange={(e) => onChange({ ...options, allowApiMemoOnly: e.target.checked })}
            className="mr-2 w-[18px] h-[18px] cursor-pointer"
          />
          <label htmlFor="allow-attach" className="text-sm cursor-pointer">
            API(Memo) 값만 허용
          </label>
        </div>
      </div>

      <div className="text-xs text-gray-500 mt-4 p-3 bg-gray-100 rounded leading-relaxed">
        • 추가 설명 Bric(team) 형태로 입력하면, TABINTERFACE 및 설정, ANS/DDE 모션 선택 기능
        <br />
        • 설정 방법 및 Except(제외자) 필드로 NDA 및 담당 권한, Audit의 Neo-Accounting/Snowflake 저장
        <br />
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onShowPolicyModal();
          }}
          className="text-info text-xs inline-block mt-2 hover:underline"
        >
          전체 직원 대상 설정
        </a>
      </div>
    </section>
  );
};



