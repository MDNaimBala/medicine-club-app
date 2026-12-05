import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRequestBloodForm } from '../hooks/useRequestBloodForm';
import { BLOOD_GROUPS } from '../data/mockData';

export interface RequestBloodScreenProps {
  readonly className?: string;
}

export const RequestBloodScreen: React.FC<RequestBloodScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    bloodGroup,
    setBloodGroup,
    location,
    setLocation,
    contactNumber,
    setContactNumber,
    caseType,
    setCaseType,
    medicalBackground,
    setMedicalBackground,
    additionalDetails,
    setAdditionalDetails,
    isSubmitted,
    handleSubmit,
  } = useRequestBloodForm();

  return (
    <div
      className={`bg-background dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface font-body-md min-h-screen pb-12 font-sans antialiased ${className}`}
    >
      <main className="p-container-margin max-w-[430px] mx-auto">
        {/* Inline Header */}
        <div className="flex items-center gap-3 mb-lg">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface font-bold">
            Request Blood
          </h1>
        </div>
        {isSubmitted ? (
          <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-tertiary/30 rounded-2xl p-xl text-center space-y-3 shadow-sm mt-6">
            <span className="material-symbols-outlined text-5xl text-tertiary dark:text-tertiary-fixed-dim fill">
              check_circle
            </span>
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface">
              Blood Request Broadcasted
            </h2>
            <p className="text-body-md text-on-surface-variant dark:text-outline-variant">
              Urgent request for {bloodGroup} at {location} has been posted.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-lg">
            {/* Blood Group */}
            <div className="space-y-sm">
              <label
                htmlFor="req-blood-group"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Blood Group
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-outline-variant">
                  bloodtype
                </span>
                <select
                  id="req-blood-group"
                  required
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors appearance-none font-body-md text-body-md text-on-surface dark:text-inverse-on-surface"
                >
                  <option value="" disabled>
                    Select Blood Group
                  </option>
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline dark:text-outline-variant">
                  expand_more
                </span>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-sm">
              <label
                htmlFor="req-location"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Location
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-outline-variant">
                  location_on
                </span>
                <input
                  id="req-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. SBMC Hospital, Barishal"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-body-md text-body-md text-on-surface dark:text-inverse-on-surface"
                />
              </div>
            </div>

            {/* Contact Number */}
            <div className="space-y-sm">
              <label
                htmlFor="req-phone"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Contact Number
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-outline-variant">
                  phone
                </span>
                <input
                  id="req-phone"
                  type="tel"
                  required
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="+880 1711-000000"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-body-md text-body-md text-on-surface dark:text-inverse-on-surface"
                />
              </div>
            </div>

            {/* Case Type */}
            <div className="space-y-sm">
              <label
                htmlFor="req-case"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Case Type
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-outline-variant">
                  medical_information
                </span>
                <input
                  id="req-case"
                  type="text"
                  required
                  value={caseType}
                  onChange={(e) => setCaseType(e.target.value)}
                  placeholder="e.g., Thalassemia, Delivery, Surgery"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-body-md text-body-md text-on-surface dark:text-inverse-on-surface"
                />
              </div>
            </div>

            {/* Medical Background */}
            <div className="space-y-sm">
              <label
                htmlFor="req-background"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Medical Background (Optional)
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-outline-variant">
                  clinical_notes
                </span>
                <input
                  id="req-background"
                  type="text"
                  value={medicalBackground}
                  onChange={(e) => setMedicalBackground(e.target.value)}
                  placeholder="Medical student, Doctor, etc."
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-body-md text-body-md text-on-surface dark:text-inverse-on-surface"
                />
              </div>
            </div>

            {/* Additional Details */}
            <div className="space-y-sm">
              <label
                htmlFor="req-details"
                className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant block"
              >
                Additional Details (Optional)
              </label>
              <textarea
                id="req-details"
                rows={4}
                value={additionalDetails}
                onChange={(e) => setAdditionalDetails(e.target.value)}
                placeholder="Any specific requirements or patient details..."
                className="w-full p-4 rounded-lg border border-outline-variant dark:border-outline bg-surface dark:bg-surface-dim/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-body-md text-body-md text-on-surface dark:text-inverse-on-surface resize-none"
              />
            </div>

            <div className="pt-md">
              <button
                type="submit"
                className="w-full bg-primary-container dark:bg-primary text-on-primary py-4 rounded-xl font-label-bold text-label-bold uppercase tracking-wider flex items-center justify-center gap-sm hover:bg-primary active:scale-95 transition-all shadow-md"
              >
                <span className="material-symbols-outlined fill">send</span>
                Submit Request
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default RequestBloodScreen;
