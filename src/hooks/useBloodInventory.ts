import { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { INITIAL_BLOOD_STOCK } from '../data/mockData';
import { BloodGroupStock } from '../types';

export interface UseBloodInventoryReturn {
  readonly searchQuery: string;
  readonly setSearchQuery: (q: string) => void;
  readonly selectedGroup: string;
  readonly setSelectedGroup: (group: string) => void;
  readonly sortByDate: boolean;
  readonly toggleSortByDate: () => void;
  readonly onlyAvailable: boolean;
  readonly toggleOnlyAvailable: () => void;
  readonly isRestricted: boolean;
  readonly toggleRestricted: () => void;
  readonly filteredStocks: readonly BloodGroupStock[];
  readonly totalResultsCount: number;
  readonly handleDeleteUnit: (group: string, unitId: string) => void;
}

export const useBloodInventory = (
  defaultRestricted = false
): UseBloodInventoryReturn => {
  const [searchParams] = useSearchParams();
  const initialRestricted =
    defaultRestricted || searchParams.get('restricted') === 'true';

  const [stocks, setStocks] =
    useState<readonly BloodGroupStock[]>(INITIAL_BLOOD_STOCK);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>(
    searchParams.get('group') || 'All'
  );
  const [sortByDate, setSortByDate] = useState<boolean>(true);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [isRestricted, setIsRestricted] = useState<boolean>(initialRestricted);

  const toggleRestricted = useCallback(() => {
    setIsRestricted((prev) => !prev);
  }, []);

  const toggleSortByDate = useCallback(() => {
    setSortByDate((prev) => !prev);
  }, []);

  const toggleOnlyAvailable = useCallback(() => {
    setOnlyAvailable((prev) => !prev);
  }, []);

  const handleDeleteUnit = useCallback((group: string, unitId: string) => {
    setStocks((prev) =>
      prev.map((stock) => {
        if (stock.group !== group) return stock;
        const updatedUnits = stock.units.filter((u) => u.id !== unitId);
        return {
          ...stock,
          totalUnits: updatedUnits.length,
          units: updatedUnits,
        };
      })
    );
  }, []);

  const filteredStocks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const mapped = stocks
      .filter(
        (stock) => selectedGroup === 'All' || stock.group === selectedGroup
      )
      .map((stock) => {
        let units = [...stock.units];

        if (onlyAvailable) {
          units = units.filter((u) => u.status === 'ACTIVE');
        }

        if (query) {
          const groupMatches = stock.group.toLowerCase().includes(query);
          if (!groupMatches) {
            units = units.filter(
              (u) =>
                u.donorName.toLowerCase().includes(query) ||
                u.entryNumber.toLowerCase().includes(query)
            );
          }
        }

        if (sortByDate) {
          units.sort((a, b) => a.ageDays - b.ageDays);
        }

        return {
          ...stock,
          totalUnits: units.length,
          units,
        };
      })
      .filter((stock) => {
        if (onlyAvailable && stock.units.length === 0) return false;
        if (!query) return true;
        return (
          stock.group.toLowerCase().includes(query) || stock.units.length > 0
        );
      });

    if (sortByDate) {
      return [...mapped].sort((a, b) => {
        const aMin = a.units.length > 0 ? Math.min(...a.units.map((u) => u.ageDays)) : Number.MAX_SAFE_INTEGER;
        const bMin = b.units.length > 0 ? Math.min(...b.units.map((u) => u.ageDays)) : Number.MAX_SAFE_INTEGER;
        return aMin - bMin;
      });
    }

    return mapped;
  }, [stocks, selectedGroup, onlyAvailable, sortByDate, searchQuery]);

  const totalResultsCount = useMemo(
    () => filteredStocks.reduce((acc, s) => acc + s.totalUnits, 0),
    [filteredStocks]
  );

  return {
    searchQuery,
    setSearchQuery,
    selectedGroup,
    setSelectedGroup,
    sortByDate,
    toggleSortByDate,
    onlyAvailable,
    toggleOnlyAvailable,
    isRestricted,
    toggleRestricted,
    filteredStocks,
    totalResultsCount,
    handleDeleteUnit,
  };
};

export default useBloodInventory;
