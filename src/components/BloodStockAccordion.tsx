import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BloodGroupStock } from '../types';

export interface BloodStockAccordionProps {
  readonly stock: BloodGroupStock;
  readonly isRestricted: boolean;
  readonly onDeleteUnit: (group: string, unitId: string) => void;
  readonly className?: string;
}

export const BloodStockAccordion: React.FC<BloodStockAccordionProps> = ({
  stock,
  isRestricted,
  onDeleteUnit,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(Boolean(stock.defaultOpen));
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <div
      className={`bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-2xl overflow-hidden shadow-sm transition-all duration-200 ${
        isOpen ? 'ring-2 ring-primary/20 dark:ring-primary-fixed-dim/20' : ''
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center p-4 cursor-pointer select-none text-left hover:bg-surface-container-low/50 dark:hover:bg-outline/10 transition-colors"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary-fixed/40 dark:bg-primary-container/30 flex items-center justify-center border border-primary-fixed dark:border-primary/40 mr-4 flex-shrink-0">
          <span className="font-bold text-xl text-primary dark:text-primary-fixed-dim">
            {stock.group}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-on-surface dark:text-inverse-on-surface">
              {stock.totalUnits} {stock.totalUnits === 1 ? 'Unit' : 'Units'}
            </span>
          </div>
          <p className="text-xs text-outline dark:text-outline-variant font-medium">
            Last Updated: {stock.lastUpdated}
          </p>
        </div>
        <span
          className={`material-symbols-outlined text-outline dark:text-outline-variant transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 space-y-3 border-t border-surface-variant/40 dark:border-outline/30 pt-3 bg-surface-container-low/40 dark:bg-surface-dim/10">
          {isRestricted ? (
            <div className="flex flex-col items-center justify-center py-6 text-center space-y-3">
              <span className="material-symbols-outlined text-outline dark:text-outline-variant text-3xl">
                lock
              </span>
              <p className="text-sm text-on-surface-variant dark:text-outline-variant font-medium">
                Sign in to view details
              </p>
              <Link
                to="/login"
                className="px-6 py-2 bg-primary dark:bg-primary-container text-on-primary rounded-full font-label-sm active:scale-95 transition-transform"
              >
                Sign In
              </Link>
            </div>
          ) : stock.units.length === 0 ? (
            <p className="text-xs text-on-surface-variant dark:text-outline-variant text-center py-3">
              No matching donor records in this group.
            </p>
          ) : (
            stock.units.map((unit) => {
              const isMenuOpen = openMenuId === unit.id;
              return (
                <div
                  key={unit.id}
                  className="flex items-center justify-between bg-surface-container-lowest dark:bg-inverse-surface p-3 rounded-xl border border-outline-variant/40 dark:border-outline/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-on-surface dark:text-inverse-on-surface truncate">
                        {unit.donorName}
                      </p>
                      <span className="text-[10px] font-bold text-primary dark:text-primary-fixed-dim bg-primary-fixed/40 dark:bg-primary-container/30 px-1.5 py-0.5 rounded">
                        {unit.entryNumber}
                      </span>
                    </div>
                    <p className="text-[11px] text-outline dark:text-outline-variant">
                      {unit.ageDays} days old •{' '}
                      <span
                        className={`font-bold ${
                          unit.status === 'ACTIVE'
                            ? 'text-tertiary dark:text-tertiary-fixed-dim'
                            : 'text-error dark:text-primary-fixed-dim'
                        }`}
                      >
                        {unit.status}
                      </span>
                    </p>
                  </div>

                  <div className="relative flex-shrink-0">
                    <button
                      type="button"
                      aria-label={`Actions for ${unit.donorName}`}
                      onClick={() =>
                        setOpenMenuId(isMenuOpen ? null : unit.id)
                      }
                      className="p-1 text-outline dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed-dim focus:outline-none rounded-full"
                    >
                      <span className="material-symbols-outlined text-xl">
                        more_vert
                      </span>
                    </button>

                    {isMenuOpen && (
                      <div className="absolute right-0 mt-2 w-44 bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/50 dark:border-outline rounded-xl shadow-xl z-50 py-1 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onDeleteUnit(stock.group, unit.id);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-error dark:text-primary-fixed-dim hover:bg-error-container/40 dark:hover:bg-error/20 transition-colors"
                        >
                          <span className="material-symbols-outlined text-lg">
                            delete
                          </span>
                          <span className="font-semibold">Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default BloodStockAccordion;
