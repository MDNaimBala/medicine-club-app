import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export interface UseAuthReturn {
  readonly email: string;
  readonly setEmail: (val: string) => void;
  readonly password: string;
  readonly setPassword: (val: string) => void;
  readonly showPassword: boolean;
  readonly toggleShowPassword: () => void;
  readonly agreeTerms: boolean;
  readonly setAgreeTerms: (val: boolean) => void;
  readonly agreePrivacy: boolean;
  readonly setAgreePrivacy: (val: boolean) => void;
  readonly handleSignIn: (e?: React.FormEvent) => void;
  readonly handleGuestSignIn: () => void;
  readonly isSubmitDisabled: boolean;
}

export const useAuth = (): UseAuthReturn => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);

  const toggleShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const isSubmitDisabled = !email || !password || !agreeTerms || !agreePrivacy;

  const handleSignIn = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      // Navigates directly to member profile upon signing in
      navigate('/profile');
    },
    [navigate]
  );

  const handleGuestSignIn = useCallback(() => {
    // Guest bypass to Home Dashboard
    navigate('/');
  }, [navigate]);

  return {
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
  };
};

export default useAuth;
