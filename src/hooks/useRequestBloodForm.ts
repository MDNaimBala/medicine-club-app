import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmergencyAlert } from '../types';

export const EMERGENCY_STORAGE_KEY = 'mc_emergency_alert_v1';

export interface UseRequestBloodFormReturn {
  readonly bloodGroup: string;
  readonly setBloodGroup: (val: string) => void;
  readonly location: string;
  readonly setLocation: (val: string) => void;
  readonly contactNumber: string;
  readonly setContactNumber: (val: string) => void;
  readonly caseType: string;
  readonly setCaseType: (val: string) => void;
  readonly medicalBackground: string;
  readonly setMedicalBackground: (val: string) => void;
  readonly additionalDetails: string;
  readonly setAdditionalDetails: (val: string) => void;
  readonly isSubmitted: boolean;
  readonly handleSubmit: (e: React.FormEvent) => void;
}

export const useRequestBloodForm = (): UseRequestBloodFormReturn => {
  const navigate = useNavigate();
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [caseType, setCaseType] = useState('');
  const [medicalBackground, setMedicalBackground] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!bloodGroup || !location || !contactNumber || !caseType) return;

      const newAlert: EmergencyAlert = {
        title: 'Urgent Blood Needed',
        message: `${bloodGroup} required at ${location} (${caseType}).`,
        bloodType: bloodGroup,
        hospital: location,
        contactPhone: contactNumber,
        actionLabel: 'Respond',
      };

      try {
        localStorage.setItem(EMERGENCY_STORAGE_KEY, JSON.stringify(newAlert));
      } catch {
        // Ignore storage errors
      }

      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/');
      }, 1200);
    },
    [bloodGroup, location, contactNumber, caseType, navigate]
  );

  return {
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
  };
};

export default useRequestBloodForm;
