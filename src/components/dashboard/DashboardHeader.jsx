import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus, Bell, ChevronDown, Bot } from 'lucide-react';
import { Button, ThemeToggle } from '../ui';
import { userData } from '../../data/dummyData';
import AddFundsModal from './AddFundsModal';

const DashboardHeader = () => {
  const [showAddFunds, setShowAddFunds] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/analyze', label: 'AI Analyzer', icon: Bot },
    { path: '/transactions', label: 'Transactions' },
    { path: '/settings', label: 'Settings' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-navy-950/80 backdrop-blur-md border-b border-slate-200 dark:border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">
                Note<span className="text-amber-500">Stream</span>
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-amber-500'
                      : 'text-slate-600 dark:text-slate-400 hover:text-amber-500'
                  }`}
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
              </button>
              <Button size="sm" className="hidden sm:flex" onClick={() => setShowAddFunds(true)}>
                <Plus className="w-4 h-4" />
                Add Funds
              </Button>
              <button className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-navy-800 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <span className="text-navy-950 font-semibold text-sm">
                    {userData.user.name.charAt(0)}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AddFundsModal isOpen={showAddFunds} onClose={() => setShowAddFunds(false)} />
    </>
  );
};

export default DashboardHeader;

