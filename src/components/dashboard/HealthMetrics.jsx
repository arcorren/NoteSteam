import { motion } from 'framer-motion';
import { Check, MapPin, AlertTriangle, CreditCard, Clock, Percent } from 'lucide-react';
import { Card, ProgressBar } from '../ui';
import { portfolioHealth, formatPercent } from '../../data/dummyData';

const metrics = [
  {
    title: 'Avg. LTV Ratio',
    value: portfolioHealth.avgLTV,
    target: portfolioHealth.targetLTV,
    format: (v) => `${v}%`,
    status: 'healthy',
    detail: `Target: <${portfolioHealth.targetLTV}%`,
    icon: Check,
  },
  {
    title: 'Geographic Diversity',
    value: portfolioHealth.geoDiversity.stateCount,
    format: (v) => `${v} States`,
    status: 'healthy',
    detail: 'Well Diversified',
    icon: MapPin,
  },
  {
    title: 'Delinquency Rate',
    value: portfolioHealth.delinquencyRate,
    format: (v) => `${v}%`,
    status: 'excellent',
    detail: `Industry: ${portfolioHealth.industryDelinquency}%`,
    icon: AlertTriangle,
  },
  {
    title: 'Avg. Credit Score',
    value: portfolioHealth.avgCreditScore,
    format: (v) => v,
    status: 'excellent',
    detail: 'Excellent',
    icon: CreditCard,
  },
  {
    title: 'Avg. Note Age',
    value: portfolioHealth.avgNoteAge,
    format: (v) => `${v} Years`,
    status: 'healthy',
    detail: 'Seasoned',
    icon: Clock,
  },
  {
    title: 'Portfolio Yield',
    value: portfolioHealth.portfolioYield,
    format: (v) => `${v}%`,
    status: 'healthy',
    detail: 'Blended APY',
    icon: Percent,
  },
];

const statusColors = {
  healthy: 'text-success',
  excellent: 'text-success',
  warning: 'text-warning',
  danger: 'text-error',
};

const HealthMetrics = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Portfolio Health
          </h2>
          <button className="text-sm text-amber-500 hover:text-amber-400 transition-colors">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
              className="p-3 sm:p-4 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700 min-w-0"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <metric.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
                  {metric.title}
                </p>
              </div>

              <p className="text-lg sm:text-2xl font-bold font-mono-numbers text-slate-800 dark:text-white mb-1 truncate">
                {metric.format(metric.value)}
              </p>

              {metric.target && (
                <div className="mb-2">
                  <ProgressBar
                    value={metric.value}
                    max={metric.target}
                    variant={metric.value <= metric.target ? 'success' : 'warning'}
                    size="sm"
                  />
                </div>
              )}

              <p className={`text-xs flex items-center gap-1 ${statusColors[metric.status]} truncate`}>
                {metric.status === 'excellent' && <Check className="w-3 h-3 flex-shrink-0" />}
                {metric.status === 'healthy' && <Check className="w-3 h-3 flex-shrink-0" />}
                <span className="truncate">{metric.detail}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
};

export default HealthMetrics;


