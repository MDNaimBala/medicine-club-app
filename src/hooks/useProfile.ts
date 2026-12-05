import { useState, useCallback, useEffect } from 'react';
import { MEMBER_PROFILE } from '../data/mockData';
import { MemberProfile } from '../types';

const STORAGE_KEY = 'mc_member_profile_v1';

export const ELIGIBILITY_OPTIONS: readonly string[] = [
  'Stable',
  'Eligible',
  'Recovering',
  'Deferred',
];

export interface UseProfileReturn {
  readonly profile: MemberProfile;
  readonly editingPersonal: boolean;
  readonly editingMedical: boolean;
  readonly savedMessage: string | null;
  readonly toggleEditPersonal: () => void;
  readonly toggleEditMedical: () => void;
  readonly updateField: <K extends keyof MemberProfile>(
    field: K,
    value: MemberProfile[K]
  ) => void;
}

const loadStoredProfile = (): MemberProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return MEMBER_PROFILE;
    return {
      ...MEMBER_PROFILE,
      ...JSON.parse(raw),
      pendingApprovalsCount: MEMBER_PROFILE.pendingApprovalsCount,
    };
  } catch {
    return MEMBER_PROFILE;
  }
};

export const useProfile = (): UseProfileReturn => {
  const [profile, setProfile] = useState<MemberProfile>(loadStoredProfile);
  const [editingPersonal, setEditingPersonal] = useState(false);
  const [editingMedical, setEditingMedical] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const showSavedFeedback = useCallback((section: string) => {
    setSavedMessage(`${section} updated`);
    setTimeout(() => setSavedMessage(null), 2000);
  }, []);

  const toggleEditPersonal = useCallback(() => {
    setEditingPersonal((prev) => {
      if (prev) showSavedFeedback('Personal information');
      return !prev;
    });
  }, [showSavedFeedback]);

  const toggleEditMedical = useCallback(() => {
    setEditingMedical((prev) => {
      if (prev) showSavedFeedback('Medical details');
      return !prev;
    });
  }, [showSavedFeedback]);

  const updateField = useCallback(
    <K extends keyof MemberProfile>(field: K, value: MemberProfile[K]) => {
      setProfile((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  return {
    profile,
    editingPersonal,
    editingMedical,
    savedMessage,
    toggleEditPersonal,
    toggleEditMedical,
    updateField,
  };
};

export default useProfile;
