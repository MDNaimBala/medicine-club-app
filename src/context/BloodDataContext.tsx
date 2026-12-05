import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  INITIAL_BLOOD_STOCK,
  INITIAL_PENDING_APPROVALS,
  INITIAL_DONORS,
  EMERGENCY_ALERT,
  MEMBER_PROFILE,
} from '../data/mockData';
import {
  BloodGroupStock,
  BloodInventoryItem,
  PendingBloodApproval,
  EmergencyAlert,
  BloodDonorUnit,
  DonorProfile,
  ClubMember,
  ActivityLogEntry,
  ActivityCategory,
} from '../types';

const STORAGE_KEY = 'mc_blood_state_v4';
const LEGACY_BLOOD_KEYS = ['mc_blood_state_v1', 'mc_blood_state_v2', 'mc_blood_state_v3'];
const ADMIN_AUTH_KEY = 'mc_admin_auth_v1';
const PROFILE_STORAGE_KEY = 'mc_member_profile_v3';
export const ADMIN_SECRET_CODE = 'MC2026';

interface StoredBloodState {
  readonly stocks: readonly BloodGroupStock[];
  readonly approvals: readonly PendingBloodApproval[];
  readonly donors: readonly DonorProfile[];
  readonly members: readonly ClubMember[];
  readonly logs: readonly ActivityLogEntry[];
  readonly emergencyAlert: EmergencyAlert;
}

export interface AddBloodEntryInput {
  readonly donorName: string;
  readonly bloodGroup: string;
  readonly entryNumber: string;
  readonly donationType: 'direct' | 'exchange' | 'card';
  readonly submittedBy: string;
}

export interface AddMemberInput {
  readonly name: string;
  readonly role: string;
  readonly phone?: string;
  readonly email: string;
  readonly password: string;
}

export interface AddDonorInput {
  readonly name: string;
  readonly phone: string;
  readonly bloodGroup: string;
}

export interface BloodDataContextValue {
  readonly stocks: readonly BloodGroupStock[];
  readonly inventorySummary: readonly BloodInventoryItem[];
  readonly approvals: readonly PendingBloodApproval[];
  readonly donors: readonly DonorProfile[];
  readonly members: readonly ClubMember[];
  readonly logs: readonly ActivityLogEntry[];
  readonly emergencyAlert: EmergencyAlert;
  readonly lastUsedEntryNumber: string;
  readonly isAdminAuthenticated: boolean;
  readonly loginAdmin: (code: string) => boolean;
  readonly logoutAdmin: () => void;
  readonly addMember: (input: AddMemberInput) => void;
  readonly addDonor: (input: AddDonorInput) => void;
  readonly addPendingBloodEntry: (input: AddBloodEntryInput) => void;
  readonly approveEntry: (id: string) => PendingBloodApproval | undefined;
  readonly rejectEntry: (id: string) => PendingBloodApproval | undefined;
  readonly deleteBloodUnit: (group: string, unitId: string) => void;
  readonly updateEmergencyAlert: (alert: EmergencyAlert) => void;
}

const BloodDataContext = createContext<BloodDataContextValue | null>(null);

const INITIAL_MEMBERS: readonly ClubMember[] = [
  {
    id: 'mem-1',
    name: MEMBER_PROFILE.fullName,
    role: MEMBER_PROFILE.role,
    email: MEMBER_PROFILE.email,
    phone: MEMBER_PROFILE.phone,
  },
];

const getCurrentActorName = (): string => {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return MEMBER_PROFILE.fullName;
    const parsed = JSON.parse(raw) as { fullName?: string; role?: string };
    if (parsed.fullName) {
      return parsed.role ? `${parsed.fullName} (${parsed.role})` : parsed.fullName;
    }
    return MEMBER_PROFILE.fullName;
  } catch {
    return MEMBER_PROFILE.fullName;
  }
};

const createLog = (
  category: ActivityCategory,
  action: string,
  details: string,
  actorOverride?: string
): ActivityLogEntry => ({
  id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  timestamp: new Date().toISOString(),
  actor: actorOverride || getCurrentActorName(),
  action,
  details,
  category,
});

