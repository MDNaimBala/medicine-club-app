import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { APP_CONFIG } from '../data/mockData';

export interface SignInScreenProps {
  readonly className?: string;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({ className = '' }) => {
  const [searchParams] = useSearchParams();
  const isAdminLogin = searchParams.get('admin') === 'true';
  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    toggleShowPassword,
    agreeTerms,
    setAgreeTerms,
    agreePrivacy,
    setAgreePrivacy,
    handleSignIn,
    handleGuestSignIn,
    isSubmitDisabled,
  } = useAuth();

  // If redirected back from Terms screen with ?agreed=true, auto-check checkboxes
  useEffect(() => {
    if (searchParams.get('agreed') === 'true') {
      setAgreeTerms(true);
      setAgreePrivacy(true);
    }
  }, [searchParams, setAgreeTerms, setAgreePrivacy]);

  return (
    <div
      className={`bg-surface-container-lowest dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface font-sans min-h-screen flex flex-col items-center justify-center px-container-margin py-xl relative ${className}`}
    >
      <main className="w-full max-w-[400px] flex flex-col items-center">
        {/* Brand Icon Header */}
        <div className="mb-xl flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-primary-container dark:bg-primary rounded-xl flex items-center justify-center mb-md shadow-md">
            <span className="material-symbols-outlined text-on-primary text-4xl fill">
              medical_services
            </span>
          </div>
          <h1 className="text-primary dark:text-primary-fixed-dim font-headline-lg font-bold tracking-tight">
            {APP_CONFIG.appName}
          </h1>
          {isAdminLogin && (
            <span className="mt-2 px-3 py-1 rounded-full bg-primary-fixed dark:bg-primary-container/40 text-primary dark:text-primary-fixed-dim font-label-bold text-label-bold uppercase tracking-wider">
              Admin Login
            </span>
          )}
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSignIn} className="w-full space-y-lg">
          {/* Email Address */}
          <div className="space-y-sm">
            <label
              htmlFor="email"
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant ml-1"
            >
              Email Address
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                mail
              </span>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                required
                className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest dark:bg-surface-dim/40 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md placeholder:text-outline/50 text-on-surface dark:text-inverse-on-surface"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-sm">
            <label
              htmlFor="password"
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant ml-1"
            >
              Password
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                lock
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full h-14 pl-12 pr-12 bg-surface-container-lowest dark:bg-surface-dim/40 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md placeholder:text-outline/50 text-on-surface dark:text-inverse-on-surface"
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                aria-label="Toggle password visibility"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant hover:text-on-surface dark:hover:text-inverse-on-surface transition-colors"
              >
                <span className="material-symbols-outlined">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Checkbox Consent */}
          <div className="space-y-sm mt-md">
            <div className="flex items-center gap-2 px-1">
              <input
                id="terms"
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer accent-primary"
              />
              <label
                htmlFor="terms"
                className="text-label-sm font-label-sm text-on-surface-variant dark:text-outline-variant cursor-pointer"
              >
                I agree to the{' '}
                <Link
                  to="/terms?tab=terms"
                  className="text-primary dark:text-primary-fixed-dim hover:underline font-medium"
                >
                  Terms &amp; Conditions
                </Link>
              </label>
            </div>

            <div className="flex items-center gap-2 px-1">
              <input
                id="privacy"
                type="checkbox"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer accent-primary"
              />
              <label
                htmlFor="privacy"
                className="text-label-sm font-label-sm text-on-surface-variant dark:text-outline-variant cursor-pointer"
              >
                I agree to the{' '}
                <Link
                  to="/terms?tab=privacy"
                  className="text-primary dark:text-primary-fixed-dim hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>
          </div>

          {/* Sign In CTA */}
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={`w-full h-14 font-headline-md rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-md ${
              isSubmitDisabled
                ? 'bg-surface-variant dark:bg-surface-dim text-on-surface-variant dark:text-outline opacity-60 cursor-not-allowed'
                : 'bg-primary-container dark:bg-primary text-on-primary hover:brightness-110 active:scale-[0.98] cursor-pointer'
            }`}
          >
            <span className="material-symbols-outlined text-2xl">login</span>
            Sign In
          </button>
        </form>

        {/* Guest & Profile Navigation */}
        <div className="mt-xl text-center space-y-2">
          <p className="font-body-md text-on-surface-variant dark:text-outline-variant">
            <button
              type="button"
              onClick={handleGuestSignIn}
              className="text-primary dark:text-primary-fixed-dim font-bold hover:underline transition-colors"
            >
              Continue as guest
            </button>
          </p>
          <p className="text-label-sm text-on-surface-variant dark:text-outline-variant">
            <Link
              to="/profile"
              className="hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
            >
              Already logged in? Go to Profile →
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default SignInScreen;
