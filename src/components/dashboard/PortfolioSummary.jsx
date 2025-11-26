import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Percent } from 'lucide-react';
import { Card } from '../ui';
import { userData, formatCurrency, formatDate } from '../../data/dummyData';

const PortfolioSummary = () => {
  const { portfolio } = userData;
  const gain = portfolio.totalValue - portfolio.totalPrincipal;
  const gainPercent = ((gain / portfolio.totalPrincipal) * 100).toFixed(1);
  const incomeChange = portfolio.currentMonthlyIncome - portfolio.lastMonthIncome;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="bg-gradient-to-br from-white to-slate-50 dark:from-navy-900 dark:to-navy-950" hover={false}>
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Total Portfolio Value */}
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
              Total Portfolio Value
            </p>
            <p className="text-4xl font-bold font-mono-numbers text-slate-800 dark:text-white mb-2">
              {formatCurrency(portfolio.totalValue)}
            </p>
            <p className="text-sm text-success flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {formatCurrency(gain)} (+{gainPercent}%) from principal
            </p>
          </div>

          {/* Total Earned */}
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
              Total Earned (All Time)
            </p>
            <p className="text-4xl font-bold font-mono-numbers text-success mb-2">
              {formatCurrency(portfolio.totalEarned)}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Since {formatDate(userData.user.memberSince)}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-navy-800 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {/* Monthly Income */}
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Current Monthly Income
              </p>
              <p className="text-xl sm:text-2xl font-bold font-mono-numbers text-slate-800 dark:text-white">
                {formatCurrency(portfolio.currentMonthlyIncome)}
              </p>
              <p className="text-xs text-success mt-1">
                ↑ {formatCurrency(incomeChange)} from last month
              </p>
            </div>

            {/* Effective Yield */}
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Percent className="w-3 h-3" />
                Effective Yield
              </p>
              <p className="text-xl sm:text-2xl font-bold font-mono-numbers text-amber-500">
                {portfolio.effectiveYield}% APY
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Blended rate
              </p>
            </div>

            {/* Next Distribution */}
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Next Distribution
              </p>
              <p className="text-xl sm:text-2xl font-bold font-mono-numbers text-slate-800 dark:text-white">
                {formatDate(portfolio.nextDistribution)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                In {Math.ceil((new Date(portfolio.nextDistribution) - new Date()) / (1000 * 60 * 60 * 24))} days
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default PortfolioSummary;


