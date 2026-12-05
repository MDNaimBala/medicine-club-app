import { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { INITIAL_BLOOD_STOCK } from '../data/mockData';
import { BloodGroupStock } from '../types';

export type InventoryFilterMode = 'bloodGroup' | 'date' | 'availability';

export interface UseBloodInventoryReturn {
  readonly searchQuery: string;
  readonly setSearchQuery: (q: string) => void;
  readonly selectedGroup: string;
  readonly setSelectedGroup: (group: string) => void;
  readonly activeFilter: InventoryFilterMode;
  readonly setActiveFilter: (mode: InventoryFilterMode) => void;
  readonly isRestricted: boolean;
  readonly toggleRestricted: () => void;
  readonly filteredStocks: readonly BloodGroupStock[];
  readonly totalResultsCount: number;
  readonly handleDeleteUnit: (group: string, unitId: string) => void;
}

export const useBloodInventory = (defaultRestricted = false): UseBloodInventoryReturn => {
  const [searchParams] = useSearchParams();
  const initialRestricted =
    defaultRestricted || searchParams.get('restricted') === 'true';

  const [stocks, setStocks] = useState<readonly BloodGroupStock[]>(INITIAL_BLOOD_STOCK);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>(
    searchParams.get('group') || 'All'
  );
  const [activeFilter, setActiveFilter] = useState<InventoryFilterMode>('bloodGroup');
  const [isRestricted, setIsRestricted] = useState<boolean>(initialRestricted);

  const toggleRestricted = useCallback(() => {
    setIsRestricted((prev) => !prev);
  }, []);

  const handleDeleteUnit = useCallback((group: string, unitId: string) => {
    setStocks((prev) =>
      prev.map((stock) => {
        if (stock.group !== group) return stock;
        const updatedUnits = stock.units.filter((u) => u.id !== unitId);
        return {
          ...stock,
          totalUnits: Math.max(0, stock.totalUnits - 1),
          units: updatedUnits,
        };
      })
    );
  }, []);

  const filteredStocks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return stocks
      .filter((stock) => selectedGroup === 'All' || stock.group === selectedGroup)
      .map((stock) => {
        let units = stock.units;
        if (activeFilter === 'availability') {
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
        return { ...stock, units };
      })
      .filter((stock) => {
        if (!query) return true;
        return (
          stock.group.toLowerCase().includes(query) || stock.units.length > 0
        );
      });
  }, [stocks, selectedGroup, activeFilter, searchQuery]);

  const totalResultsCount = useMemo(
    () => filteredStocks.reduce((acc, s) => acc + s.totalUnits, 0),
    [filteredStocks]
  );

  return {
    searchQuery,
    setSearchQuery,
    selectedGroup,
    setSelectedGroup,
    activeFilter,
    setActiveFilter,
    isRestricted,
    toggleRestricted,
    filteredStocks,
    totalResultsCount,
    handleDeleteUnit,
  };
};

export default useBloodInventory;
