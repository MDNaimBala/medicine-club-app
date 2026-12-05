import { useState, useMemo, useCallback } from 'react';
import { useBloodData } from '../context/BloodDataContext';
import { PendingBloodApproval } from '../types';

export type ApprovalFilter = 'All' | 'Direct Donation' | 'Replacement' | 'Card';

export interface UseBloodApprovalsReturn {
  readonly approvals: readonly PendingBloodApproval[];
  readonly filterType: ApprovalFilter;
  readonly setFilterType: (filter: ApprovalFilter) => void;
  readonly lastActionMessage: string | null;
  readonly handleApprove: (id: string) => void;
  readonly handleReject: (id: string) => void;
}

export const useBloodApprovals = (): UseBloodApprovalsReturn => {
  const { approvals: allApprovals, approveEntry, rejectEntry } = useBloodData();
  const [filterType, setFilterType] = useState<ApprovalFilter>('All');
  const [lastActionMessage, setLastActionMessage] = useState<string | null>(null);

  const approvals = useMemo(() => {
    if (filterType === 'All') return allApprovals;
    return allApprovals.filter((item) => item.donationType === filterType);
  }, [allApprovals, filterType]);

  const handleApprove = useCallback(
    (id: string) => {
      const target = approveEntry(id);
      if (target) {
        setLastActionMessage(
          `Approved ${target.donorName} (${target.bloodGroup}) into live inventory`
        );
      }
    },
    [approveEntry]
  );

  const handleReject = useCallback(
    (id: string) => {
      const target = rejectEntry(id);
      if (target) {
        setLastActionMessage(`Rejected ${target.donorName} (${target.entryNumber})`);
      }
    },
    [rejectEntry]
  );

  return {
    approvals,
    filterType,
    setFilterType,
    lastActionMessage,
    handleApprove,
    handleReject,
  };
};

export default useBloodApprovals;
