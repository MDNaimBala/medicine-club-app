import React from 'react';
import { Link } from 'react-router-dom';
import { BottomNavBar } from '../components/BottomNavBar';
import { DonorCard } from '../components/DonorCard';
import { useDonors } from '../hooks/useDonors';
import { BLOOD_GROUPS } from '../data/mockData';

export interface DonorListScreenProps {
  readonly className?: string;
}

export const DonorListScreen: React.FC<DonorListScreenProps> = ({
  className = '',
}) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedGroup,
    setSelectedGroup,
    filteredDonors,
    lastCalledDonor,
    handleCallDonor,
  } = useDonors();

  return (
    <div
      className={`bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen pb-28 font-sans antialiased ${className}`}
    >
      <main className="max-w-[430px] mx-auto px-container-margin py-lg space-y-lg">
        {/* Page Title & Search Cluster */}
        <div className="space-y-md">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim font-bold">
              Donors
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
              Manage and connect with your blood donor network.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search donors by name or blood group..."
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary font-body-md transition-all shadow-sm outline-none text-on-surface dark:text-inverse-on-surface placeholder:text-outline/60"
            />
          </div>

          {/* Quick Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All Donors', ...BLOOD_GROUPS].map((group) => {
              const isSelected = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`px-4 py-1.5 rounded-full font-label-bold text-label-bold whitespace-nowrap cursor-pointer transition-colors border ${
                    isSelected
                      ? 'bg-primary dark:bg-primary-container text-on-primary border-primary shadow-sm'
                      : 'bg-surface-container-lowest dark:bg-inverse-surface border-outline-variant dark:border-outline text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/20'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Call Toast Feedback */}
        {lastCalledDonor && (
          <div className="bg-surface-container dark:bg-surface-dim/30 border border-outline-variant dark:border-outline rounded-xl px-md py-sm text-label-sm font-medium text-on-surface dark:text-inverse-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-lg">
              call
            </span>
            <span>{lastCalledDonor}</span>
          </div>
        )}

        {/* Donor Cards List */}
        <div className="grid grid-cols-1 gap-md">
          {filteredDonors.length === 0 ? (
            <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-xl p-lg text-center">
              <p className="text-body-md text-on-surface-variant dark:text-outline-variant">
                No donors match your search criteria.
              </p>
            </div>
          ) : (
            filteredDonors.map((donor) => (
              <DonorCard
                key={donor.id}
                donor={donor}
                onCall={handleCallDonor}
              />
            ))
          )}
        </div>
      </main>

      {/* FAB for Add Donor */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[430px] pointer-events-none z-40 flex justify-end px-6">
        <Link
          to="/donors/add"
          aria-label="Add new donor"
          className="pointer-events-auto bg-primary dark:bg-primary-container text-on-primary w-14 h-14 rounded-full flex items-center justify-center shadow-lg active:scale-95 hover:brightness-110 transition-all"
        >
          <span className="material-symbols-outlined">person_add</span>
        </Link>
      </div>

      <BottomNavBar />
    </div>
  );
};

export default DonorListScreen;
