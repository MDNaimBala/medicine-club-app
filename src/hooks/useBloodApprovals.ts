import { useState, useMemo, useCallback } from 'react';
import { INITIAL_PENDING_APPROVALS } from '../data/mockData';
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
  const [items, setItems] = useState<readonly PendingBloodApproval[]>(
    INITIAL_PENDING_APPROVALS
  );
  const [filterType, setFilterType] = useState<ApprovalFilter>('All');
  const [lastActionMessage, setLastActionMessage] = useState<string | null>(null);

  const approvals = useMemo(() => {
    if (filterType === 'All') return items;
    return items.filter((item) => item.donationType === filterType);
  }, [items, filterType]);

  const handleApprove = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        setLastActionMessage(`Approved ${target.donorName} (${target.entryNumber})`);
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const handleReject = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        setLastActionMessage(`Rejected ${target.donorName} (${target.entryNumber})`);
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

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
