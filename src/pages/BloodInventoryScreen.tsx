import React from 'react';
import { Link } from 'react-router-dom';
import { BottomNavBar } from '../components/BottomNavBar';
import { BloodStockAccordion } from '../components/BloodStockAccordion';
import { useBloodInventory } from '../hooks/useBloodInventory';
import { BLOOD_GROUPS } from '../data/mockData';

export interface BloodInventoryScreenProps {
  readonly defaultRestricted?: boolean;
  readonly className?: string;
}

export const BloodInventoryScreen: React.FC<BloodInventoryScreenProps> = ({
  defaultRestricted = false,
  className = '',
}) => {
  const {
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
  } = useBloodInventory(defaultRestricted);

  const headerActions = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleRestricted}
        title={isRestricted ? 'Switch to Member View' : 'Preview Guest Restricted View'}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-bold border transition-colors ${
          isRestricted
            ? 'bg-error-container text-on-error-container border-error/30 dark:bg-error/20 dark:text-primary-fixed-dim'
            : 'bg-surface-container text-on-surface-variant border-outline-variant/50 dark:bg-surface-dim/20 dark:text-outline-variant'
        }`}
      >
        <span className="material-symbols-outlined text-sm">
          {isRestricted ? 'lock' : 'lock_open'}
        </span>
        <span className="hidden sm:inline">{isRestricted ? 'Guest' : 'Member'}</span>
      </button>
      <Link
        to="/blood/approvals"
        aria-label="Pending blood approvals"
        className="p-2 rounded-full text-primary dark:text-primary-fixed-dim hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
      >
        <span className="material-symbols-outlined text-xl">pending_actions</span>
      </Link>
    </div>
  );

  return (
    <div
      className={`bg-background dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface min-h-screen pb-28 font-sans antialiased ${className}`}
    >
      <main className="max-w-[430px] mx-auto px-container-margin space-y-lg pt-lg">
        {/* Inline Header & Actions */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim font-bold">
            Blood Inventory
          </h1>
          {headerActions}
        </div>

        {/* Search & Filter Section */}
        <section className="space-y-md">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blood group or donor..."
              className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm font-body-md text-on-surface dark:text-inverse-on-surface placeholder:text-outline/60"
            />
          </div>

          {/* Sort & Availability Chips (Date & Availability only) */}
          <div className="flex gap-sm overflow-x-auto pb-1">
            <button
              type="button"
              onClick={toggleSortByDate}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-label-sm whitespace-nowrap transition-colors border ${
                sortByDate
                  ? 'bg-primary dark:bg-primary-container text-on-primary shadow-sm border-primary'
                  : 'bg-surface-container-lowest dark:bg-inverse-surface border-outline-variant/40 dark:border-outline text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/20'
              }`}
            >
              <span
                className={`material-symbols-outlined text-lg ${
                  sortByDate ? 'fill' : ''
                }`}
              >
                calendar_today
              </span>
              Date (Latest)
            </button>

            <button
              type="button"
              onClick={toggleOnlyAvailable}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-label-sm whitespace-nowrap transition-colors border ${
                onlyAvailable
                  ? 'bg-primary dark:bg-primary-container text-on-primary shadow-sm border-primary'
                  : 'bg-surface-container-lowest dark:bg-inverse-surface border-outline-variant/40 dark:border-outline text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/20'
              }`}
            >
              <span
                className={`material-symbols-outlined text-lg ${
                  onlyAvailable ? 'fill' : ''
                }`}
              >
                check_circle
              </span>
              Availability
            </button>
          </div>

          {/* Blood Group Chips (Lower Row) */}
          <div className="flex gap-sm overflow-x-auto pb-1">
            {['All', ...BLOOD_GROUPS].map((group) => {
              const isSelected = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`px-6 py-2.5 rounded-full font-label-sm whitespace-nowrap transition-colors border min-w-[64px] text-center ${
                    isSelected
                      ? 'bg-primary dark:bg-primary-container text-on-primary shadow-sm border-primary'
                      : 'bg-surface-container-lowest dark:bg-inverse-surface border-outline-variant/40 dark:border-outline text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/20'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Inventory Section */}
        <section className="space-y-md">
          <div className="flex items-center justify-between border-b-2 border-primary/10 dark:border-outline/30 pb-2">
            <h2 className="font-headline-md text-on-surface dark:text-inverse-on-surface font-bold">
              Available Inventory
            </h2>
            <span className="font-label-bold text-primary dark:text-primary-fixed-dim uppercase">
              {totalResultsCount} Results
            </span>
          </div>

          <div className="space-y-3">
            {filteredStocks.length === 0 ? (
              <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-2xl p-lg text-center">
                <p className="text-body-md text-on-surface-variant dark:text-outline-variant">
                  No matching blood inventory found.
                </p>
              </div>
            ) : (
              filteredStocks.map((stock) => (
                <BloodStockAccordion
                  key={stock.group}
                  stock={stock}
                  isRestricted={isRestricted}
                  onDeleteUnit={handleDeleteUnit}
                />
              ))
            )}
          </div>
        </section>
      </main>

      {/* Circular FAB for Add Blood (matches Home Dashboard) */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[430px] pointer-events-none z-40 flex justify-end px-6">
        <Link
          to="/blood/add"
          aria-label="Add blood entry"
          className="pointer-events-auto w-14 h-14 bg-primary dark:bg-primary-container text-on-primary rounded-full shadow-2xl flex items-center justify-center active:scale-90 hover:brightness-110 transition-transform"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </Link>
      </div>

      <BottomNavBar />
    </div>
  );
};

export default BloodInventoryScreen;
