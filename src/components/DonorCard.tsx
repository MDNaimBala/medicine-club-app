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
      className={`bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/40 dark:border-outline flex flex-col gap-3 relative overflow-hidden transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <div className="flex justify-between items-center gap-2">
        <div className="min-w-0">
          <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold truncate">
            {donor.name}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant mt-0.5">
            {donor.phone}
          </p>
        </div>

        <span className="bg-primary-fixed/50 dark:bg-primary-container/30 text-primary dark:text-primary-fixed-dim px-3 py-1 rounded-md font-label-bold text-label-bold flex-shrink-0">
          {donor.bloodLabel}
        </span>
      </div>

      <div className="flex gap-3 pt-1">
        <a
          href={`tel:${donor.phone.replace(/[^+\d]/g, '')}`}
          onClick={() => onCall(donor)}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-surface-container-low dark:bg-surface-dim/20 text-primary dark:text-primary-fixed-dim rounded-lg font-label-bold hover:bg-surface-container-high dark:hover:bg-outline/20 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-xl">call</span>
          Call
        </a>
      </div>
    </article>
  );
};

export default DonorCard;
