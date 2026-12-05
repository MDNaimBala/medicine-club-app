import {
  BloodInventoryItem,
  BloodGroupStock,
  PendingBloodApproval,
  DonationTypeOption,
  QuickActionItem,
  EmergencyAlert,
  LegalDocument,
  NavTabItem,
  DonorProfile,
  MemberProfile,
  BloodDonorUnit,
} from '../types';

export const BLOOD_GROUPS: readonly string[] = [
  'A+',
  'A-',
  'B+',
  'B-',
  'O+',
  'O-',
  'AB+',
  'AB-',
];

export const DONATION_TYPES: readonly DonationTypeOption[] = [
  { id: 'direct', label: 'Direct', icon: 'volunteer_activism' },
  { id: 'exchange', label: 'Exchange', icon: 'swap_horiz' },
  { id: 'card', label: 'Card', icon: 'credit_card' },
];

const createStock = (
  group: string,
  lastUpdated: string,
  units: readonly BloodDonorUnit[],
  defaultOpen = false
): BloodGroupStock => ({
  group,
  totalUnits: units.length,
  lastUpdated,
  defaultOpen,
  units,
});

export const INITIAL_BLOOD_STOCK: readonly BloodGroupStock[] = [
  createStock(
    'A+',
    '2h ago',
    [
      { id: 'u-1021', donorName: 'Nadia Rahman', entryNumber: '#1021', ageDays: 12, status: 'ACTIVE' },
      { id: 'u-1022', donorName: 'Tariq Hassan', entryNumber: '#1022', ageDays: 11, status: 'ACTIVE' },
      { id: 'u-1023', donorName: 'Tasnim Akter', entryNumber: '#1023', ageDays: 6, status: 'ACTIVE' },
      { id: 'u-1024', donorName: 'Sabbir Hossain', entryNumber: '#1024', ageDays: 4, status: 'ACTIVE' },
    ],
    true
  ),
  createStock('B+', '5h ago', [
    { id: 'u-1025', donorName: 'Mahmudul Hasan', entryNumber: '#1025', ageDays: 9, status: 'ACTIVE' },
    { id: 'u-1026', donorName: 'Sumaiya Akter', entryNumber: '#1026', ageDays: 48, status: 'EXPIRED' },
    { id: 'u-1027', donorName: 'Arif Ahmed', entryNumber: '#1027', ageDays: 3, status: 'ACTIVE' },
  ]),
  createStock('O+', '1h ago', [
    { id: 'u-1028', donorName: 'Imran Hossain', entryNumber: '#1028', ageDays: 7, status: 'ACTIVE' },
    { id: 'u-1029', donorName: 'Fariha Tabassum', entryNumber: '#1029', ageDays: 5, status: 'ACTIVE' },
    { id: 'u-1030', donorName: 'Rakibul Islam', entryNumber: '#1030', ageDays: 4, status: 'ACTIVE' },
    { id: 'u-1031', donorName: 'Jannatul Ferdous', entryNumber: '#1031', ageDays: 2, status: 'ACTIVE' },
    { id: 'u-1032', donorName: 'Omar Farooq', entryNumber: '#1032', ageDays: 1, status: 'ACTIVE' },
  ]),
  createStock('AB+', '6h ago', [
    { id: 'u-1033', donorName: 'Samira Sultana', entryNumber: '#1033', ageDays: 10, status: 'ACTIVE' },
    { id: 'u-1034', donorName: 'Ashraful Alam', entryNumber: '#1034', ageDays: 8, status: 'ACTIVE' },
    { id: 'u-1035', donorName: 'Tanjina Karim', entryNumber: '#1035', ageDays: 3, status: 'ACTIVE' },
  ]),
  createStock('A-', '1d ago', [
    { id: 'u-1036', donorName: 'Mizanur Rahman', entryNumber: '#1036', ageDays: 14, status: 'ACTIVE' },
    { id: 'u-1037', donorName: 'Sharmin Nahar', entryNumber: '#1037', ageDays: 9, status: 'ACTIVE' },
  ]),
  createStock('B-', '12h ago', [
    { id: 'u-1038', donorName: 'Rafiul Islam', entryNumber: '#1038', ageDays: 15, status: 'ACTIVE' },
    { id: 'u-1039', donorName: 'Maliha Chowdhury', entryNumber: '#1039', ageDays: 11, status: 'ACTIVE' },
    { id: 'u-1040', donorName: 'Shakib Al Mamun', entryNumber: '#1040', ageDays: 6, status: 'ACTIVE' },
  ]),
  createStock(
    'O-',
    '4h ago',
    [
      { id: 'u-1041', donorName: 'Ruhul Amin', entryNumber: '#1041', ageDays: 8, status: 'ACTIVE' },
    ],
    true
  ),
  createStock('AB-', '2d ago', [
    { id: 'u-1042', donorName: 'Zara Khan', entryNumber: '#1042', ageDays: 18, status: 'ACTIVE' },
    { id: 'u-1043', donorName: 'Hasibul Haque', entryNumber: '#1043', ageDays: 12, status: 'ACTIVE' },
    { id: 'u-1044', donorName: 'Lamia Siddiqui', entryNumber: '#1044', ageDays: 5, status: 'ACTIVE' },
  ]),
];

// Derived directly from INITIAL_BLOOD_STOCK so Home Dashboard and Blood Inventory always match
export const BLOOD_INVENTORY: readonly BloodInventoryItem[] = INITIAL_BLOOD_STOCK.map(
  (stock) => ({
    group: stock.group,
    count: stock.totalUnits,
    isLowStock: stock.totalUnits <= 2,
  })
);

