import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Moon, Sun, Check } from 'lucide-react';
import { DashboardHeader } from '../components/dashboard';
import { Card, Button, Input } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { userData } from '../data/dummyData';

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    distributions: true,
    deposits: true,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <DashboardHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
              Settings
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Manage your account preferences
            </p>
          </div>

          <div className="space-y-6">
            {/* Profile Section */}
            <Card hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <User className="w-5 h-5 text-amber-500" />
                </div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Profile Information
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  defaultValue={userData.user.name}
                />
                <Input
                  label="Email Address"
                  type="email"
                  defaultValue={userData.user.email}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                />
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                    Member Since
                  </label>
                  <p className="px-4 py-3 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400">
                    March 2024
                  </p>
                </div>
              </div>
            </Card>

            {/* Appearance */}
            <Card hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  {isDark ? <Moon className="w-5 h-5 text-amber-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
                </div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Appearance
                </h2>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800 dark:text-white">Dark Mode</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Switch between light and dark themes
                  </p>
                </div>
                <button
                  onClick={toggleTheme}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    isDark ? 'bg-amber-500' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                      isDark ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </Card>

            {/* Notifications */}
            <Card hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Bell className="w-5 h-5 text-amber-500" />
                </div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Notifications
                </h2>
              </div>

              <div className="space-y-4">
                {[
                  { key: 'distributions', label: 'Distribution alerts', desc: 'Get notified when monthly distributions are processed' },
                  { key: 'deposits', label: 'Deposit confirmations', desc: 'Receive confirmation when deposits are completed' },
                  { key: 'marketing', label: 'Marketing updates', desc: 'News, tips, and product updates' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">{item.label}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        notifications[item.key] ? 'bg-amber-500' : 'bg-slate-300 dark:bg-navy-700'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                          notifications[item.key] ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Security */}
            <Card hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Shield className="w-5 h-5 text-amber-500" />
                </div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Security
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">Two-Factor Authentication</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Add an extra layer of security</p>
                  </div>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">Change Password</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Update your account password</p>
                  </div>
                  <Button variant="outline" size="sm">Update</Button>
                </div>
              </div>
            </Card>

            {/* Connected Bank */}
            <Card hover={false}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <CreditCard className="w-5 h-5 text-amber-500" />
                </div>
                <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Connected Bank
                </h2>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-navy-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏦</span>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">Chase Bank</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">****4589 • Connected</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">Change</Button>
              </div>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end gap-3">
              <Button variant="ghost">Cancel</Button>
              <Button onClick={handleSave}>
                {saved ? (
                  <>
                    <Check className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Settings;

