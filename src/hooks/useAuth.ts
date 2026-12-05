import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBloodData } from '../context/BloodDataContext';
import { MEMBER_PROFILE } from '../data/mockData';

const AUTH_DRAFT_KEY = 'mc_signin_draft_v1';
const PROFILE_STORAGE_KEY = 'mc_member_profile_v3';

interface AuthDraft {
  readonly email: string;
  readonly password: string;
  readonly agreeTerms: boolean;
  readonly agreePrivacy: boolean;
}

const loadDraft = (): AuthDraft => {
  try {
    const raw = sessionStorage.getItem(AUTH_DRAFT_KEY);
    if (!raw) {
      return { email: '', password: '', agreeTerms: false, agreePrivacy: false };
    }
    return {
      email: '',
      password: '',
      agreeTerms: false,
      agreePrivacy: false,
      ...JSON.parse(raw),
    };
  } catch {
    return { email: '', password: '', agreeTerms: false, agreePrivacy: false };
  }
};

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
  const { members } = useBloodData();
  const initial = loadDraft();

  const [email, setEmail] = useState(initial.email);
  const [password, setPassword] = useState(initial.password);
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(initial.agreeTerms);
  const [agreePrivacy, setAgreePrivacy] = useState(initial.agreePrivacy);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        AUTH_DRAFT_KEY,
        JSON.stringify({ email, password, agreeTerms, agreePrivacy })
      );
    } catch {
      // Ignore storage errors
    }
  }, [email, password, agreeTerms, agreePrivacy]);

  const toggleShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const isSubmitDisabled = !email || !password || !agreeTerms || !agreePrivacy;

  const handleSignIn = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      try {
        const matched = members.find(
          (m) =>
            m.email.toLowerCase() === email.trim().toLowerCase() &&
            (!m.password || m.password === password)
        );
        if (matched) {
          localStorage.setItem(
            PROFILE_STORAGE_KEY,
            JSON.stringify({
              ...MEMBER_PROFILE,
              fullName: matched.name,
              role: matched.role,
              email: matched.email,
              phone: matched.phone || MEMBER_PROFILE.phone,
            })
          );
        }
        sessionStorage.removeItem(AUTH_DRAFT_KEY);
      } catch {
        // Ignore
      }
      navigate('/profile');
    },
    [members, email, password, navigate]
  );

  const handleGuestSignIn = useCallback(() => {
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
