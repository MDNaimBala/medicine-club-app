import React from 'react';
import { DonorProfile } from '../types';

export interface DonorCardProps {
  readonly donor: DonorProfile;
  readonly onCall: (donor: DonorProfile) => void;
  readonly className?: string;
}

export const DonorCard: React.FC<DonorCardProps> = ({
  donor,
  onCall,
  className = '',
}) => {
  return (
    <article
      className={`bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/40 dark:border-outline flex flex-col gap-4 relative overflow-hidden transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <div className="flex justify-between items-start gap-2">
        <div className="min-w-0">
          <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold truncate">
            {donor.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="bg-primary-fixed/50 dark:bg-primary-container/30 text-primary dark:text-primary-fixed-dim px-2 py-0.5 rounded-md font-label-bold text-label-bold">
              {donor.bloodLabel}
            </span>
          </div>
        </div>

        <div
          className={`px-3 py-1 rounded-full font-label-bold text-[10px] flex items-center gap-1.5 uppercase tracking-wider flex-shrink-0 ${
            donor.isAvailable
              ? 'bg-tertiary-fixed/50 dark:bg-tertiary-container/30 text-tertiary dark:text-tertiary-fixed-dim'
              : 'bg-secondary-fixed/60 dark:bg-error-container/20 text-secondary dark:text-primary-fixed-dim'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              donor.isAvailable
                ? 'bg-tertiary dark:bg-tertiary-fixed-dim'
                : 'bg-secondary dark:bg-primary-fixed-dim'
            }`}
          />
          {donor.isAvailable ? 'Available' : 'Not Available'}
        </div>
      </div>

      <div className="flex justify-between items-center py-2 border-y border-surface-variant/50 dark:border-outline/30">
        <div className="text-center flex-1">
          <p className="text-[10px] text-outline dark:text-outline-variant font-label-bold uppercase">
            Last Donation
          </p>
          <p className="font-body-md font-semibold text-on-surface dark:text-inverse-on-surface">
            {donor.lastDonation}
          </p>
        </div>
        <div className="w-px h-8 bg-surface-variant dark:bg-outline/40" />
        <div className="text-center flex-1">
          <p className="text-[10px] text-outline dark:text-outline-variant font-label-bold uppercase">
            Total
          </p>
          <p className="font-body-md font-semibold text-on-surface dark:text-inverse-on-surface">
            {donor.totalDonations}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <a
          href={`tel:${donor.phone.replace(/[^+\d]/g, '')}`}
          onClick={() => onCall(donor)}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-surface-container-low dark:bg-surface-dim/20 text-on-surface dark:text-inverse-on-surface rounded-lg font-label-bold hover:bg-surface-container-high dark:hover:bg-outline/20 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-xl">call</span>
          Call
        </a>
      </div>
    </article>
  );
};

export default DonorCard;
