import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button, Card } from '../ui';
import { yieldTiers, formatCurrency, calculateReturns } from '../../data/dummyData';

const Calculator = () => {
  const [investment, setInvestment] = useState(10000);
  const [selectedTier, setSelectedTier] = useState(1); // Standard (8%)

  const tier = yieldTiers[selectedTier];
  const returns = useMemo(() => {
    return calculateReturns(investment, tier.rate, tier.years);
  }, [investment, tier]);

  return (
    <section id="calculator" className="py-20 lg:py-28 bg-slate-50 dark:bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            See Your Potential Returns
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Calculate your projected income based on investment amount and tier
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Card className="max-w-3xl mx-auto" hover={false}>
            {/* Investment Amount */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
                Investment Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-mono-numbers">$</span>
                <input
                  type="number"
                  value={investment}
                  onChange={(e) => setInvestment(Math.max(500, parseInt(e.target.value) || 0))}
                  min="500"
                  step="500"
                  className="w-full pl-8 pr-4 py-4 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none font-mono-numbers text-xl text-slate-800 dark:text-white"
                />
              </div>
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={investment}
                onChange={(e) => setInvestment(parseInt(e.target.value))}
                className="w-full mt-4 accent-amber-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>$500</span>
                <span>$100,000</span>
              </div>
            </div>

            {/* Tier Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
                Select Your Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {yieldTiers.map((t, index) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedTier(index)}
                    className={`
                      relative p-4 rounded-lg border-2 transition-all
                      ${selectedTier === index 
                        ? 'border-amber-500 bg-amber-500/5' 
                        : 'border-slate-200 dark:border-navy-700 hover:border-slate-300 dark:hover:border-navy-600'
                      }
                    `}
                  >
                    <p className="font-semibold text-slate-800 dark:text-white">{t.name}</p>
                    <p className="text-xl sm:text-2xl font-bold font-mono-numbers text-amber-500 my-1">
                      {t.rate}%
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {t.years} {t.years === 1 ? 'Year' : 'Years'}
                    </p>
                    {selectedTier === index && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-navy-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="border-t border-slate-200 dark:border-navy-800 pt-8">
              <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-6">
                Your Projected Returns
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Monthly Income</p>
                  <motion.p
                    key={returns.monthlyIncome}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="text-xl sm:text-2xl font-bold font-mono-numbers text-slate-800 dark:text-white"
                  >
                    {formatCurrency(returns.monthlyIncome)}
                  </motion.p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Year 1 Total</p>
                  <motion.p
                    key={returns.yearOneTotal}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="text-xl sm:text-2xl font-bold font-mono-numbers text-slate-800 dark:text-white"
                  >
                    {formatCurrency(returns.yearOneTotal)}
                  </motion.p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total at Maturity</p>
                  <motion.p
                    key={returns.totalAtMaturity}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="text-xl sm:text-2xl font-bold font-mono-numbers text-success"
                  >
                    {formatCurrency(returns.totalAtMaturity)}
                  </motion.p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link to="/dashboard">
                  <Button size="lg">Open Demo Account →</Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Calculator;


