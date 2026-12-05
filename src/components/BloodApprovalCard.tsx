import React from 'react';
import { PendingBloodApproval } from '../types';

export interface BloodApprovalCardProps {
  readonly approval: PendingBloodApproval;
  readonly onApprove: (id: string) => void;
  readonly onReject: (id: string) => void;
  readonly className?: string;
}

export const BloodApprovalCard: React.FC<BloodApprovalCardProps> = ({
  approval,
  onApprove,
  onReject,
  className = '',
}) => {
  return (
    <article
      className={`bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/40 dark:border-outline flex flex-col gap-md ${className}`}
    >
      <div className="flex justify-between items-start border-b border-outline-variant/50 dark:border-outline/40 pb-sm">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold">
            {approval.donorName}
          </h2>
          <p className="font-label-sm text-on-surface-variant dark:text-outline-variant">
            {approval.entryNumber}
          </p>
        </div>
        <div className="bg-primary-container/10 dark:bg-primary-container/30 text-primary-container dark:text-primary-fixed-dim px-sm py-xs rounded-lg font-headline-md text-headline-md font-bold border border-primary-container/20 dark:border-primary/40">
          {approval.bloodGroup}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-sm">
        <div>
          <span className="font-label-sm text-on-surface-variant dark:text-outline-variant block mb-xs">
            Donation Type
          </span>
          <span className="font-body-md text-on-surface dark:text-inverse-on-surface block font-medium">
            {approval.donationType}
          </span>
        </div>
        <div>
          <span className="font-label-sm text-on-surface-variant dark:text-outline-variant block mb-xs">
            Submitted By
          </span>
          <span className="font-body-md text-on-surface dark:text-inverse-on-surface block font-medium">
            {approval.submittedBy}
          </span>
        </div>
      </div>

      <div className="flex gap-md pt-sm mt-xs">
        <button
          type="button"
          onClick={() => onReject(approval.id)}
          className="flex-1 bg-surface-container-highest dark:bg-error-container/20 text-error dark:text-primary-fixed-dim font-body-lg font-medium py-sm rounded-lg flex items-center justify-center hover:bg-surface-container-high dark:hover:bg-error/30 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined mr-sm">close</span>
          Reject
        </button>
        <button
          type="button"
          onClick={() => onApprove(approval.id)}
          className="flex-1 bg-tertiary-container dark:bg-tertiary text-on-tertiary font-body-lg font-medium py-sm rounded-lg flex items-center justify-center hover:opacity-90 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined mr-sm">check</span>
          Approve
        </button>
      </div>
    </article>
  );
};

export default BloodApprovalCard;
