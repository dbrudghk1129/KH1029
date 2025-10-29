import React, { useState, useRef, KeyboardEvent } from 'react';

interface ApprovalLineChipInputProps {
  chips: string[];
  onChange: (chips: string[]) => void;
  placeholder?: string;
}

// 템플릿 및 자동완성 옵션
const TEMPLATE_OPTIONS = [
  '본인',
  '상위자',
  '팀장',
  '본부장',
  '임원',
  'CFO',
  'CEO',
  'HEAD OF CORP DEV & STRATEGY',
  'HEAD OF FINANCE',
  'HEAD OF OPERATIONS',
];

const QUICK_TEMPLATES = [
  { label: '기본 라인', chips: ['본인', '상위자', '팀장', '본부장'] },
  { label: '임원 결재', chips: ['본인', '상위자', '팀장', '본부장', '임원', 'CFO'] },
  { label: 'C-Level', chips: ['본인', '상위자', 'CFO', 'CEO'] },
];

export const ApprovalLineChipInput: React.FC<ApprovalLineChipInputProps> = ({
  chips,
  onChange,
  placeholder = '승인 라인을 입력하세요',
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 입력값에 따른 필터링된 제안
  const filteredSuggestions = TEMPLATE_OPTIONS.filter((option) =>
    option.toLowerCase().includes(inputValue.toLowerCase())
  );

  // 칩 추가
  const addChip = (value: string) => {
    if (value.trim() && !chips.includes(value.trim())) {
      onChange([...chips, value.trim()]);
      setInputValue('');
      setShowSuggestions(false);
    }
  };

  // 칩 삭제
  const removeChip = (index: number) => {
    const newChips = chips.filter((_, i) => i !== index);
    onChange(newChips);
  };

  // 엔터키 처리
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      addChip(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && chips.length > 0) {
      // 입력값이 없을 때 백스페이스 누르면 마지막 칩 삭제
      removeChip(chips.length - 1);
    }
  };

  // 제안 항목 클릭
  const handleSuggestionClick = (suggestion: string) => {
    addChip(suggestion);
    inputRef.current?.focus();
  };

  // 템플릿 적용
  const applyTemplate = (template: string[]) => {
    onChange(template);
    setShowTemplates(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      {/* 템플릿 버튼 */}
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          onClick={() => setShowTemplates(!showTemplates)}
          className="text-xs px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
        >
          📋 빠른 템플릿
        </button>
        {chips.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-xs px-3 py-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
          >
            전체 삭제
          </button>
        )}
      </div>

      {/* 템플릿 드롭다운 */}
      {showTemplates && (
        <div className="absolute z-10 top-10 left-0 bg-white border border-gray-300 rounded-lg shadow-lg p-2 min-w-[250px] mb-2">
          <div className="text-xs font-semibold text-gray-600 mb-2 px-2">빠른 템플릿</div>
          {QUICK_TEMPLATES.map((template, index) => (
            <button
              key={index}
              type="button"
              onClick={() => applyTemplate(template.chips)}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors"
            >
              <div className="font-medium text-gray-800">{template.label}</div>
              <div className="text-xs text-gray-500 mt-1">
                {template.chips.join(' → ')}
              </div>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowTemplates(false)}
            className="w-full text-center px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 mt-1"
          >
            닫기
          </button>
        </div>
      )}

      {/* 칩 입력 영역 */}
      <div
        className="min-h-[120px] p-3 border border-gray-300 rounded bg-white focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {/* 칩들 */}
        <div className="flex flex-wrap gap-2 mb-2">
          {chips.map((chip, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 bg-primary-light border border-primary text-primary px-3 py-1.5 rounded-full text-sm font-semibold"
            >
              <span className="text-xs text-gray-500">#{index + 1}</span>
              <span>{chip}</span>
              {index < chips.length - 1 && (
                <span className="text-primary font-bold">→</span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeChip(index);
                }}
                className="ml-1 text-primary hover:text-primary-hover transition-colors"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* 입력 필드 */}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowSuggestions(e.target.value.length > 0);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(inputValue.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={chips.length === 0 ? placeholder : '추가 입력...'}
          className="w-full outline-none text-sm bg-transparent"
        />
      </div>

      {/* 자동완성 제안 */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full text-left px-4 py-2 text-sm hover:bg-primary-light hover:text-primary transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* 안내 텍스트 */}
      <div className="mt-2 text-xs text-gray-500">
        💡 팁: Enter로 추가, Backspace로 삭제, 화살표는 자동으로 추가됩니다
      </div>
    </div>
  );
};


