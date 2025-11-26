import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Bell, ChevronDown, Bot, Menu, X } from 'lucide-react';
import { Button, ThemeToggle } from '../ui';
import { userData } from '../../data/dummyData';
import AddFundsModal from './AddFundsModal';

const DashboardHeader = () => {
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-800 dark:text-white">
                Note<span className="text-amber-500">Stream</span>
              </span>
            </Link>

            {/* Desktop Navigation - Only visible on lg (1024px) and up */}
            <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center mx-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    location.pathname === link.path
                      ? 'text-amber-500 bg-amber-500/10'
                      : 'text-slate-600 dark:text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-navy-800'
                  }`}
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>

            {/* Desktop Actions - Only visible on lg (1024px) and up */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <ThemeToggle />
              <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
              </button>
              <Button size="sm" onClick={() => setShowAddFunds(true)}>
                <Plus className="w-4 h-4" />
                Add Funds
              </Button>
              <button className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-navy-800 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <span className="text-navy-950 font-semibold text-sm">
                    {userData.user.name.charAt(0)}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Mobile/Tablet Menu Button - Visible below lg (1024px) */}
            <div className="flex lg:hidden items-center gap-3 flex-shrink-0">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Menu - Visible below lg (1024px) */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden py-4 border-t border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-950"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 text-sm font-medium transition-colors py-2 px-2 rounded-md ${
                      location.pathname === link.path
                        ? 'text-amber-500 bg-amber-500/10'
                        : 'text-slate-600 dark:text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-navy-800'
                    }`}
                  >
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-2 pt-4 border-t border-slate-200 dark:border-navy-800">
                  <button
                    onClick={() => {
                      setShowAddFunds(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-navy-950 font-semibold rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Funds
                  </button>
                  <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors relative w-full flex items-center justify-center">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full" />
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </div>
      </header>

      <AddFundsModal isOpen={showAddFunds} onClose={() => setShowAddFunds(false)} />
    </>
  );
};

export default DashboardHeader;
