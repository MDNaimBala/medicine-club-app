import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_TABS } from '../data/mockData';

export interface BottomNavBarProps {
  readonly className?: string;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ className = '' }) => {
  const location = useLocation();

  return (
    <nav
      className={`fixed bottom-0 left-0 w-full z-50 bg-surface-container-lowest dark:bg-inverse-surface border-t border-surface-variant dark:border-outline shadow-lg ${className}`}
    >
      <div className="max-w-[430px] mx-auto flex justify-around items-center px-2 py-3">
        {NAV_TABS.map((tab) => {
          const isActive =
            tab.route === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(tab.route);

          return (
            <Link
              key={tab.id}
              to={tab.route}
              className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all duration-150 active:scale-95 ${
                isActive
                  ? 'bg-surface-container dark:bg-surface-variant/30 text-primary dark:text-primary-fixed-dim font-bold'
                  : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed-dim'
              }`}
            >
              <span
                className={`material-symbols-outlined text-2xl ${
                  isActive ? 'fill' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-wider mt-1">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavBar;