export const INITIAL_PENDING_APPROVALS: readonly PendingBloodApproval[] = [
  {
    id: 'app-1045',
    donorName: 'Sadia Afrin',
    entryNumber: 'Entry #1045',
    bloodGroup: 'O+',
    donationType: 'Direct Donation',
    submittedBy: 'Naimur Rahman',
  },
  {
    id: 'app-1046',
    donorName: 'Kamrul Islam',
    entryNumber: 'Entry #1046',
    bloodGroup: 'A-',
    donationType: 'Replacement',
    submittedBy: 'Nadia Rahman',
  },
];

export const MEMBER_PROFILE: MemberProfile = {
  fullName: 'Naimur Rahman',
  role: 'President',
  email: 'naimur.rahman@gmail.com',
  phone: '+880 1711-234567',
  dateOfBirth: '12 Oct 1998',
  bloodGroup: 'A+',
  lastDonation: '15 Mar 2026',
  eligibility: 'Stable',
  pendingApprovalsCount: INITIAL_PENDING_APPROVALS.length,
  avatarUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAC6sh1VmgURav5YAH-gKsRZqZHfBznoigYh60HzueQ9DdfNtzLSnK6yulr2ER5qO6GmI6Z34proBIWojn6cXirpVXnV3XYKh_SXyFBraHHmVnPjjCBonaSTayykSOxvXzKti8dFYlrEUKMtBFh8fbcTDAr0F7cAdi-5pR8PbO5bijwg7A9TwWeFLGTYb366PHVSLB24S9A0ruDZbSeoQiAtosHFFir9w7uxqljrS4AzHv7DlD1TMPv',
};

export const APP_CONFIG = {
  appName: "Medicine Club",
  tagline: "Clinical Excellence",
  greetingPrefix: "Welcome Back",
  userDisplayName: MEMBER_PROFILE.fullName,
  logoInitials: "MC",
  lastUsedEntryNumber: "1044",
} as const;

export const QUICK_ACTIONS: readonly QuickActionItem[] = [
  { id: 'add-blood', label: 'Add Blood', icon: 'add_circle', route: '/blood/add' },
  { id: 'request', label: 'Request', icon: 'bloodtype', route: '/blood/request' },
  { id: 'find-donor', label: 'Find Donor', icon: 'person_search', route: '/donors' },
  { id: 'create-event', label: 'Create Event', icon: 'event', route: '/programs/create' },
];

export const EMERGENCY_ALERT: EmergencyAlert = {
  title: "Urgent Blood Needed",
  message: "O- Negative required at SBMC Hospital.",
  bloodType: "O-",
  hospital: "SBMC Hospital",
  contactPhone: "+880 1712-911099",
  actionLabel: "Respond",
};

export const NAV_TABS: readonly NavTabItem[] = [
  { id: 'home', label: 'Home', icon: 'home', route: '/' },
  { id: 'blood', label: 'Blood', icon: 'bloodtype', route: '/blood' },
  { id: 'donors', label: 'Donors', icon: 'group', route: '/donors' },
  { id: 'programs', label: 'Programs', icon: 'event_available', route: '/programs' },
  { id: 'profile', label: 'Profile', icon: 'person', route: '/profile' },
];

export const TERMS_DOCUMENT: LegalDocument = {
  title: "Terms & Conditions",
  intro: "Please read these terms carefully before using Medicine Club services.",
  sections: [
    {
      id: "sec-1",
      title: "1. Acceptance of Terms",
      body: "By accessing or using the Medicine Club platform, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.",
    },
    {
      id: "sec-2",
      title: "2. Use License",
      body: "Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.",
    },
    {
      id: "sec-3",
      title: "3. Medical Disclaimer",
      body: "The content is provided for informational purposes only and is not intended to be a substitute for professional medical advice.",
    },
  ],
};

export const PRIVACY_DOCUMENT: LegalDocument = {
  title: "Privacy Policy",
  intro: "Your privacy is critically important to us.",
  sections: [
    {
      id: "priv-1",
      title: "1. Information Collection",
      body: "We collect information to provide better services to all our users, including personal information and usage data.",
    },
    {
      id: "priv-2",
      title: "2. How We Use Information",
      body: "We use the information to operate, maintain, and improve our services and ensure clinical excellence.",
    },
    {
      id: "priv-3",
      title: "3. Data Security",
      body: "We implement a variety of security measures to maintain the safety of your personal information.",
    },
  ],
};

export const INITIAL_DONORS: readonly DonorProfile[] = [
  {
    id: 'donor-1',
    name: 'Tanvir Chowdhury',
    bloodGroup: 'A+',
    bloodLabel: 'A+ Positive',
    isAvailable: true,
    lastDonation: '12 Oct 2025',
    totalDonations: '08 Times',
    phone: '+880 1715-234567',
  },
  {
    id: 'donor-3',
    name: 'Mehedi Hasan',
    bloodGroup: 'B+',
    bloodLabel: 'B+ Positive',
    isAvailable: true,
    lastDonation: '05 Jan 2026',
    totalDonations: '12 Times',
    phone: '+880 1911-456789',
  },
  {
    id: 'donor-4',
    name: 'Farhana Yasmin',
    bloodGroup: 'AB+',
    bloodLabel: 'AB+ Positive',
    isAvailable: true,
    lastDonation: '14 Feb 2026',
    totalDonations: '05 Times',
    phone: '+880 1612-567890',
  },
  {
    id: 'donor-5',
    name: 'Ruhul Amin',
    bloodGroup: 'O-',
    bloodLabel: 'O- Negative',
    isAvailable: true,
    lastDonation: '10 Nov 2025',
    totalDonations: '06 Times',
    phone: '+880 1819-345678',
  },
];
