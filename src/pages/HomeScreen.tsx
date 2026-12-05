import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QuickActionButton } from '../components/QuickActionButton';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { BloodInventoryCard } from '../components/BloodInventoryCard';
import { BottomNavBar } from '../components/BottomNavBar';
import { APP_CONFIG, QUICK_ACTIONS } from '../data/mockData';
import { BloodInventoryItem } from '../types';
import { useBloodData } from '../context/BloodDataContext';

export interface HomeScreenProps {
  readonly className?: string;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const { inventorySummary, emergencyAlert } = useBloodData();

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
          <EmergencyBanner alert={emergencyAlert} />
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
            {inventorySummary.map((item) => (
              <BloodInventoryCard
                key={item.group}
                item={item}
                onClick={handleBloodCardClick}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav Bar */}
      <BottomNavBar />
    </div>
  );
};

export default HomeScreen;
