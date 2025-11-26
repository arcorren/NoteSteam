import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, CreditCard, Check, RefreshCw } from 'lucide-react';
import { Button, Card } from '../ui';
import { formatCurrency } from '../../data/dummyData';

const banks = [
  { name: 'Chase', logo: '🏦' },
  { name: 'Bank of America', logo: '🏛️' },
  { name: 'Wells Fargo', logo: '🏢' },
  { name: 'Capital One', logo: '💳' },
];

const presetAmounts = [500, 1000, 2500, 5000, 10000];

const AddFundsModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [selectedBank, setSelectedBank] = useState(null);
  const [fundingType, setFundingType] = useState('one-time');
  const [amount, setAmount] = useState(1000);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectBank = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setStep(2);
    }, 1500);
  };

  const handleSubmit = () => {
    // Mock submission
    setStep(3);
    setTimeout(() => {
      onClose();
      setStep(1);
      setSelectedBank(null);
      setFundingType('one-time');
      setAmount(1000);
    }, 2000);
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSelectedBank(null);
      setFundingType('one-time');
      setAmount(1000);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white dark:bg-navy-900 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-navy-800">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
              {step === 1 && 'Connect Your Bank'}
              {step === 2 && 'Add Funds'}
              {step === 3 && 'Success!'}
            </h2>
            <button
              onClick={resetAndClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Step 1: Bank Selection */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-3 mb-6 p-4 bg-amber-500/10 rounded-lg">
                  <div className="p-2 bg-amber-500/20 rounded-lg">
                    <Building2 className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-white">
                      Secure Bank Connection
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Powered by Plaid • 256-bit encryption
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Select your bank to connect:
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {banks.map((bank) => (
                    <button
                      key={bank.name}
                      onClick={() => setSelectedBank(bank.name)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedBank === bank.name
                          ? 'border-amber-500 bg-amber-500/5'
                          : 'border-slate-200 dark:border-navy-700 hover:border-slate-300 dark:hover:border-navy-600'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{bank.logo}</span>
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {bank.name}
                      </span>
                    </button>
                  ))}
                </div>

                <button className="text-sm text-amber-500 hover:text-amber-400 transition-colors mb-6">
                  Search for more banks →
                </button>

                <Button
                  className="w-full"
                  disabled={!selectedBank || isConnecting}
                  onClick={handleConnectBank}
                >
                  {isConnecting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    'Connect Bank'
                  )}
                </Button>
              </motion.div>
            )}

            {/* Step 2: Amount Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex items-center gap-2 mb-6 text-sm text-success">
                  <Check className="w-4 h-4" />
                  <span>Connected to {selectedBank}</span>
                </div>

                {/* Funding Type */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
                    Funding Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setFundingType('one-time')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        fundingType === 'one-time'
                          ? 'border-amber-500 bg-amber-500/5'
                          : 'border-slate-200 dark:border-navy-700'
                      }`}
                    >
                      <CreditCard className={`w-5 h-5 mb-2 ${fundingType === 'one-time' ? 'text-amber-500' : 'text-slate-400'}`} />
                      <p className="text-sm font-medium text-slate-800 dark:text-white">One-Time</p>
                      <p className="text-xs text-slate-500">Single deposit</p>
                    </button>
                    <button
                      onClick={() => setFundingType('recurring')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        fundingType === 'recurring'
                          ? 'border-amber-500 bg-amber-500/5'
                          : 'border-slate-200 dark:border-navy-700'
                      }`}
                    >
                      <RefreshCw className={`w-5 h-5 mb-2 ${fundingType === 'recurring' ? 'text-amber-500' : 'text-slate-400'}`} />
                      <p className="text-sm font-medium text-slate-800 dark:text-white">Recurring</p>
                      <p className="text-xs text-slate-500">Monthly auto-deposit</p>
                    </button>
                  </div>
                </div>

                {/* Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
                    Amount
                  </label>
                  <div className="relative mb-3">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-mono">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Math.max(100, parseInt(e.target.value) || 0))}
                      min="100"
                      className="w-full pl-8 pr-4 py-3 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none font-mono text-xl text-slate-800 dark:text-white"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setAmount(preset)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          amount === preset
                            ? 'bg-amber-500 text-navy-950'
                            : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-700'
                        }`}
                      >
                        {formatCurrency(preset)}
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full" onClick={handleSubmit}>
                  {fundingType === 'recurring' ? 'Set Up Auto-Deposit' : 'Add Funds'}
                </Button>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Check className="w-8 h-8 text-success" />
                </motion.div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
                  {fundingType === 'recurring' ? 'Auto-Deposit Set Up!' : 'Funds Added!'}
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  {formatCurrency(amount)} {fundingType === 'recurring' ? 'will be deposited monthly' : 'has been added to your account'}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddFundsModal;