// Placeholder logs for frontend preview (remove once backend audit_logs table is connected)
const INITIAL_LOGS: readonly ActivityLogEntry[] = [
  {
    id: 'log-placeholder-1',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    actor: `${MEMBER_PROFILE.fullName} (${MEMBER_PROFILE.role})`,
    action: 'Approved Blood Entry',
    details: 'Entry #1041 • O- (Ruhul Amin)',
    category: 'blood',
  },
  {
    id: 'log-placeholder-2',
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    actor: 'Nadia Rahman (General Secretary)',
    action: 'Submitted Blood Entry',
    details: 'Entry #1045 • O+ (Sadia Afrin)',
    category: 'blood',
  },
  {
    id: 'log-placeholder-3',
    timestamp: new Date(Date.now() - 1000 * 60 * 75).toISOString(),
    actor: `${MEMBER_PROFILE.fullName} (${MEMBER_PROFILE.role})`,
    action: 'Added Donor',
    details: 'Tanvir Chowdhury (A+) • +880 1715-234567',
    category: 'donor',
  },
  {
    id: 'log-placeholder-4',
    timestamp: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
    actor: `${MEMBER_PROFILE.fullName} (${MEMBER_PROFILE.role})`,
    action: 'Added Club Member',
    details: 'Nadia Rahman (General Secretary) • nadia.rahman@gmail.com',
    category: 'member',
  },
  {
    id: 'log-placeholder-5',
    timestamp: new Date(Date.now() - 1000 * 60 * 210).toISOString(),
    actor: 'Sadia Afrin (Member)',
    action: 'Submitted Blood Request',
    details: 'O- at SBMC Hospital (+880 1712-911099)',
    category: 'request',
  },
];

const getDefaultState = (): StoredBloodState => ({
  stocks: INITIAL_BLOOD_STOCK,
  approvals: INITIAL_PENDING_APPROVALS,
  donors: INITIAL_DONORS,
  members: INITIAL_MEMBERS,
  logs: INITIAL_LOGS,
  emergencyAlert: EMERGENCY_ALERT,
});

const loadInitialState = (): StoredBloodState => {
  try {
    LEGACY_BLOOD_KEYS.forEach((k) => localStorage.removeItem(k));
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<StoredBloodState>;
    return {
      stocks: Array.isArray(parsed.stocks) ? parsed.stocks : INITIAL_BLOOD_STOCK,
      approvals: Array.isArray(parsed.approvals)
        ? parsed.approvals
        : INITIAL_PENDING_APPROVALS,
      donors: Array.isArray(parsed.donors) ? parsed.donors : INITIAL_DONORS,
      members: Array.isArray(parsed.members) ? parsed.members : INITIAL_MEMBERS,
      logs: Array.isArray(parsed.logs) ? parsed.logs : INITIAL_LOGS,
      emergencyAlert: parsed.emergencyAlert?.contactPhone
        ? parsed.emergencyAlert
        : EMERGENCY_ALERT,
    };
  } catch {
    return getDefaultState();
  }
};

