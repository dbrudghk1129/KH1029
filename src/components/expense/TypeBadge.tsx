import { getRequestTypeLabel, getRequestTypeColor } from '@/lib/utils';
import type { RequestType } from '@/types/expense';

interface TypeBadgeProps {
  type: RequestType;
}

export function TypeBadge({ type }: TypeBadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRequestTypeColor(type)}`}>
      {getRequestTypeLabel(type)}
    </span>
  );
}


