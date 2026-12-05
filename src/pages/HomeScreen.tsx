import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QuickActionButton } from '../components/QuickActionButton';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { BloodInventoryCard } from '../components/BloodInventoryCard';
import { BottomNavBar } from '../components/BottomNavBar';
import {
  APP_CONFIG,
  QUICK_ACTIONS,
  EMERGENCY_ALERT,
  BLOOD_INVENTORY,
} from '../data/mockData';
import { BloodInventoryItem, EmergencyAlert } from '../types';
import { EMERGENCY_STORAGE_KEY } from '../hooks/useRequestBloodForm';

const getActiveEmergencyAlert = (): EmergencyAlert => {
  try {
    const raw = localStorage.getItem(EMERGENCY_STORAGE_KEY);
    if (!raw) return EMERGENCY_ALERT;
    const parsed = JSON.parse(raw) as Partial<EmergencyAlert>;
    if (parsed.contactPhone && parsed.message) {
      return { ...EMERGENCY_ALERT, ...parsed };
    }
    return EMERGENCY_ALERT;
  } catch {
    return EMERGENCY_ALERT;
  }
};

export interface HomeScreenProps {
  readonly className?: string;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const activeAlert = getActiveEmergencyAlert();

  const handleBloodCardClick = (item: BloodInventoryItem) => {
    navigate(`/blood?group=${encodeURIComponent(item.group)}`);
  };

  return (
    <div
      className={`bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen font-sans antialiased relative pb-28 ${className}`}
    >
      <main className="max-w-[430px] mx-auto">
        {/* Hero Greeting Section */}
        <section className="px-container-margin pt-xl pb-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant uppercase tracking-widest">
                {APP_CONFIG.greetingPrefix}
              </p>
              <h2 className="font-headline-xl text-headline-xl text-on-surface dark:text-inverse-on-surface font-bold">
                Hello, {APP_CONFIG.userDisplayName}
              </h2>
            </div>
            <Link
              to="/profile"
              aria-label="User Profile"
              className="h-14 w-14 rounded-full bg-primary-container dark:bg-primary flex items-center justify-center text-on-primary shadow-lg hover:brightness-110 transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined scale-125 fill">
                person
              </span>
            </Link>
          </div>
        </section>

        {/* Quick Action Icons Row */}
        <section className="px-container-margin py-md grid grid-cols-4 gap-sm">
          {QUICK_ACTIONS.map((action) => (
            <QuickActionButton key={action.id} action={action} />
          ))}
        </section>

        {/* Emergency Highlight Banner */}
        <section className="px-container-margin py-md">
          <EmergencyBanner alert={activeAlert} />
        </section>

        {/* Blood Summary Inventory Grid */}
        <section className="px-container-margin py-md">
          <div className="flex items-center justify-between mb-sm">
            <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold">
              Inventory Status
            </h3>
            <Link
              to="/blood"
              className="text-primary dark:text-primary-fixed-dim text-body-md font-medium hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-md">
            {BLOOD_INVENTORY.map((item) => (
              <BloodInventoryCard
                key={item.group}
                item={item}
                onClick={handleBloodCardClick}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Contextual Floating Action Button (FAB) */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[430px] pointer-events-none z-40 flex justify-end px-6">
        <Link
          to="/blood/add"
          aria-label="Add new blood entry"
          className="pointer-events-auto w-14 h-14 bg-primary dark:bg-primary-container text-on-primary rounded-full shadow-2xl flex items-center justify-center active:scale-90 hover:brightness-110 transition-transform"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </Link>
      </div>

      {/* Bottom Nav Bar */}
      <BottomNavBar />
    </div>
  );
};

export default HomeScreen;

