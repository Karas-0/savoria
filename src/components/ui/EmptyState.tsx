import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {icon && (
        <div className="mb-5 opacity-20 text-[#C9A050]">
          {icon}
        </div>
      )}
      <h3 className="font-display text-2xl text-[#3A3A3A] mb-2">{title}</h3>
      {description && (
        <p className="text-[#3A3A3A] text-sm max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}
