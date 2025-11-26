import { motion } from 'framer-motion';
import { Lock, Unlock, Settings } from 'lucide-react';
import { Card, Button } from '../ui';
import { userData, formatCurrency, formatDate } from '../../data/dummyData';

const YieldTiers = () => {
  const { tiers, portfolio } = userData;
  const totalInvested = tiers.reduce((sum, t) => sum + t.amount, 0);

  const tierColors = {
    Flexible: 'bg-blue-500',
    Standard: 'bg-amber-500',
    Premium: 'bg-purple-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Your Yield Tiers
          </h2>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
            Adjust Allocation
          </Button>
        </div>

        {/* Stacked Bar */}
        <div className="mb-6">
          <div className="h-4 flex rounded-full overflow-hidden bg-slate-200 dark:bg-navy-800">
            {tiers.map((tier) => {
              const percentage = (tier.amount / totalInvested) * 100;
              return (
                <motion.div
                  key={tier.name}
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className={`${tierColors[tier.name]} first:rounded-l-full last:rounded-r-full`}
                  title={`${tier.name}: ${formatCurrency(tier.amount)}`}
                />
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-500 dark:text-slate-400">
            {tiers.map((tier) => (
              <span key={tier.name} className="flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${tierColors[tier.name]}`} />
                {tier.name} {tier.rate}%
              </span>
            ))}
          </div>
        </div>

        {/* Tier Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
              className={`
                relative p-4 rounded-lg border-2 
                ${tier.status === 'unlocked' 
                  ? 'border-success/30 bg-success/5' 
                  : 'border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/50'
                }
              `}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  {tier.name}
                </h3>
                {tier.status === 'locked' ? (
                  <Lock className="w-4 h-4 text-slate-400" />
                ) : (
                  <Unlock className="w-4 h-4 text-success" />
                )}
              </div>

              <p className="text-3xl font-bold font-mono-numbers text-amber-500 mb-1">
                {tier.rate}%
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                {tier.lockYears} {tier.lockYears === 1 ? 'Year' : 'Years'}
              </p>

              <div className="border-t border-slate-200 dark:border-navy-700 pt-3">
                <p className="text-lg font-semibold font-mono-numbers text-slate-800 dark:text-white">
                  {formatCurrency(tier.amount)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {tier.status === 'unlocked' ? 'Available' : `Unlocks: ${formatDate(tier.unlockDate)}`}
                </p>
              </div>

              {tier.status === 'unlocked' && (
                <Button variant="ghost" size="sm" className="w-full mt-3">
                  Withdraw ↗
                </Button>
              )}
              {tier.status === 'locked' && (
                <div className="w-full mt-3 py-2 text-center text-sm text-slate-400">
                  Locked 🔒
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
};

export default YieldTiers;


