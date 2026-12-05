import { useState, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export type LegalTab = 'terms' | 'privacy';

export interface UseLegalAgreementReturn {
  readonly activeTab: LegalTab;
  readonly setActiveTab: (tab: LegalTab) => void;
  readonly termsAccepted: boolean;
  readonly toggleTermsAccepted: () => void;
  readonly privacyAccepted: boolean;
  readonly togglePrivacyAccepted: () => void;
  readonly isAcceptEnabled: boolean;
  readonly handleAcceptAndContinue: () => void;
  readonly handleBack: () => void;
}

export const useLegalAgreement = (): UseLegalAgreementReturn => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'privacy' ? 'privacy' : 'terms';

  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const toggleTermsAccepted = useCallback(() => {
    setTermsAccepted((prev) => !prev);
  }, []);

  const togglePrivacyAccepted = useCallback(() => {
    setPrivacyAccepted((prev) => !prev);
  }, []);

  const isAcceptEnabled = useMemo(
    () => termsAccepted && privacyAccepted,
    [termsAccepted, privacyAccepted]
  );

  const handleAcceptAndContinue = useCallback(() => {
    if (!termsAccepted || !privacyAccepted) return;
    // Accepted: Return to Sign In or proceed to Home
    navigate('/login?agreed=true');
  }, [termsAccepted, privacyAccepted, navigate]);

  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return {
    activeTab,
    setActiveTab,
    termsAccepted,
    toggleTermsAccepted,
    privacyAccepted,
    togglePrivacyAccepted,
    isAcceptEnabled,
    handleAcceptAndContinue,
    handleBack,
  };
};

export default useLegalAgreement;

