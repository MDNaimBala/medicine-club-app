import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAddBloodForm } from '../hooks/useAddBloodForm';
import { BLOOD_GROUPS, DONATION_TYPES } from '../data/mockData';

export interface AddBloodScreenProps {
  readonly className?: string;
}

export const AddBloodScreen: React.FC<AddBloodScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    donorName,
    setDonorName,
    donorPhone,
    setDonorPhone,
    bloodGroup,
    setBloodGroup,
    entryNumber,
    setEntryNumber,
    donationDate,
    setDonationDate,
    donationType,
    setDonationType,
    submittedBy,
    setSubmittedBy,
    lastUsedEntryNumber,
    isSubmitted,
    handleAutoFill,
    handleSubmit,
  } = useAddBloodForm();

  return (
    <div
      className={`bg-surface-bright dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen pb-40 font-sans antialiased ${className}`}
    >
      <main className="pt-lg px-container-margin max-w-[430px] mx-auto">
        {/* Inline Header */}
        <div className="flex items-center gap-3 mb-md">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold">
            Add Blood Entry
          </h1>
        </div>
        {/* Clinical Decorative Banner */}
        <div className="mb-lg overflow-hidden rounded-2xl h-32 relative bg-primary-container dark:bg-primary shadow-md">
          <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent pointer-events-none" />
          <div className="absolute inset-0 p-md flex flex-col justify-end">
            <span className="text-on-primary font-headline-md text-headline-md font-bold">
              New Donation Record
            </span>
            <span className="text-on-primary-container font-label-sm text-label-sm opacity-90">
              Ensure all clinical data matches laboratory reports.
            </span>
          </div>
        </div>

        {isSubmitted ? (
          <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-tertiary/30 rounded-2xl p-xl text-center space-y-3 shadow-sm">
            <span className="material-symbols-outlined text-5xl text-tertiary dark:text-tertiary-fixed-dim fill">
              check_circle
            </span>
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface">
              Blood Entry Recorded
            </h2>
            <p className="text-body-md text-on-surface-variant dark:text-outline-variant">
              Entry #{entryNumber} for {donorName} ({bloodGroup}) has been submitted.
            </p>
          </div>
        ) : (
          <form id="add-blood-form" onSubmit={handleSubmit}>
            <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl shadow-sm p-md space-y-lg border border-outline-variant/40 dark:border-outline">
              {/* Donor Name */}
              <div className="space-y-xs">
                <label
                  htmlFor="donor-name"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Donor Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline dark:text-outline-variant">
                    person
                  </span>
                  <input
                    id="donor-name"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Tariq Hassan"
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-xs">
                <label
                  htmlFor="donor-phone"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Donor Phone (Optional)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline dark:text-outline-variant">
                    call
                  </span>
                  <input
                    id="donor-phone"
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+880 1711-000000"
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                  />
                </div>
              </div>

              {/* Grid Row: Blood Group, Entry Number, Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                {/* Blood Group */}
                <div className="space-y-xs">
                  <label
                    htmlFor="blood-group"
                    className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                  >
                    Blood Group
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary dark:text-primary-fixed-dim">
                      bloodtype
                    </span>
                    <select
                      id="blood-group"
                      required
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="w-full pl-11 pr-8 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary appearance-none transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                    >
                      <option value="">Select Group</option>
                      {BLOOD_GROUPS.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined pointer-events-none text-outline dark:text-outline-variant">
                      expand_more
                    </span>
                  </div>
                </div>

                {/* Entry Number */}
                <div className="space-y-xs">
                  <label
                    htmlFor="entry-number"
                    className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                  >
                    Entry Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline dark:text-outline-variant">
                      tag
                    </span>
                    <input
                      id="entry-number"
                      type="text"
                      required
                      value={entryNumber}
                      onChange={(e) => setEntryNumber(e.target.value)}
                      placeholder="e.g. 1025"
                      className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <span className="text-label-sm text-on-surface-variant dark:text-outline-variant opacity-70">
                      Last used: {lastUsedEntryNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleAutoFill}
                      className="text-primary dark:text-primary-fixed-dim font-label-bold text-label-sm hover:underline active:opacity-70"
                    >
                      Auto-fill
                    </button>
                  </div>
                </div>

                {/* Date of Donation */}
                <div className="space-y-xs md:col-span-2">
                  <label
                    htmlFor="donation-date"
                    className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                  >
                    Date of Donation
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline dark:text-outline-variant">
                      calendar_today
                    </span>
                    <input
                      id="donation-date"
                      type="date"
                      value={donationDate}
                      onChange={(e) => setDonationDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                    />
                  </div>
                </div>
              </div>

              {/* Donation Type */}
              <div className="space-y-md">
                <span className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1">
                  Donation Type
                </span>
                <div className="grid gap-md grid-cols-3">
                  {DONATION_TYPES.map((option) => {
                    const isSelected = donationType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setDonationType(option.id)}
                        className={`flex flex-col items-center justify-center p-3 border rounded-xl cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-primary-container dark:bg-primary border-primary text-on-primary'
                            : 'border-outline-variant dark:border-outline bg-surface-container-lowest dark:bg-inverse-surface text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/10'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined mb-1 ${
                            isSelected
                              ? 'text-on-primary'
                              : 'text-outline dark:text-outline-variant'
                          }`}
                        >
                          {option.icon}
                        </span>
                        <span className="font-label-bold text-label-bold">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </form>
        )}
      </main>

      {/* Fixed Footer Action */}
      {!isSubmitted && (
        <footer className="fixed bottom-0 left-0 w-full p-4 bg-surface-container-lowest dark:bg-inverse-surface border-t border-surface-variant dark:border-outline shadow-2xl z-20">
          <div className="max-w-[430px] mx-auto">
            <div className="space-y-xs mb-3">
              <label
                htmlFor="submitted-by"
                className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
              >
                Submitted By
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline dark:text-outline-variant">
                  person_edit
                </span>
                <input
                  id="submitted-by"
                  type="text"
                  value={submittedBy}
                  onChange={(e) => setSubmittedBy(e.target.value)}
                  placeholder="Your Name"
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all font-body-md text-body-md outline-none text-on-surface dark:text-inverse-on-surface"
                />
              </div>
            </div>
            <button
              type="submit"
              form="add-blood-form"
              className="w-full bg-primary-container dark:bg-primary text-on-primary py-4 rounded-2xl font-headline-md text-headline-md font-bold shadow-lg active:scale-[0.98] hover:brightness-110 transition-all flex items-center justify-center space-x-2"
            >
              <span className="material-symbols-outlined">check_circle</span>
              <span>Submit Entry</span>
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default AddBloodScreen;
