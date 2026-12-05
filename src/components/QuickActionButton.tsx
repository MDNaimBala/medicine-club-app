import React from 'react';
import { Link } from 'react-router-dom';
import { QuickActionItem } from '../types';

export interface QuickActionButtonProps {
  readonly action: QuickActionItem;
  readonly className?: string;
}

export const QuickActionButton: React.FC<QuickActionButtonProps> = ({
  action,
  className = '',
}) => {
  return (
    <Link
      to={action.route}
      className={`flex flex-col items-center gap-xs group transition-transform active:scale-95 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface shadow-sm border border-surface-variant/40 dark:border-outline/30 flex items-center justify-center text-primary dark:text-primary-fixed-dim group-hover:bg-primary-fixed dark:group-hover:bg-primary-container transition-colors">
        <span className="material-symbols-outlined text-2xl">
          {action.icon}
        </span>
      </div>
      <span className="text-[10px] font-semibold text-center leading-tight text-on-surface dark:text-inverse-on-surface">
        {action.label}
      </span>
    </Link>
  );
};

export default QuickActionButton;

