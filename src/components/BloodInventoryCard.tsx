import React from 'react';
import { BloodInventoryItem } from '../types';

export interface BloodInventoryCardProps {
  readonly item: BloodInventoryItem;
  readonly onClick?: (item: BloodInventoryItem) => void;
  readonly className?: string;
}

export const BloodInventoryCard: React.FC<BloodInventoryCardProps> = ({
  item,
  onClick,
  className = '',
}) => {
  const isWarning = Boolean(item.isLowStock);

  return (
    <button
      type="button"
      onClick={() => onClick?.(item)}
      className={`p-md rounded-xl shadow-sm flex flex-col items-center transition-transform active:scale-95 text-center ${
        isWarning
          ? 'bg-surface-container-low dark:bg-error-container/20 border border-error/30 dark:border-error'
          : 'bg-surface-container-lowest dark:bg-inverse-surface border border-primary/10 dark:border-outline/30'
      } ${className}`}
    >
      <span
        className={`font-black text-2xl mb-1 ${
          isWarning
            ? 'text-error dark:text-primary-fixed-dim'
            : 'text-primary dark:text-primary-fixed-dim'
        }`}
      >
        {item.group}
      </span>
      <span
        className={`text-headline-lg font-headline-lg font-bold ${
          isWarning
            ? 'text-error dark:text-primary-fixed-dim'
            : 'text-on-surface dark:text-inverse-on-surface'
        }`}
      >
        {item.count.toString().padStart(2, '0')}
      </span>
      <span className="text-label-sm text-on-surface-variant dark:text-outline-variant">
        Units
      </span>
    </button>
  );
};

export default BloodInventoryCard;

