import { motion } from 'framer-motion';
import { ArrowDownCircle, ArrowUpCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { Card } from '../ui';
import { userData, formatCurrency, formatDate } from '../../data/dummyData';

const activityIcons = {
  distribution: { icon: ArrowDownCircle, color: 'text-success', bg: 'bg-success/10' },
  deposit: { icon: ArrowUpCircle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  transfer: { icon: RefreshCw, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  withdrawal: { icon: ArrowUpCircle, color: 'text-slate-500', bg: 'bg-slate-500/10' },
};

const ActivityFeed = () => {
  const { recentActivity } = userData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Recent Activity
          </h2>
        </div>

        <div className="space-y-4">
          {recentActivity.map((activity, index) => {
            const { icon: Icon, color, bg } = activityIcons[activity.type];
            
            return (
              <motion.div
                key={`${activity.date}-${index}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-3 sm:gap-4 p-2 sm:p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors"
              >
                <div className={`p-1.5 sm:p-2 rounded-lg ${bg} flex-shrink-0`}>
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-1">
                    <span className="text-xs text-slate-400 font-mono-numbers whitespace-nowrap">
                      {formatDate(activity.date)}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-white capitalize">
                      {activity.type === 'distribution' ? 'Distribution Received' : 
                       activity.type === 'deposit' ? 'Deposit Confirmed' : 
                       activity.type === 'transfer' ? 'Tier Upgrade' : activity.type}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
                    {activity.description}
                  </p>
                </div>

                {activity.amount && (
                  <div className={`text-right font-mono-numbers font-semibold text-sm sm:text-base flex-shrink-0 ${
                    activity.type === 'distribution' || activity.type === 'deposit' 
                      ? 'text-success' 
                      : 'text-slate-600 dark:text-slate-300'
                  }`}>
                    + {formatCurrency(activity.amount)}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <button className="w-full mt-4 py-3 text-sm text-amber-500 hover:text-amber-400 transition-colors flex items-center justify-center gap-2">
          View All Transactions
          <ArrowRight className="w-4 h-4" />
        </button>
      </Card>
    </motion.div>
  );
};

export default ActivityFeed;