const loadAdminAuth = (): boolean => {
  try {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
};

const formatBloodLabel = (group: string): string => {
  if (group.endsWith('+')) return `${group} Positive`;
  if (group.endsWith('-')) return `${group} Negative`;
  return group;
};

const mapDonationTypeLabel = (
  type: 'direct' | 'exchange' | 'card'
): PendingBloodApproval['donationType'] => {
  if (type === 'exchange') return 'Replacement';
  if (type === 'card') return 'Card';
  return 'Direct Donation';
};

export interface BloodDataProviderProps {
  readonly children: React.ReactNode;
}

export const BloodDataProvider: React.FC<BloodDataProviderProps> = ({
  children,
}) => {
  const [state, setState] = useState<StoredBloodState>(loadInitialState);
  const [isAdminAuthenticated, setIsAdminAuthenticated] =
    useState<boolean>(loadAdminAuth);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const loginAdmin = useCallback((code: string): boolean => {
    const trimmed = code.trim();
    if (trimmed !== ADMIN_SECRET_CODE) {
      return false;
    }
    try {
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    } catch {
      // Ignore
    }
    setIsAdminAuthenticated(true);
    setState((prev) => ({
      ...prev,
      logs: [
        createLog('admin', 'Admin Unlocked', 'Admin panel unlocked via secret code.'),
        ...prev.logs,
      ],
    }));
    return true;
  }, []);

  const logoutAdmin = useCallback(() => {
    try {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Ignore
    }
    setIsAdminAuthenticated(false);
    setState((prev) => ({
      ...prev,
      logs: [
        createLog('admin', 'Admin Locked', 'Admin session locked.'),
        ...prev.logs,
      ],
    }));
  }, []);

  const addMember = useCallback((input: AddMemberInput) => {
    const newMember: ClubMember = {
      id: `mem-${Date.now()}`,
      name: input.name.trim(),
      role: input.role,
      email: input.email.trim().toLowerCase(),
      password: input.password,
      phone: input.phone?.trim() || undefined,
    };
    const logEntry = createLog(
      'member',
      'Added Club Member',
      `${newMember.name} (${newMember.role}) • ${newMember.email}`
    );
    setState((prev) => ({
      ...prev,
      members: [newMember, ...prev.members],
      logs: [logEntry, ...prev.logs],
    }));
  }, []);

  const addDonor = useCallback((input: AddDonorInput) => {
    const newDonor: DonorProfile = {
      id: `donor-${Date.now()}`,
      name: input.name.trim(),
      phone: input.phone.trim(),
      bloodGroup: input.bloodGroup,
      bloodLabel: formatBloodLabel(input.bloodGroup),
      isAvailable: true,
      lastDonation: 'New Donor',
      totalDonations: '01 Time',
    };
    const logEntry = createLog(
      'donor',
      'Added Donor',
      `${newDonor.name} (${newDonor.bloodGroup}) • ${newDonor.phone}`
    );
    setState((prev) => ({
      ...prev,
      donors: [newDonor, ...prev.donors],
      logs: [logEntry, ...prev.logs],
    }));
  }, []);

  const inventorySummary = useMemo<readonly BloodInventoryItem[]>(
    () =>
      state.stocks.map((stock) => ({
        group: stock.group,
        count: stock.units.length,
        isLowStock: stock.units.length <= 2,
      })),
    [state.stocks]
  );

  const lastUsedEntryNumber = useMemo(() => {
    const allNumbers = [
      ...state.stocks.flatMap((s) =>
        s.units.map((u) => parseInt(u.entryNumber.replace(/\D/g, ''), 10))
      ),
      ...state.approvals.map((a) =>
        parseInt(a.entryNumber.replace(/\D/g, ''), 10)
      ),
    ].filter((n) => !Number.isNaN(n));

    return allNumbers.length > 0 ? String(Math.max(...allNumbers)) : '1044';
  }, [state.stocks, state.approvals]);

  const addPendingBloodEntry = useCallback((input: AddBloodEntryInput) => {
    const cleanNum = input.entryNumber.replace(/^#/, '').trim();
    const submittedByClean = input.submittedBy.trim() || getCurrentActorName();
    const newApproval: PendingBloodApproval = {
      id: `app-${Date.now()}`,
      donorName: input.donorName.trim(),
      entryNumber: `Entry #${cleanNum}`,
      bloodGroup: input.bloodGroup,
      donationType: mapDonationTypeLabel(input.donationType),
      submittedBy: submittedByClean,
    };

    const logEntry = createLog(
      'blood',
      'Submitted Blood Entry',
      `${newApproval.entryNumber} • ${newApproval.bloodGroup} (${newApproval.donorName})`,
      submittedByClean
    );

    setState((prev) => ({
      ...prev,
      approvals: [newApproval, ...prev.approvals],
      logs: [logEntry, ...prev.logs],
    }));
  }, []);

  const approveEntry = useCallback((id: string) => {
    let target: PendingBloodApproval | undefined;
    setState((prev) => {
      target = prev.approvals.find((item) => item.id === id);
      if (!target) return prev;

      const cleanEntry = target.entryNumber.replace(/^Entry\s*/i, '');
      const newUnit: BloodDonorUnit = {
        id: `u-${Date.now()}`,
        donorName: target.donorName,
        entryNumber: cleanEntry.startsWith('#') ? cleanEntry : `#${cleanEntry}`,
        ageDays: 0,
        status: 'ACTIVE',
      };

      const updatedStocks = prev.stocks.map((stock) => {
        if (stock.group !== target!.bloodGroup) return stock;
        const units = [newUnit, ...stock.units];
        return {
          ...stock,
          totalUnits: units.length,
          lastUpdated: 'Just now',
          units,
        };
      });

      const logEntry = createLog(
        'blood',
        'Approved Blood Entry',
        `${target.entryNumber} • ${target.bloodGroup} (${target.donorName})`
      );

      return {
        ...prev,
        stocks: updatedStocks,
        approvals: prev.approvals.filter((item) => item.id !== id),
        logs: [logEntry, ...prev.logs],
      };
    });
    return target;
  }, []);

  const rejectEntry = useCallback((id: string) => {
    let target: PendingBloodApproval | undefined;
    setState((prev) => {
      target = prev.approvals.find((item) => item.id === id);
      if (!target) return prev;
      const logEntry = createLog(
        'blood',
        'Rejected Blood Entry',
        `${target.entryNumber} • ${target.bloodGroup} (${target.donorName})`
      );
      return {
        ...prev,
        approvals: prev.approvals.filter((item) => item.id !== id),
        logs: [logEntry, ...prev.logs],
      };
    });
    return target;
  }, []);

  const deleteBloodUnit = useCallback((group: string, unitId: string) => {
    setState((prev) => {
      let removedUnit: BloodDonorUnit | undefined;
      const stocks = prev.stocks.map((stock) => {
        if (stock.group !== group) return stock;
        removedUnit = stock.units.find((u) => u.id === unitId);
        const units = stock.units.filter((u) => u.id !== unitId);
        return {
          ...stock,
          totalUnits: units.length,
          lastUpdated: 'Just now',
          units,
        };
      });

      const logEntry = createLog(
        'blood',
        'Deleted Blood Unit',
        removedUnit
          ? `${removedUnit.entryNumber} • ${group} (${removedUnit.donorName})`
          : `Unit ${unitId} from ${group}`
      );

      return {
        ...prev,
        stocks,
        logs: [logEntry, ...prev.logs],
      };
    });
  }, []);

  const updateEmergencyAlert = useCallback((alert: EmergencyAlert) => {
    const logEntry = createLog(
      'request',
      'Submitted Blood Request',
      `${alert.bloodType} at ${alert.hospital} (${alert.contactPhone})`
    );
    setState((prev) => ({
      ...prev,
      emergencyAlert: alert,
      logs: [logEntry, ...prev.logs],
    }));
  }, []);

  const value = useMemo<BloodDataContextValue>(
    () => ({
      stocks: state.stocks,
      inventorySummary,
      approvals: state.approvals,
      donors: state.donors,
      members: state.members,
      logs: state.logs,
      emergencyAlert: state.emergencyAlert,
      lastUsedEntryNumber,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
      addMember,
      addDonor,
      addPendingBloodEntry,
      approveEntry,
      rejectEntry,
      deleteBloodUnit,
      updateEmergencyAlert,
    }),
    [
      state.stocks,
      inventorySummary,
      state.approvals,
      state.donors,
      state.members,
      state.logs,
      state.emergencyAlert,
      lastUsedEntryNumber,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
      addMember,
      addDonor,
      addPendingBloodEntry,
      approveEntry,
      rejectEntry,
      deleteBloodUnit,
      updateEmergencyAlert,
    ]
  );

  return (
    <BloodDataContext.Provider value={value}>
      {children}
    </BloodDataContext.Provider>
  );
};

export const useBloodData = (): BloodDataContextValue => {
  const ctx = useContext(BloodDataContext);
  if (!ctx) {
    throw new Error('useBloodData must be used within a BloodDataProvider');
  }
  return ctx;
};
