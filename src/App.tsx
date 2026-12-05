import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { SignInScreen } from './pages/SignInScreen';
import { TermsScreen } from './pages/TermsScreen';
import { HomeScreen } from './pages/HomeScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { BloodInventoryScreen } from './pages/BloodInventoryScreen';
import { AddBloodScreen } from './pages/AddBloodScreen';
import { RequestBloodScreen } from './pages/RequestBloodScreen';
import { BloodApprovalsScreen } from './pages/BloodApprovalsScreen';
import { DonorListScreen } from './pages/DonorListScreen';
import { BottomNavBar } from './components/BottomNavBar';

export interface AppProps {
  readonly className?: string;
}

interface PlaceholderPageProps {
  readonly title: string;
  readonly message?: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  message = "This section will be populated in subsequent flow steps.",
}) => (
  <div className="min-h-screen bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface flex flex-col font-sans pb-24">
    <div className="max-w-[430px] w-full mx-auto px-container-margin pt-lg flex items-center gap-3">
      <button
        type="button"
        onClick={() => window.history.back()}
        aria-label="Go back"
        className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
      >
        <span className="material-symbols-outlined text-2xl">arrow_back</span>
      </button>
      <h1 className="font-headline-md text-headline-md font-bold truncate">{title}</h1>
    </div>
    <main className="flex-1 max-w-[430px] mx-auto p-container-margin flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-surface-container dark:bg-surface-dim flex items-center justify-center text-primary dark:text-primary-fixed-dim mb-4">
        <span className="material-symbols-outlined text-3xl">construction</span>
      </div>
      <h2 className="text-headline-md font-bold mb-2">{title}</h2>
      <p className="text-body-md text-on-surface-variant dark:text-outline-variant mb-6">{message}</p>
      <Link
        to="/"
        className="px-lg py-sm bg-primary-container text-on-primary font-label-bold rounded-lg hover:brightness-110 active:scale-95 transition-all"
      >
        Return to Home
      </Link>
    </main>
    <BottomNavBar />
  </div>
);

export const App: React.FC<AppProps> = ({ className = '' }) => {
  return (
    <div className={`min-h-screen w-full bg-surface dark:bg-inverse-surface ${className}`}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/login" element={<SignInScreen />} />
          <Route path="/terms" element={<TermsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />

          {/* Blood Management Flow */}
          <Route path="/blood" element={<BloodInventoryScreen />} />
          <Route
            path="/blood/restricted"
            element={<BloodInventoryScreen defaultRestricted={true} />}
          />
          <Route path="/blood/add" element={<AddBloodScreen />} />
          <Route path="/blood/request" element={<RequestBloodScreen />} />
          <Route path="/blood/approvals" element={<BloodApprovalsScreen />} />

          {/* Purged splash redirects straight to home */}
          <Route path="/splash" element={<Navigate to="/" replace />} />

          {/* Donor Directory */}
          <Route path="/donors" element={<DonorListScreen />} />
          <Route path="/donors/add" element={<PlaceholderPage title="Add New Donor" />} />

          {/* Placeholders for upcoming screens */}
          <Route path="/programs" element={<PlaceholderPage title="Programs & Events" />} />
          <Route path="/programs/create" element={<PlaceholderPage title="Create Event" />} />
          <Route path="/admin" element={<PlaceholderPage title="Admin Panel" />} />

          {/* 404 Fallback Catch-all Route */}
          <Route
            path="*"
            element={
              <PlaceholderPage
                title="Page Not Found"
                message="The requested screen or flow does not exist."
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
