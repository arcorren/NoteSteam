import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { comparisonData } from '../../data/dummyData';

const Comparison = () => {
  const renderValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-success mx-auto" />
      ) : (
        <X className="w-5 h-5 text-slate-400 mx-auto" />
      );
    }
    return value;
  };

  return (
    <section className="py-20 lg:py-28 bg-slate-50 dark:bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            How We Compare
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            NoteStream vs. traditional investment options
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-navy-800">
                <th className="text-left py-4 px-4 text-slate-600 dark:text-slate-400 font-medium">
                  Feature
                </th>
                <th className="py-4 px-4 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 rounded-lg">
                    <span className="font-semibold text-amber-500">NoteStream</span>
                  </div>
                </th>
                <th className="py-4 px-4 text-slate-600 dark:text-slate-400 font-medium text-center">
                  High-Yield Savings
                </th>
                <th className="py-4 px-4 text-slate-600 dark:text-slate-400 font-medium text-center">
                  S&P 500
                </th>
                <th className="py-4 px-4 text-slate-600 dark:text-slate-400 font-medium text-center">
                  CDs
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr 
                  key={row.metric}
                  className="border-b border-slate-100 dark:border-navy-800/50"
                >
                  <td className="py-4 px-4 text-slate-800 dark:text-white font-medium">
                    {row.metric}
                  </td>
                  <td className="py-4 px-4 text-center font-semibold text-amber-500">
                    {renderValue(row.notestream)}
                  </td>
                  <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">
                    {renderValue(row.hysa)}
                  </td>
                  <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">
                    {renderValue(row.sp500)}
                  </td>
                  <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">
                    {renderValue(row.cds)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-slate-400 mt-4 text-center">
            *S&P 500 historical average, highly variable year-to-year
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;


