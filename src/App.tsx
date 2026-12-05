import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { BloodDataProvider } from './context/BloodDataContext';
import { SignInScreen } from './pages/SignInScreen';
import { TermsScreen } from './pages/TermsScreen';
import { HomeScreen } from './pages/HomeScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { BloodInventoryScreen } from './pages/BloodInventoryScreen';
import { AddBloodScreen } from './pages/AddBloodScreen';
import { RequestBloodScreen } from './pages/RequestBloodScreen';
import { BloodApprovalsScreen } from './pages/BloodApprovalsScreen';
import { DonorListScreen } from './pages/DonorListScreen';
import { AdminPanelScreen } from './pages/AdminPanelScreen';
import { BottomNavBar } from './components/BottomNavBar';

export interface AppProps {
  readonly className?: string;
}

interface NotFoundPageProps {
  readonly className?: string;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ className = '' }) => (
  <div
    className={`min-h-screen bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface flex flex-col font-sans pb-24 ${className}`}
  >
    <main className="flex-1 max-w-[430px] mx-auto p-container-margin flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-surface-container dark:bg-surface-dim flex items-center justify-center text-primary dark:text-primary-fixed-dim mb-4">
        <span className="material-symbols-outlined text-3xl">explore_off</span>
      </div>
      <h1 className="text-headline-md font-bold mb-2">Page Not Found</h1>
      <p className="text-body-md text-on-surface-variant dark:text-outline-variant mb-6">
        The requested screen does not exist.
      </p>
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

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { readonly children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { readonly children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface flex items-center justify-center p-container-margin font-sans">
          <div className="max-w-[430px] w-full bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant rounded-2xl p-lg text-center space-y-4 shadow-sm">
            <span className="material-symbols-outlined text-4xl text-primary">refresh</span>
            <h1 className="font-headline-md font-bold">Something went wrong</h1>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-lg py-sm bg-primary-container text-on-primary font-label-bold rounded-xl"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC<AppProps> = ({ className = '' }) => {
  return (
    <div className={`min-h-screen w-full bg-surface dark:bg-inverse-surface ${className}`}>
      <AppErrorBoundary>
        <BloodDataProvider>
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

            {/* Donor Directory */}
            <Route path="/donors" element={<DonorListScreen />} />

            {/* Admin Panel (protected by persistent secret code login) */}
            <Route path="/admin" element={<AdminPanelScreen />} />

            {/* Legacy /splash redirect */}
            <Route path="/splash" element={<Navigate to="/" replace />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
        </BloodDataProvider>
      </AppErrorBoundary>
    </div>
  );
};

export default App;
