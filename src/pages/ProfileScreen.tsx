import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BottomNavBar } from '../components/BottomNavBar';
import { BLOOD_GROUPS } from '../data/mockData';
import { useProfile, ELIGIBILITY_OPTIONS } from '../hooks/useProfile';

export interface ProfileScreenProps {
  readonly className?: string;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    profile,
    editingPersonal,
    editingMedical,
    savedMessage,
    toggleEditPersonal,
    toggleEditMedical,
    updateField,
  } = useProfile();

  const logoutAction = (
    <button
      type="button"
      onClick={() => navigate('/login')}
      aria-label="Sign out"
      className="w-8 h-8 flex items-center justify-center text-on-surface-variant dark:text-outline-variant hover:bg-surface-container dark:hover:bg-outline/20 active:opacity-70 transition-all rounded-full"
    >
      <span className="material-symbols-outlined">logout</span>
    </button>
  );

  const inputClass =
    'text-right font-body-md px-2.5 py-1 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 text-on-surface dark:text-inverse-on-surface focus:ring-2 focus:ring-primary focus:border-primary outline-none w-48';

  return (
    <div
      className={`bg-background dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface font-body-md antialiased min-h-screen pb-28 font-sans ${className}`}
    >
      <main className="px-container-margin py-lg flex flex-col gap-lg max-w-[430px] mx-auto relative">
        {/* Inline Top Actions */}
        <div className="flex items-center justify-between">
          <h1 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim font-bold">
            Profile
          </h1>
          {logoutAction}
        </div>

        {/* Save Confirmation Toast */}
        {savedMessage && (
          <div className="bg-tertiary-fixed/50 dark:bg-tertiary-container/30 border border-tertiary/30 rounded-xl px-md py-sm text-label-sm font-medium text-tertiary dark:text-tertiary-fixed-dim flex items-center gap-2">
            <span className="material-symbols-outlined text-lg fill">check_circle</span>
            <span>{savedMessage}</span>
          </div>
        )}

        {/* Profile Header Section */}
        <section className="flex flex-col items-center text-center">
          <div className="relative w-24 h-24 rounded-full mb-md">
            <img
              src={profile.avatarUrl}
              alt={`${profile.fullName} portrait`}
              className="w-full h-full object-cover rounded-full shadow-md border-2 border-surface-container-lowest dark:border-outline"
            />
            <div className="absolute -bottom-2 -right-2 bg-primary-container dark:bg-primary text-on-primary font-label-bold text-label-bold px-2 py-1 rounded-full border-2 border-surface-container-lowest dark:border-inverse-surface shadow-sm">
              {profile.bloodGroup}
            </div>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-inverse-on-surface font-bold mb-xs">
            {profile.fullName}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant flex items-center gap-xs">
            {profile.role}
          </p>
        </section>

        {/* Notifications / Pending Approvals Card */}
        <section className="bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/30 dark:border-outline">
          <div className="flex items-center gap-sm mb-md pb-xs border-b border-outline-variant/40 dark:border-outline/40">
            <span className="material-symbols-outlined text-primary-container dark:text-primary-fixed-dim">
              notifications
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-semibold">
              Notifications
            </h3>
          </div>
          <ul className="flex flex-col">
            <li className="group">
              <Link
                to="/blood/approvals"
                className="flex justify-between items-center py-md min-h-[56px] hover:bg-surface-container-low dark:hover:bg-outline/10 transition-colors rounded-lg px-2 -mx-2"
              >
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant">
                    pending_actions
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body-lg text-body-lg text-on-surface dark:text-inverse-on-surface font-medium">
                      Blood Entry Approvals
                    </span>
                    <span className="text-label-sm text-on-surface-variant dark:text-outline-variant">
                      Guest entries awaiting review
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-xs">
                  <span className="bg-primary-container dark:bg-primary text-on-primary font-label-bold text-label-bold px-2 py-0.5 rounded-full">
                    {profile.pendingApprovalsCount} Pending
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant group-hover:translate-x-1 transition-transform">
                    chevron_right
                  </span>
                </div>
              </Link>
            </li>
          </ul>
        </section>

        {/* Personal Information Card */}
        <section className="bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/30 dark:border-outline">
          <div className="flex items-center gap-sm mb-md pb-xs border-b border-outline-variant/40 dark:border-outline/40">
            <span className="material-symbols-outlined text-primary-container dark:text-primary-fixed-dim">
              person
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-semibold">
              Personal Information
            </h3>
            <button
              type="button"
              onClick={toggleEditPersonal}
              className="ml-auto flex items-center gap-xs text-primary-container dark:text-primary-fixed-dim hover:opacity-80 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-lg">
                {editingPersonal ? 'check' : 'edit'}
              </span>
              <span className="font-label-bold text-label-bold uppercase tracking-wider">
                {editingPersonal ? 'Save' : 'Edit'}
              </span>
            </button>
          </div>
          <ul className="flex flex-col gap-sm">
            <li className="flex justify-between items-center py-sm gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Full Name
              </span>
              {editingPersonal ? (
                <input
                  type="text"
                  aria-label="Full Name"
                  value={profile.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className={inputClass}
                />
              ) : (
                <span className="font-body-md text-body-md font-medium text-on-surface dark:text-inverse-on-surface">
                  {profile.fullName}
                </span>
              )}
            </li>
            <li className="flex justify-between items-center py-sm border-t border-outline-variant/40 dark:border-outline/40 gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Email
              </span>
              {editingPersonal ? (
                <input
                  type="email"
                  aria-label="Email"
                  value={profile.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass}
                />
              ) : (
                <span className="font-body-md text-body-md font-medium text-on-surface dark:text-inverse-on-surface">
                  {profile.email}
                </span>
              )}
            </li>
            <li className="flex justify-between items-center py-sm border-t border-outline-variant/40 dark:border-outline/40 gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Phone
              </span>
              {editingPersonal ? (
                <input
                  type="tel"
                  aria-label="Phone"
                  value={profile.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputClass}
                />
              ) : (
                <span className="font-body-md text-body-md font-medium text-on-surface dark:text-inverse-on-surface">
                  {profile.phone}
                </span>
              )}
            </li>
            <li className="flex justify-between items-center py-sm border-t border-outline-variant/40 dark:border-outline/40 gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Date of Birth
              </span>
              {editingPersonal ? (
                <input
                  type="text"
                  aria-label="Date of Birth"
                  value={profile.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  className={inputClass}
                />
              ) : (
                <span className="font-body-md text-body-md font-medium text-on-surface dark:text-inverse-on-surface">
                  {profile.dateOfBirth}
                </span>
              )}
            </li>
          </ul>
        </section>

        {/* Medical Details Card */}
        <section className="bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/30 dark:border-outline">
          <div className="flex items-center gap-sm mb-md pb-xs border-b border-outline-variant/40 dark:border-outline/40">
            <span className="material-symbols-outlined text-primary-container dark:text-primary-fixed-dim">
              medical_information
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-semibold">
              Medical Details
            </h3>
            <button
              type="button"
              onClick={toggleEditMedical}
              className="ml-auto flex items-center gap-xs text-primary-container dark:text-primary-fixed-dim hover:opacity-80 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-lg">
                {editingMedical ? 'check' : 'edit'}
              </span>
              <span className="font-label-bold text-label-bold uppercase tracking-wider">
                {editingMedical ? 'Save' : 'Edit'}
              </span>
            </button>
          </div>
          <ul className="flex flex-col gap-sm">
            <li className="flex justify-between items-center py-sm gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Blood Group
              </span>
              {editingMedical ? (
                <select
                  aria-label="Blood Group"
                  value={profile.bloodGroup}
                  onChange={(e) => updateField('bloodGroup', e.target.value)}
                  className="font-body-md px-3 py-1 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 text-on-surface dark:text-inverse-on-surface focus:ring-2 focus:ring-primary outline-none"
                >
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="bg-error-container dark:bg-primary-container/30 text-on-secondary-container dark:text-primary-fixed-dim font-label-bold text-label-bold px-3 py-1 rounded-full">
                  {profile.bloodGroup}
                </span>
              )}
            </li>
            <li className="flex justify-between items-center py-sm border-t border-outline-variant/40 dark:border-outline/40 gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Last Donation
              </span>
              {editingMedical ? (
                <input
                  type="text"
                  aria-label="Last Donation"
                  value={profile.lastDonation}
                  onChange={(e) => updateField('lastDonation', e.target.value)}
                  className={inputClass}
                />
              ) : (
                <span className="font-body-md text-body-md font-medium text-on-surface dark:text-inverse-on-surface">
                  {profile.lastDonation}
                </span>
              )}
            </li>
            <li className="flex justify-between items-center py-sm border-t border-outline-variant/40 dark:border-outline/40 gap-2">
              <span className="font-body-md text-body-md text-on-surface-variant dark:text-outline-variant">
                Eligibility
              </span>
              {editingMedical ? (
                <select
                  aria-label="Eligibility"
                  value={profile.eligibility}
                  onChange={(e) => updateField('eligibility', e.target.value)}
                  className="font-body-md px-3 py-1 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 text-on-surface dark:text-inverse-on-surface focus:ring-2 focus:ring-primary outline-none"
                >
                  {ELIGIBILITY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="flex items-center gap-xs font-label-sm text-label-sm font-medium text-tertiary dark:text-tertiary-fixed-dim bg-tertiary-fixed/50 dark:bg-tertiary-container/30 px-2 py-1 rounded-md">
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                  {profile.eligibility}
                </span>
              )}
            </li>
          </ul>
        </section>

        {/* Account Settings Card */}
        <section className="bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md shadow-sm border border-outline-variant/30 dark:border-outline">
          <div className="flex items-center gap-sm mb-md pb-xs border-b border-outline-variant/40 dark:border-outline/40">
            <span className="material-symbols-outlined text-primary-container dark:text-primary-fixed-dim">
              settings
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-semibold">
              Account Settings
            </h3>
          </div>
          <ul className="flex flex-col">
            <li className="group">
              <Link
                to="/login"
                className="flex justify-between items-center py-md min-h-[56px] hover:bg-surface-container-low dark:hover:bg-outline/10 transition-colors rounded-lg px-2 -mx-2"
              >
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant">
                    lock
                  </span>
                  <span className="font-body-lg text-body-lg text-on-surface dark:text-inverse-on-surface">
                    Switch Account / Sign In
                  </span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant group-hover:translate-x-1 transition-transform">
                  chevron_right
                </span>
              </Link>
            </li>
            <li className="border-t border-outline-variant/40 dark:border-outline/40 group">
              <Link
                to="/terms?tab=privacy"
                className="flex justify-between items-center py-md min-h-[56px] hover:bg-surface-container-low dark:hover:bg-outline/10 transition-colors rounded-lg px-2 -mx-2"
              >
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant">
                    policy
                  </span>
                  <span className="font-body-lg text-body-lg text-on-surface dark:text-inverse-on-surface">
                    Privacy Policy
                  </span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant group-hover:translate-x-1 transition-transform">
                  chevron_right
                </span>
              </Link>
            </li>
          </ul>
        </section>

        {/* Admin Panel Button */}
        <section className="w-full">
          <Link
            to="/admin"
            className="w-full bg-surface-container-lowest dark:bg-inverse-surface rounded-xl p-md flex items-center justify-between shadow-sm border border-outline-variant/30 dark:border-outline active:scale-[0.98] transition-transform group"
          >
            <div className="flex items-center gap-md">
              <div className="w-10 h-10 rounded-full bg-surface-variant dark:bg-primary-container/30 text-primary-container dark:text-primary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined fill">
                  admin_panel_settings
                </span>
              </div>
              <span className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-semibold">
                Admin Panel
              </span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant dark:text-outline-variant group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </Link>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
};

export default ProfileScreen;
