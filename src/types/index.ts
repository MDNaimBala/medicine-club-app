export interface BloodInventoryItem {
  readonly group: string;
  readonly count: number;
  readonly isLowStock?: boolean;
}

export interface BloodDonorUnit {
  readonly id: string;
  readonly donorName: string;
  readonly entryNumber: string;
  readonly ageDays: number;
  readonly status: 'ACTIVE' | 'EXPIRED';
}

export interface BloodGroupStock {
  readonly group: string;
  readonly totalUnits: number;
  readonly lastUpdated: string;
  readonly defaultOpen?: boolean;
  readonly units: readonly BloodDonorUnit[];
}

export interface PendingBloodApproval {
  readonly id: string;
  readonly donorName: string;
  readonly entryNumber: string;
  readonly bloodGroup: string;
  readonly donationType: 'Direct Donation' | 'Replacement' | 'Card';
  readonly submittedBy: string;
}

export interface DonationTypeOption {
  readonly id: 'direct' | 'exchange' | 'card';
  readonly label: string;
  readonly icon: string;
}

export interface QuickActionItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
  readonly route: string;
}

export interface EmergencyAlert {
  readonly title: string;
  readonly message: string;
  readonly bloodType: string;
  readonly hospital: string;
  readonly contactPhone: string;
  readonly actionLabel: string;
}

export interface LegalClause {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

export interface LegalDocument {
  readonly title: string;
  readonly intro: string;
  readonly sections: readonly LegalClause[];
}

export interface NavTabItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
  readonly route: string;
}

export interface DonorProfile {
  readonly id: string;
  readonly name: string;
  readonly bloodGroup: string;
  readonly bloodLabel: string;
  readonly isAvailable: boolean;
  readonly lastDonation: string;
  readonly totalDonations: string;
  readonly phone: string;
}

export interface MemberProfile {
  readonly fullName: string;
  readonly role: string;
  readonly email: string;
  readonly phone: string;
  readonly dateOfBirth: string;
  readonly bloodGroup: string;
  readonly lastDonation: string;
  readonly eligibility: string;
  readonly pendingApprovalsCount: number;
  readonly avatarUrl: string;
}

export interface ClubMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly email: string;
  readonly password?: string;
  readonly phone?: string;
}

export type ActivityCategory = 'blood' | 'member' | 'donor' | 'request' | 'admin';

export interface ActivityLogEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly actor: string;
  readonly action: string;
  readonly details: string;
  readonly category: ActivityCategory;
}



