import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNavBar } from '../components/BottomNavBar';
import { BloodApprovalCard } from '../components/BloodApprovalCard';
import { useBloodApprovals, ApprovalFilter } from '../hooks/useBloodApprovals';

export interface BloodApprovalsScreenProps {
  readonly className?: string;
}

const FILTER_CYCLE: readonly ApprovalFilter[] = [
  'All',
  'Direct Donation',
  'Replacement',
  'Card',
];

export const BloodApprovalsScreen: React.FC<BloodApprovalsScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    approvals,
    filterType,
    setFilterType,
    lastActionMessage,
    handleApprove,
    handleReject,
  } = useBloodApprovals();

  const cycleFilter = () => {
    const idx = FILTER_CYCLE.indexOf(filterType);
    const next = FILTER_CYCLE[(idx + 1) % FILTER_CYCLE.length];
    setFilterType(next);
  };

  return (
    <div
      className={`bg-background dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface font-body-md antialiased min-h-screen pb-28 font-sans ${className}`}
    >
      <main className="max-w-[430px] mx-auto px-container-margin py-lg space-y-lg">
        {/* Inline Header */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim font-bold">
            Pending Approvals
          </h1>
        </div>
        {/* Filter / Summary Row */}
        <div className="flex items-center justify-between">
          <p className="font-body-md text-on-surface-variant dark:text-outline-variant">
            {approvals.length}{' '}
            {approvals.length === 1 ? 'request requires' : 'requests require'}{' '}
            your attention.
          </p>
          <button
            type="button"
            onClick={cycleFilter}
            className="flex items-center text-primary dark:text-primary-fixed-dim font-label-bold text-label-bold uppercase tracking-wider px-3 py-1.5 rounded-lg hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined mr-xs text-base">
              filter_list
            </span>
            {filterType === 'All' ? 'FILTER' : filterType}
          </button>
        </div>

        {/* Action Feedback Toast */}
        {lastActionMessage && (
          <div className="bg-surface-container dark:bg-surface-dim/30 border border-outline-variant dark:border-outline rounded-xl px-md py-sm text-label-sm font-medium text-on-surface dark:text-inverse-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-lg">
              info
            </span>
            <span>{lastActionMessage}</span>
          </div>
        )}

        {/* Approval Cards */}
        {approvals.length === 0 ? (
          <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-2xl p-xl text-center space-y-2 shadow-sm">
            <span className="material-symbols-outlined text-4xl text-tertiary dark:text-tertiary-fixed-dim">
              task_alt
            </span>
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface">
              All Caught Up
            </h2>
            <p className="text-body-md text-on-surface-variant dark:text-outline-variant">
              No pending blood entry approvals match this filter.
            </p>
          </div>
        ) : (
          <div className="space-y-lg">
            {approvals.map((approval) => (
              <BloodApprovalCard
                key={approval.id}
                approval={approval}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            ))}
          </div>
        )}
      </main>

      <BottomNavBar />
    </div>
  );
};

export default BloodApprovalsScreen;
