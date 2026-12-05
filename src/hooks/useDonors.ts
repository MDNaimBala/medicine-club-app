import { useState, useMemo, useCallback } from 'react';
import { useBloodData } from '../context/BloodDataContext';
import { DonorProfile } from '../types';

export interface UseDonorsReturn {
  readonly searchQuery: string;
  readonly setSearchQuery: (q: string) => void;
  readonly selectedGroup: string;
  readonly setSelectedGroup: (group: string) => void;
  readonly filteredDonors: readonly DonorProfile[];
  readonly lastCalledDonor: string | null;
  readonly handleCallDonor: (donor: DonorProfile) => void;
}

export const useDonors = (): UseDonorsReturn => {
  const { donors } = useBloodData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('All Donors');
  const [lastCalledDonor, setLastCalledDonor] = useState<string | null>(null);

  const filteredDonors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return donors.filter((donor) => {
      const matchesGroup =
        selectedGroup === 'All Donors' || donor.bloodGroup === selectedGroup;
      if (!matchesGroup) return false;

      if (!query) return true;
      return (
        donor.name.toLowerCase().includes(query) ||
        donor.bloodGroup.toLowerCase().includes(query) ||
        donor.bloodLabel.toLowerCase().includes(query)
      );
    });
  }, [donors, searchQuery, selectedGroup]);

  const handleCallDonor = useCallback((donor: DonorProfile) => {
    setLastCalledDonor(`Calling ${donor.name} (${donor.phone})`);
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    selectedGroup,
    setSelectedGroup,
    filteredDonors,
    lastCalledDonor,
    handleCallDonor,
  };
};

export default useDonors;
