import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '../data/mockData';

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
  readonly isSubmitted: boolean;
  readonly handleAutoFill: () => void;
  readonly handleSubmit: (e: React.FormEvent) => void;
  readonly handleReset: () => void;
}

export const useAddBloodForm = (): UseAddBloodFormReturn => {
  const navigate = useNavigate();
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [entryNumber, setEntryNumber] = useState('');
  const [donationDate, setDonationDate] = useState('');
  const [donationType, setDonationType] = useState<DonationType>('direct');
  const [submittedBy, setSubmittedBy] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAutoFill = useCallback(() => {
    const nextNumber = String(Number(APP_CONFIG.lastUsedEntryNumber) + 1);
    setEntryNumber(nextNumber);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!donorName || !bloodGroup || !entryNumber) return;
      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/blood');
      }, 1200);
    },
    [donorName, bloodGroup, entryNumber, navigate]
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
    isSubmitted,
    handleAutoFill,
    handleSubmit,
    handleReset,
  };
};

export default useAddBloodForm;
