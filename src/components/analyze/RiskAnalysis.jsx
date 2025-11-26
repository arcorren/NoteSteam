import { motion } from 'framer-motion';
import { Check, AlertTriangle, HelpCircle } from 'lucide-react';
import { Card, ProgressBar } from '../ui';
import { formatCurrency } from '../../data/dummyData';

const statusConfig = {
  pass: { icon: Check, color: 'text-success', bg: 'bg-success/10' },
  excellent: { icon: Check, color: 'text-success', bg: 'bg-success/10' },
  warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' },
  unknown: { icon: HelpCircle, color: 'text-slate-400', bg: 'bg-slate-400/10' },
  moderate: { icon: Check, color: 'text-amber-500', bg: 'bg-amber-500/10' },
};

const RiskAnalysis = ({ riskFactors }) => {
  const factors = [
    {
      label: 'Loan-to-Value (LTV)',
      value: riskFactors.ltv.value,
      max: 100,
      status: riskFactors.ltv.status,
      detail: `Current home value: ${formatCurrency(riskFactors.ltv.homeValue)} | Threshold: <${riskFactors.ltv.threshold}%`,
    },
    {
      label: 'Borrower Credit Score',
      value: riskFactors.creditScore.value || 0,
      max: 850,
      status: riskFactors.creditScore.status,
      detail: riskFactors.creditScore.value 
        ? `${riskFactors.creditScore.rating} - Above portfolio minimum of ${riskFactors.creditScore.minimum}`
        : 'Credit score not provided',
    },
    ...(riskFactors.dti ? [{
      label: 'Debt-to-Income Ratio',
      value: riskFactors.dti.value,
      max: 100,
      status: riskFactors.dti.status,
      detail: `Within acceptable range (<${riskFactors.dti.threshold}%)`,
    }] : []),
    {
      label: 'Payment Seasoning',
      value: riskFactors.seasoning.months,
      max: 60,
      status: riskFactors.seasoning.status,
      detail: riskFactors.seasoning.months >= 48 ? 'Excellent track record' : 
              riskFactors.seasoning.months >= 24 ? 'Moderate seasoning' : 'Limited history',
    },
    ...(riskFactors.interestRate ? [{
      label: 'Interest Rate',
      value: riskFactors.interestRate.value,
      max: 15,
      status: riskFactors.interestRate.status,
      detail: `Market average: ${riskFactors.interestRate.marketAverage}%`,
    }] : []),
    ...(riskFactors.paymentHistory ? [{
      label: 'Payment History',
      value: riskFactors.paymentHistory.onTimeRate,
      max: 100,
      status: riskFactors.paymentHistory.status,
      detail: riskFactors.paymentHistory.partialPayments 
        ? 'Pattern of partial payments detected' 
        : 'Consistent payment history',
    }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
          Risk Analysis
        </h2>

        <div className="space-y-6">
          {factors.map((factor, index) => {
            const { icon: StatusIcon, color, bg } = statusConfig[factor.status] || statusConfig.unknown;
            const progressVariant = factor.status === 'pass' || factor.status === 'excellent' 
              ? 'success' 
              : factor.status === 'warning' 
                ? 'warning' 
                : 'default';

            return (
              <motion.div
                key={factor.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {factor.label}
                  </span>
                  <span className="text-sm font-mono-numbers text-slate-600 dark:text-slate-400">
                    {factor.label.includes('Credit') && factor.value ? factor.value : 
                     factor.label.includes('Seasoning') ? `${factor.value} months` :
                     `${factor.value}%`}
                  </span>
                </div>

                <ProgressBar
                  value={factor.value}
                  max={factor.max}
                  variant={progressVariant}
                  size="md"
                />

                <div className="flex items-center gap-2 mt-2">
                  <span className={`${bg} ${color} p-1 rounded`}>
                    <StatusIcon className="w-3 h-3" />
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {factor.detail}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
};

export default RiskAnalysis;


