import { motion } from 'framer-motion';
import { Card } from '../ui';

const ScoreGauge = ({ score, recommendation, analysisTime }) => {
  const isPass = recommendation.action === 'PASS';
  const scoreColor = score >= 70 ? 'text-success' : score >= 50 ? 'text-warning' : 'text-error';
  const bgColor = score >= 70 ? 'bg-success' : score >= 50 ? 'bg-warning' : 'bg-error';

  return (
    <Card className="text-center" hover={false}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
          Analysis Complete
        </h2>
        <span className="text-sm text-slate-400 font-mono-numbers">
          {analysisTime}s
        </span>
      </div>

      <div className="py-8">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          PORTFOLIO FIT SCORE
        </p>

        {/* Score Circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative inline-flex items-center justify-center w-32 h-32 sm:w-40 sm:h-40"
        >
          {/* Background circle */}
          <svg 
            className="w-full h-full transform -rotate-90"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-slate-200 dark:text-navy-800"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className={scoreColor}
              initial={{ strokeDasharray: "0 440" }}
              animate={{ strokeDasharray: `${(score / 100) * 440} 440` }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
            />
          </svg>

          {/* Score number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={`text-4xl sm:text-5xl font-bold font-mono-numbers ${scoreColor}`}
            >
              {score}
            </motion.span>
            <span className="text-slate-400 text-xs sm:text-sm">/100</span>
          </div>
        </motion.div>

        {/* Recommendation Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <div className={`
            inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-lg
            ${isPass 
              ? 'bg-error/10 text-error' 
              : 'bg-success/10 text-success'
            }
          `}>
            {recommendation.action}
            {recommendation.condition && (
              <span className="font-normal text-sm opacity-80">
                — {recommendation.condition}
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </Card>
  );
};

export default ScoreGauge;


