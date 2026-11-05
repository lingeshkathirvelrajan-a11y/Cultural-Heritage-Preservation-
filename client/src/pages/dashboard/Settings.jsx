import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiSettings, FiGlobe, FiBell, FiShield,
  FiSave, FiToggleLeft, FiToggleRight,
} from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import toast from 'react-hot-toast';

const SettingRow = ({ label, description, children }) => (
  <div className="flex items-start justify-between gap-4 py-4 border-b border-primary-100 last:border-0">
    <div className="flex-1 min-w-0">
      <p className="font-medium text-sm text-charcoal">{label}</p>
      {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const Toggle = ({ value, onChange, label }) => (
  <button
    onClick={() => onChange(!value)}
    className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all ${
      value ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
    }`}
    aria-label={label}
    aria-pressed={value}
  >
    {value ? <FiToggleRight size={16} /> : <FiToggleLeft size={16} />}
    {value ? 'Enabled' : 'Disabled'}
  </button>
);

const Settings = () => {
  const [general, setGeneral] = useState({
    siteName: 'Cultural Heritage Preservation Platform',
    siteTagline: 'Preserving India\'s Cultural Legacy',
    maintenanceMode: false,
    allowRegistrations: true,
  });

  const [notifications, setNotifications] = useState({
    emailOnApproval: true,
    emailOnRejection: true,
    emailOnNewSubmission: true,
    weeklyDigest: false,
  });

  const [moderation, setModeration] = useState({
    autoApprove: false,
    requireEmailVerification: true,
    allowGuestViewing: true,
  });

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate save — wire to a real API endpoint when available
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success('Settings saved successfully');
  };

  const sections = [
    {
      icon: <FiGlobe size={18} className="text-accent-600" />,
      title: 'General',
      content: (
        <div className="space-y-0 divide-y divide-primary-100">
          <SettingRow label="Site Name" description="Displayed in the browser tab and SEO.">
            <input
              type="text"
              value={general.siteName}
              onChange={(e) => setGeneral({ ...general, siteName: e.target.value })}
              className="input-field text-sm w-64 py-2"
              aria-label="Site name"
            />
          </SettingRow>
          <SettingRow label="Site Tagline" description="Short description shown on the homepage.">
            <input
              type="text"
              value={general.siteTagline}
              onChange={(e) => setGeneral({ ...general, siteTagline: e.target.value })}
              className="input-field text-sm w-64 py-2"
              aria-label="Site tagline"
            />
          </SettingRow>
          <SettingRow label="Maintenance Mode" description="Temporarily hides the site from public visitors.">
            <Toggle
              value={general.maintenanceMode}
              onChange={(v) => setGeneral({ ...general, maintenanceMode: v })}
              label="Toggle maintenance mode"
            />
          </SettingRow>
          <SettingRow label="Allow Registrations" description="Let new users create accounts.">
            <Toggle
              value={general.allowRegistrations}
              onChange={(v) => setGeneral({ ...general, allowRegistrations: v })}
              label="Toggle registrations"
            />
          </SettingRow>
        </div>
      ),
    },
    {
      icon: <FiBell size={18} className="text-blue-600" />,
      title: 'Notifications',
      content: (
        <div className="space-y-0 divide-y divide-primary-100">
          <SettingRow label="Email on Approval" description="Notify submitters when their heritage entry is approved.">
            <Toggle value={notifications.emailOnApproval} onChange={(v) => setNotifications({ ...notifications, emailOnApproval: v })} label="Email on approval" />
          </SettingRow>
          <SettingRow label="Email on Rejection" description="Notify submitters when their entry is rejected.">
            <Toggle value={notifications.emailOnRejection} onChange={(v) => setNotifications({ ...notifications, emailOnRejection: v })} label="Email on rejection" />
          </SettingRow>
          <SettingRow label="Email on New Submission" description="Notify admins of new heritage submissions.">
            <Toggle value={notifications.emailOnNewSubmission} onChange={(v) => setNotifications({ ...notifications, emailOnNewSubmission: v })} label="Email on new submission" />
          </SettingRow>
          <SettingRow label="Weekly Digest" description="Send a weekly summary email to all users.">
            <Toggle value={notifications.weeklyDigest} onChange={(v) => setNotifications({ ...notifications, weeklyDigest: v })} label="Weekly digest" />
          </SettingRow>
        </div>
      ),
    },
    {
      icon: <FiShield size={18} className="text-green-600" />,
      title: 'Moderation',
      content: (
        <div className="space-y-0 divide-y divide-primary-100">
          <SettingRow label="Auto-Approve Submissions" description="Automatically approve all new heritage entries (not recommended).">
            <Toggle value={moderation.autoApprove} onChange={(v) => setModeration({ ...moderation, autoApprove: v })} label="Auto approve" />
          </SettingRow>
          <SettingRow label="Require Email Verification" description="New users must verify their email before posting.">
            <Toggle value={moderation.requireEmailVerification} onChange={(v) => setModeration({ ...moderation, requireEmailVerification: v })} label="Require email verification" />
          </SettingRow>
          <SettingRow label="Allow Guest Viewing" description="Let unauthenticated visitors browse heritage entries.">
            <Toggle value={moderation.allowGuestViewing} onChange={(v) => setModeration({ ...moderation, allowGuestViewing: v })} label="Allow guest viewing" />
          </SettingRow>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <FiSettings size={20} className="text-accent-600" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-accent-700">Settings</h1>
              <p className="text-gray-500 text-sm">Platform configuration and preferences</p>
            </div>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary text-sm py-2.5 flex items-center gap-2"
          >
            <FiSave size={15} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        {/* Setting sections */}
        {sections.map((section) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card overflow-hidden"
          >
            <div className="flex items-center gap-2.5 px-5 py-4 bg-cream-300 border-b border-primary-100">
              {section.icon}
              <h2 className="font-display font-semibold text-accent-700">{section.title}</h2>
            </div>
            <div className="px-5">{section.content}</div>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Settings;
