import { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui';
import { userData, formatCurrency } from '../../data/dummyData';

const timeRanges = ['6M', '1Y', 'All'];

const IncomeChart = () => {
  const [selectedRange, setSelectedRange] = useState('1Y');
  const { incomeHistory } = userData;

  // Calculate totals
  const totalIncome = incomeHistory.reduce((sum, item) => sum + item.amount, 0);
  const avgMonthly = totalIncome / incomeHistory.length;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-navy-900 dark:bg-navy-800 border border-navy-700 rounded-lg p-3 shadow-lg">
          <p className="text-slate-400 text-xs mb-1">{label}</p>
          <p className="text-white font-semibold font-mono-numbers">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Monthly Income History
          </h2>
          <div className="flex gap-1 bg-slate-100 dark:bg-navy-800 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`
                  px-3 py-1 text-sm rounded-md transition-all
                  ${selectedRange === range
                    ? 'bg-white dark:bg-navy-700 text-amber-500 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                  }
                `}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={incomeHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#incomeGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Summary */}
        <div className="flex gap-8 mt-6 pt-6 border-t border-slate-200 dark:border-navy-800">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Income (12 mo)
            </p>
            <p className="text-xl font-semibold font-mono-numbers text-slate-800 dark:text-white">
              {formatCurrency(totalIncome)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Avg Monthly
            </p>
            <p className="text-xl font-semibold font-mono-numbers text-slate-800 dark:text-white">
              {formatCurrency(avgMonthly)}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default IncomeChart;


