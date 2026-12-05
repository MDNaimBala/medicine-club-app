import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBloodData } from '../context/BloodDataContext';

export type DonationType = 'direct' | 'exchange' | 'card';

export interface UseAddBloodFormReturn {
  readonly donorName: string;
  readonly setDonorName: (val: string) => void;
  readonly donorPhone: string;
  readonly setDonorPhone: (val: string) => void;
  readonly bloodGroup: string;
  readonly setBloodGroup: (val: string) => void;
  readonly entryNumber: string;
  readonly setEntryNumber: (val: string) => void;
  readonly donationDate: string;
  readonly setDonationDate: (val: string) => void;
  readonly donationType: DonationType;
  readonly setDonationType: (val: DonationType) => void;
  readonly submittedBy: string;
  readonly setSubmittedBy: (val: string) => void;
  readonly lastUsedEntryNumber: string;
  readonly isSubmitted: boolean;
  readonly handleAutoFill: () => void;
  readonly handleSubmit: (e: React.FormEvent) => void;
  readonly handleReset: () => void;
}

export const useAddBloodForm = (): UseAddBloodFormReturn => {
  const navigate = useNavigate();
  const { lastUsedEntryNumber, addPendingBloodEntry } = useBloodData();

  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [entryNumber, setEntryNumber] = useState('');
  const [donationDate, setDonationDate] = useState('');
  const [donationType, setDonationType] = useState<DonationType>('direct');
  const [submittedBy, setSubmittedBy] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAutoFill = useCallback(() => {
    const nextNumber = String(Number(lastUsedEntryNumber) + 1);
    setEntryNumber(nextNumber);
  }, [lastUsedEntryNumber]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!donorName || !bloodGroup || !entryNumber) return;

      addPendingBloodEntry({
        donorName,
        bloodGroup,
        entryNumber,
        donationType,
        submittedBy,
      });

      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/blood/approvals');
      }, 1000);
    },
    [donorName, bloodGroup, entryNumber, donationType, submittedBy, addPendingBloodEntry, navigate]
  );

  const handleReset = useCallback(() => {
    setIsSubmitted(false);
  }, []);

  return {
    donorName,
    setDonorName,
    donorPhone,
    setDonorPhone,
    bloodGroup,
    setBloodGroup,
    entryNumber,
    setEntryNumber,
    donationDate,
    setDonationDate,
    donationType,
    setDonationType,
    submittedBy,
    setSubmittedBy,
    lastUsedEntryNumber,
    isSubmitted,
    handleAutoFill,
    handleSubmit,
    handleReset,
  };
};

export default useAddBloodForm;
