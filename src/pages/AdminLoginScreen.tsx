import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBloodData, ADMIN_SECRET_CODE } from '../context/BloodDataContext';

export interface AdminLoginScreenProps {
  readonly className?: string;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const { loginAdmin } = useBloodData();
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(code);
    if (!ok) {
      setError('Invalid admin secret code. Please try again.');
      return;
    }
    setError(null);
  };

  return (
    <div
      className={`bg-surface dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen font-sans antialiased flex flex-col ${className}`}
    >
      <main className="w-full max-w-[430px] mx-auto px-container-margin py-lg flex-1 flex flex-col">
        {/* Inline Back Header */}
        <div className="flex items-center gap-3 mb-xl">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md font-bold">
            Admin Access
          </h1>
        </div>

        <div className="flex-1 flex flex-col justify-center pb-16">
          <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-2xl p-lg shadow-sm space-y-lg">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-primary-container dark:bg-primary text-on-primary flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-3xl fill">
                  admin_panel_settings
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface dark:text-inverse-on-surface">
                Enter Admin Code
              </h2>
              
            </div>

            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="space-y-xs">
                <label
                  htmlFor="admin-secret-code"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Secret Code
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    key
                  </span>
                  <input
                    id="admin-secret-code"
                    type={showCode ? 'text' : 'password'}
                    required
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter secret code"
                    className="w-full pl-11 pr-11 py-3.5 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md text-on-surface dark:text-inverse-on-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode((prev) => !prev)}
                    aria-label="Toggle secret code visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined">
                      {showCode ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-label-sm text-error dark:text-primary-fixed-dim font-medium px-1">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-13 py-3.5 bg-primary-container dark:bg-primary text-on-primary font-headline-md rounded-xl shadow-md hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 font-bold"
              >
                <span className="material-symbols-outlined">lock_open</span>
                Unlock Admin Panel
              </button>
            </form>

            <p className="text-center text-label-sm text-outline dark:text-outline-variant">
              Demo secret code: <span className="font-bold text-primary dark:text-primary-fixed-dim">{ADMIN_SECRET_CODE}</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLoginScreen;
