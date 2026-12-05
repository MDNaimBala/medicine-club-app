import React, { useState } from 'react';
import { LegalContentSection } from '../components/LegalContentSection';
import { useLegalAgreement } from '../hooks/useLegalAgreement';
import { TERMS_DOCUMENT, PRIVACY_DOCUMENT } from '../data/mockData';

export interface TermsScreenProps {
  readonly className?: string;
}

export const TermsScreen: React.FC<TermsScreenProps> = ({ className = '' }) => {
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');

  const {
    activeTab,
    setActiveTab,
    termsAccepted,
    toggleTermsAccepted,
    privacyAccepted,
    togglePrivacyAccepted,
    isAcceptEnabled,
    handleAcceptAndContinue,
    handleBack,
  } = useLegalAgreement();

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'EN' ? 'BN' : 'EN'));
  };

  const languagePill = (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Switch language from ${lang}`}
      className="flex items-center gap-1 px-2 py-1 rounded-lg border border-surface-variant dark:border-outline hover:bg-surface-container dark:hover:bg-outline/20 transition-colors text-on-surface dark:text-inverse-on-surface cursor-pointer"
    >
      <span className="material-symbols-outlined text-lg">language</span>
      <span className="text-label-bold">{lang}</span>
    </button>
  );

  return (
    <div
      className={`bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen w-full flex flex-col font-sans antialiased relative ${className}`}
    >
      {/* Main Content Area (Scrollable) */}
      <main className="flex-1 overflow-y-auto w-full max-w-[430px] mx-auto px-container-margin py-lg pb-48">
        {/* Inline Header */}
        <div className="flex items-center justify-between gap-2 mb-lg">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </button>
            <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold truncate">
              Legal Agreement
            </h1>
          </div>
          {languagePill}
        </div>
        {/* Segmented Tab Pill */}
        <div className="flex p-1 bg-surface-container dark:bg-surface-dim rounded-lg mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-label-bold transition-all ${
              activeTab === 'terms'
                ? 'bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface shadow-sm'
                : 'text-on-surface-variant dark:text-outline-variant hover:text-on-surface'
            }`}
          >
            Terms &amp; Conditions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-label-bold transition-all ${
              activeTab === 'privacy'
                ? 'bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface shadow-sm'
                : 'text-on-surface-variant dark:text-outline-variant hover:text-on-surface'
            }`}
          >
            Privacy Policy
          </button>
        </div>

        {/* Tab Body */}
        {activeTab === 'terms' ? (
          <LegalContentSection document={TERMS_DOCUMENT} />
        ) : (
          <LegalContentSection document={PRIVACY_DOCUMENT} />
        )}
      </main>

      {/* Fixed Bottom Action Container */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface-container-lowest dark:bg-inverse-surface border-t border-surface-variant dark:border-outline shadow-2xl px-container-margin py-md z-20">
        <div className="max-w-[430px] mx-auto space-y-4">
          <div className="space-y-3">
            <label className="flex items-start cursor-pointer group">
              <div className="flex items-center h-5 mt-0.5">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={toggleTermsAccepted}
                  className="h-5 w-5 rounded border-surface-variant text-primary-container focus:ring-primary-container cursor-pointer accent-primary"
                />
              </div>
              <div className="ml-3 text-sm">
                <span className="font-body-md text-on-surface dark:text-inverse-on-surface group-hover:text-primary transition-colors">
                  I agree to the{' '}
                  <span className="font-semibold text-primary dark:text-primary-fixed-dim">
                    Terms &amp; Conditions
                  </span>
                </span>
              </div>
            </label>

            <label className="flex items-start cursor-pointer group">
              <div className="flex items-center h-5 mt-0.5">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={togglePrivacyAccepted}
                  className="h-5 w-5 rounded border-surface-variant text-primary-container focus:ring-primary-container cursor-pointer accent-primary"
                />
              </div>
              <div className="ml-3 text-sm">
                <span className="font-body-md text-on-surface dark:text-inverse-on-surface group-hover:text-primary transition-colors">
                  I agree to the{' '}
                  <span className="font-semibold text-primary dark:text-primary-fixed-dim">
                    Privacy Policy
                  </span>
                </span>
              </div>
            </label>
          </div>

          <button
            type="button"
            disabled={!isAcceptEnabled}
            onClick={handleAcceptAndContinue}
            className={`w-full h-14 rounded-xl flex items-center justify-center font-headline-md text-headline-md font-bold transition-all duration-300 ease-in-out ${
              isAcceptEnabled
                ? 'bg-primary-container dark:bg-primary text-on-primary shadow-md hover:bg-primary active:scale-[0.98] cursor-pointer'
                : 'bg-surface-variant dark:bg-surface-dim text-on-surface-variant dark:text-outline opacity-60 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined mr-2 fill">
              check_circle
            </span>
            Accept &amp; Continue
          </button>
        </div>
      </footer>
    </div>
  );
};

export default TermsScreen;
