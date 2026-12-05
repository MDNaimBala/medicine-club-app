// @refresh reset
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BottomNavBar } from '../components/BottomNavBar';
import { AdminLoginScreen } from './AdminLoginScreen';
import { useBloodData } from '../context/BloodDataContext';
import { CLUB_ROLES } from '../hooks/useProfile';
import { BLOOD_GROUPS } from '../data/mockData';

export interface AdminPanelScreenProps {
  readonly className?: string;
}

type AdminSection = 'member' | 'donor' | 'logs';

const ADMIN_SECTIONS: readonly {
  readonly id: AdminSection;
  readonly label: string;
  readonly icon: string;
}[] = [
  { id: 'member', label: 'Add Member', icon: 'person_add' },
  { id: 'donor', label: 'Add Donor', icon: 'volunteer_activism' },
  { id: 'logs', label: 'Activity Log', icon: 'history' },
];

const generateEightCharPassword = (): string => {
  const charset = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const values = new Uint32Array(8);
  crypto.getRandomValues(values);
  return Array.from(values, (v) => charset[v % charset.length]).join('');
};

const formatLogTime = (iso: string): string => {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

export const AdminPanelScreen: React.FC<AdminPanelScreenProps> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    isAdminAuthenticated,
    logoutAdmin,
    members,
    logs,
    addMember,
    addDonor,
  } = useBloodData();

  const [activeSection, setActiveSection] = useState<AdminSection>('member');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [lastCreatedCredentials, setLastCreatedCredentials] = useState<{
    readonly name: string;
    readonly email: string;
    readonly password: string;
  } | null>(null);

  // Add Member state
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('Member');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberPassword, setMemberPassword] = useState('');

  // Add Donor state
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorBloodGroup, setDonorBloodGroup] = useState('');

  if (!isAdminAuthenticated) {
    return <AdminLoginScreen />;
  }

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2500);
  };

  const handleGeneratePassword = () => {
    setMemberPassword(generateEightCharPassword());
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast('Copy failed — please select and copy manually');
    }
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !memberName.trim() ||
      !memberRole ||
      !memberEmail.trim() ||
      !memberPassword.trim()
    ) {
      return;
    }

    const emailClean = memberEmail.trim().toLowerCase();
    const passwordClean = memberPassword.trim();

    addMember({
      name: memberName,
      role: memberRole,
      phone: memberPhone,
      email: emailClean,
      password: passwordClean,
    });

    setLastCreatedCredentials({
      name: memberName.trim(),
      email: emailClean,
      password: passwordClean,
    });
    showToast(`Added ${memberName.trim()} (${memberRole})`);
    setMemberName('');
    setMemberRole('Member');
    setMemberPhone('');
    setMemberEmail('');
    setMemberPassword('');
  };

  const handleAddDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorPhone.trim() || !donorBloodGroup) return;
    addDonor({
      name: donorName,
      phone: donorPhone,
      bloodGroup: donorBloodGroup,
    });
    showToast(`Added donor ${donorName.trim()} (${donorBloodGroup})`);
    setDonorName('');
    setDonorPhone('');
    setDonorBloodGroup('');
  };

  const inputClass =
    'w-full pl-11 pr-4 py-3 bg-surface-container-lowest dark:bg-surface-dim/20 border border-outline-variant dark:border-outline rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md text-on-surface dark:text-inverse-on-surface';

  return (
    <div
      className={`bg-background dark:bg-inverse-surface text-on-background dark:text-inverse-on-surface min-h-screen pb-28 font-sans antialiased ${className}`}
    >
      <main className="max-w-[430px] mx-auto px-container-margin py-lg space-y-lg">
        {/* Inline Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="p-2 -ml-2 rounded-full text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-outline/20 transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </button>
            <h1 className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed-dim font-bold">
              Admin Panel
            </h1>
          </div>
          <button
            type="button"
            onClick={logoutAdmin}
            aria-label="Lock Admin Panel"
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-label-bold bg-surface-container dark:bg-surface-dim/20 text-on-surface-variant dark:text-outline-variant hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined text-base">lock</span>
            <span>Lock</span>
          </button>
        </div>

        {/* Scalable Horizontal Action Strip */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ADMIN_SECTIONS.map((sec) => {
            const isSelected = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-label-bold text-label-bold whitespace-nowrap transition-colors border ${
                  isSelected
                    ? 'bg-primary dark:bg-primary-container text-on-primary border-primary shadow-sm'
                    : 'bg-surface-container-lowest dark:bg-inverse-surface border-outline-variant dark:border-outline text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low dark:hover:bg-outline/20'
                }`}
              >
                <span className="material-symbols-outlined text-lg">
                  {sec.icon}
                </span>
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback Toast */}
        {feedback && (
          <div className="bg-tertiary-fixed/50 dark:bg-tertiary-container/30 border border-tertiary/30 rounded-xl px-md py-sm text-label-sm font-medium text-tertiary dark:text-tertiary-fixed-dim flex items-center gap-2">
            <span className="material-symbols-outlined text-lg fill">check_circle</span>
            <span>{feedback}</span>
          </div>
        )}

        {activeSection === 'member' && (
          <div className="space-y-lg">
            {/* Shareable Credentials Card with individual Email & Password Copy buttons */}
            {lastCreatedCredentials && (
              <div className="bg-surface-container-low dark:bg-surface-dim/20 border border-primary/25 rounded-2xl p-md space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-bold text-label-bold text-primary dark:text-primary-fixed-dim uppercase truncate">
                    Credentials • {lastCreatedCredentials.name}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `Email: ${lastCreatedCredentials.email}\nPassword: ${lastCreatedCredentials.password}`,
                        'Email & Password'
                      )
                    }
                    className="flex items-center gap-1 text-label-bold text-primary dark:text-primary-fixed-dim hover:underline flex-shrink-0"
                  >
                    <span className="material-symbols-outlined text-base">content_copy</span>
                    <span>Copy Both</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 bg-surface-container-lowest dark:bg-inverse-surface rounded-xl px-3 py-2 border border-outline-variant/40 dark:border-outline">
                  <span className="text-body-md text-on-surface dark:text-inverse-on-surface truncate">
                    {lastCreatedCredentials.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(lastCreatedCredentials.email, 'Email')}
                    aria-label="Copy email"
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container dark:bg-surface-dim/30 text-primary dark:text-primary-fixed-dim text-label-sm font-bold hover:brightness-95 flex-shrink-0"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    <span>Email</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 bg-surface-container-lowest dark:bg-inverse-surface rounded-xl px-3 py-2 border border-outline-variant/40 dark:border-outline">
                  <span className="text-body-md font-mono font-bold text-on-surface dark:text-inverse-on-surface truncate">
                    {lastCreatedCredentials.password}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(lastCreatedCredentials.password, 'Password')
                    }
                    aria-label="Copy password"
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container dark:bg-surface-dim/30 text-primary dark:text-primary-fixed-dim text-label-sm font-bold hover:brightness-95 flex-shrink-0"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    <span>Password</span>
                  </button>
                </div>
              </div>
            )}

            {/* Add Member Form */}
            <form
              onSubmit={handleAddMember}
              className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-md shadow-sm border border-outline-variant/40 dark:border-outline space-y-md"
            >
              <div className="space-y-xs">
                <label
                  htmlFor="member-name"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Member Name *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    person
                  </span>
                  <input
                    id="member-name"
                    type="text"
                    required
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="e.g. Tariq Hassan"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-xs">
                <label
                  htmlFor="member-role"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Club Role *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary dark:text-primary-fixed-dim">
                    badge
                  </span>
                  <select
                    id="member-role"
                    required
                    value={memberRole}
                    onChange={(e) => setMemberRole(e.target.value)}
                    className={`${inputClass} appearance-none pr-8`}
                  >
                    {CLUB_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline dark:text-outline-variant">
                    expand_more
                  </span>
                </div>
              </div>

              <div className="space-y-xs">
                <label
                  htmlFor="member-phone"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    call
                  </span>
                  <input
                    id="member-phone"
                    type="tel"
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                    placeholder="+880 1711-000000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-xs">
                <label
                  htmlFor="member-email"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    mail
                  </span>
                  <input
                    id="member-email"
                    type="email"
                    required
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    placeholder="member@gmail.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-xs">
                <div className="flex items-center justify-between px-1">
                  <label
                    htmlFor="member-password"
                    className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant"
                  >
                    Password *
                  </label>
                  <button
                    type="button"
                    onClick={handleGeneratePassword}
                    className="flex items-center gap-1 text-primary dark:text-primary-fixed-dim font-label-bold text-label-sm hover:underline active:opacity-75"
                  >
                    <span className="material-symbols-outlined text-base">
                      autorenew
                    </span>
                    <span>Generate 8-char Password</span>
                  </button>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    lock
                  </span>
                  <input
                    id="member-password"
                    type="text"
                    required
                    value={memberPassword}
                    onChange={(e) => setMemberPassword(e.target.value)}
                    placeholder="Generate or enter password"
                    className={`${inputClass} font-mono`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-primary-container dark:bg-primary text-on-primary rounded-xl font-headline-md font-bold shadow-md hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">person_add</span>
                <span>Add Club Member</span>
              </button>
            </form>

            {/* Authorized Members List */}
            <section className="space-y-sm">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface">
                  Club Members
                </h2>
                <span className="text-label-bold text-primary dark:text-primary-fixed-dim uppercase">
                  {members.length} Active
                </span>
              </div>
              <div className="space-y-2">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-xl p-md flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-on-surface dark:text-inverse-on-surface truncate">
                        {m.name}
                      </p>
                      <p className="text-label-sm text-on-surface-variant dark:text-outline-variant truncate">
                        {m.role} • {m.email}
                      </p>
                      {m.phone && (
                        <p className="text-[11px] text-outline dark:text-outline-variant">
                          {m.phone}
                        </p>
                      )}
                    </div>
                    <span className="bg-tertiary-fixed/50 dark:bg-tertiary-container/30 text-tertiary dark:text-tertiary-fixed-dim text-[10px] font-label-bold uppercase px-2.5 py-1 rounded-full flex-shrink-0">
                      Can Approve
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeSection === 'donor' && (
          <div className="space-y-lg">
            {/* Add Donor Form */}
            <form
              onSubmit={handleAddDonor}
              className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-md shadow-sm border border-outline-variant/40 dark:border-outline space-y-md"
            >
              <div className="space-y-xs">
                <label
                  htmlFor="admin-donor-name"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Donor Name *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    person
                  </span>
                  <input
                    id="admin-donor-name"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="e.g. Sabbir Hossain"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-xs">
                <label
                  htmlFor="admin-donor-phone"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline dark:text-outline-variant">
                    call
                  </span>
                  <input
                    id="admin-donor-phone"
                    type="tel"
                    required
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+880 1711-000000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-xs">
                <label
                  htmlFor="admin-donor-group"
                  className="block font-label-sm text-label-sm text-on-surface-variant dark:text-outline-variant px-1"
                >
                  Blood Group *
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary dark:text-primary-fixed-dim">
                    bloodtype
                  </span>
                  <select
                    id="admin-donor-group"
                    required
                    value={donorBloodGroup}
                    onChange={(e) => setDonorBloodGroup(e.target.value)}
                    className={`${inputClass} appearance-none pr-8`}
                  >
                    <option value="">Select Blood Group</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline dark:text-outline-variant">
                    expand_more
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-primary-container dark:bg-primary text-on-primary rounded-xl font-headline-md font-bold shadow-md hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">volunteer_activism</span>
                <span>Add Donor</span>
              </button>
            </form>

            <div className="text-center">
              <Link
                to="/donors"
                className="text-primary dark:text-primary-fixed-dim font-label-bold text-label-bold hover:underline"
              >
                View Live Donor Directory →
              </Link>
            </div>
          </div>
        )}

        {activeSection === 'logs' && (
          <div className="space-y-sm">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface">
                Activity Log
              </h2>
              <span className="text-label-bold text-primary dark:text-primary-fixed-dim uppercase">
                {logs.length} Entries
              </span>
            </div>

            {/* Clean chronological audit list (one entry after another) */}
            <div className="bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 dark:border-outline rounded-2xl shadow-sm divide-y divide-outline-variant/30 dark:divide-outline/30 overflow-hidden">
              {logs.length === 0 ? (
                <p className="p-lg text-center text-body-md text-on-surface-variant dark:text-outline-variant">
                  No activity recorded yet.
                </p>
              ) : (
                logs.map((entry) => (
                  <div key={entry.id} className="p-md space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-body-md text-on-surface dark:text-inverse-on-surface">
                        <span className="font-semibold text-primary dark:text-primary-fixed-dim">
                          {entry.actor}
                        </span>{' '}
                        <span className="font-medium">{entry.action}</span>
                      </p>
                      <span className="text-[11px] text-outline dark:text-outline-variant flex-shrink-0">
                        {formatLogTime(entry.timestamp)}
                      </span>
                    </div>
                    <p className="text-label-sm text-on-surface-variant dark:text-outline-variant">
                      {entry.details}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      <BottomNavBar />
    </div>
  );
};

export default AdminPanelScreen;
