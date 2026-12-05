import React from 'react';
import { EmergencyAlert } from '../types';

export interface EmergencyBannerProps {
  readonly alert: EmergencyAlert;
  readonly onRespond?: () => void;
  readonly className?: string;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({
  alert,
  onRespond,
  className = '',
}) => {
  const telHref = `tel:${alert.contactPhone.replace(/[^+\d]/g, '')}`;

  return (
    <div
      className={`bg-primary-container dark:bg-primary rounded-xl p-md shadow-xl flex items-center gap-4 text-on-primary-container dark:text-on-primary relative overflow-hidden ${className}`}
    >
      <div className="absolute -right-4 -top-4 opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-[120px]">warning</span>
      </div>
      <div className="z-10 bg-white/20 p-3 rounded-full flex-shrink-0">
        <span className="material-symbols-outlined text-white text-3xl fill">
          emergency_share
        </span>
      </div>
      <div className="z-10 flex-1">
        <h3 className="font-headline-md text-headline-md text-white font-bold mb-1">
          {alert.title}
        </h3>
        <p className="text-body-md text-white/90 mb-3">{alert.message}</p>
        <a
          href={telHref}
          onClick={onRespond}
          aria-label={`Call ${alert.contactPhone} to respond`}
          className="inline-flex items-center gap-1.5 bg-surface-container-lowest text-primary dark:text-primary font-label-bold text-label-bold px-lg py-sm rounded-lg active:scale-95 hover:bg-surface-bright transition-all shadow-sm"
        >
          <span className="material-symbols-outlined text-base">call</span>
          <span>{alert.actionLabel}</span>
        </a>
      </div>
    </div>
  );
};

export default EmergencyBanner;
