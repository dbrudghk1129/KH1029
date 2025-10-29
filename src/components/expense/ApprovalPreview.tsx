import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { ApprovalStep } from '@/types/expense';

interface ApprovalPreviewProps {
  approvalLine: ApprovalStep[];
  title?: string;
}

export function ApprovalPreview({ approvalLine, title = '예상 결재 라인' }: ApprovalPreviewProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-base font-semibold text-gray-900 mb-4">{title}</h3>
      
      <div className="space-y-4">
        {approvalLine.map((step, index) => {
          const isApproved = !!step.approvedAt;
          const isPending = !isApproved && index === approvalLine.findIndex(s => !s.approvedAt);
          
          return (
            <div key={step.order} className="flex items-start gap-4">
              {/* Icon */}
              <div className="flex-shrink-0 mt-1">
                {isApproved ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : isPending ? (
                  <Clock className="w-6 h-6 text-yellow-500" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-500">STEP {step.order}</span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">{step.role}</span>
                </div>
                <p className="text-sm font-medium text-gray-900 mt-1">{step.displayName}</p>
                {step.approvedAt && (
                  <p className="text-xs text-gray-500 mt-1">
                    승인 완료
                  </p>
                )}
                {isPending && (
                  <p className="text-xs text-yellow-600 mt-1">
                    승인 대기 중
                  </p>
                )}
              </div>

              {/* Connector Line */}
              {index < approvalLine.length - 1 && (
                <div className="absolute left-[27px] mt-10 w-0.5 h-8 bg-gray-200" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}


