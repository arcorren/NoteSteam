import { motion } from 'framer-motion';
import { Check, AlertTriangle, X, Bookmark, FileText, XCircle } from 'lucide-react';
import { Card, Button, ProgressBar } from '../ui';
import { formatCurrency, formatPercent } from '../../data/dummyData';

const PortfolioFit = ({ portfolioFit, recommendation }) => {
  const isAcquire = recommendation.action === 'ACQUIRE';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
          Portfolio Fit
        </h2>

        {/* State Exposure */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Current State Exposure
            </span>
            <span className="text-sm font-mono-numbers text-slate-600 dark:text-slate-400">
              {portfolioFit.currentStateExposure}%
            </span>
          </div>
          <ProgressBar
            value={portfolioFit.currentStateExposure}
            max={portfolioFit.maxStateExposure}
            variant={portfolioFit.currentStateExposure >= portfolioFit.maxStateExposure * 0.9 ? 'warning' : 'default'}
            size="md"
          />
          <p className="text-xs text-slate-400 mt-1">
            Target: &lt;{portfolioFit.maxStateExposure}%
          </p>
          <div className={`flex items-center gap-1 mt-1 text-xs ${
            portfolioFit.currentStateExposure < portfolioFit.maxStateExposure 
              ? 'text-success' 
              : 'text-warning'
          }`}>
            {portfolioFit.currentStateExposure < portfolioFit.maxStateExposure ? (
              <>
                <Check className="w-3 h-3" />
                Adding this note keeps geographic diversification within targets
              </>
            ) : (
              <>
                <AlertTriangle className="w-3 h-3" />
                Near maximum exposure for this state
              </>
            )}
          </div>
        </div>

        {/* LTV Impact */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Current Avg. LTV
            </span>
            <span className="text-sm font-mono-numbers text-slate-600 dark:text-slate-400">
              {portfolioFit.currentAvgLTV}%
            </span>
          </div>
          <div className={`flex items-center gap-1 text-xs ${
            portfolioFit.impactOnLTV === 'positive' ? 'text-success' : 'text-warning'
          }`}>
            {portfolioFit.impactOnLTV === 'positive' ? (
              <>
                <Check className="w-3 h-3" />
                This note would improve portfolio average
              </>
            ) : (
              <>
                <AlertTriangle className="w-3 h-3" />
                Would increase portfolio LTV average
              </>
            )}
          </div>
        </div>

        {/* Yield Impact */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Yield Impact
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Effective yield: <span className="font-semibold font-mono-numbers text-amber-500">
              {portfolioFit.effectiveYield}%
            </span>
          </p>
          {portfolioFit.effectiveYield < portfolioFit.targetYield ? (
            <div className="flex items-center gap-1 mt-1 text-xs text-warning">
              <AlertTriangle className="w-3 h-3" />
              Below portfolio target of {portfolioFit.targetYield}% — 
              {portfolioFit.recommendedPrice && (
                <span> consider negotiating to {formatCurrency(portfolioFit.recommendedPrice)}</span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1 mt-1 text-xs text-success">
              <Check className="w-3 h-3" />
              Meets or exceeds portfolio target yield
            </div>
          )}
        </div>

        {/* Flags (for PASS scenario) */}
        {portfolioFit.flags && portfolioFit.flags.length > 0 && (
          <div className="mb-6">
            <p className="text-sm font-medium text-error mb-2">Risk Flags:</p>
            <ul className="space-y-1">
              {portfolioFit.flags.map((flag, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-error">
                  <X className="w-3 h-3" />
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* AI Recommendation */}
        <div className={`
          p-4 rounded-lg border
          ${isAcquire 
            ? 'bg-success/5 border-success/20' 
            : 'bg-error/5 border-error/20'
          }
        `}>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-2">
            AI Recommendation
          </h3>
          <div className={`text-lg font-bold mb-2 ${isAcquire ? 'text-success' : 'text-error'}`}>
            {recommendation.action}
            {recommendation.condition && ` — ${recommendation.condition}`}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {recommendation.summary}
          </p>

          {/* Reasons for PASS */}
          {recommendation.reasons && recommendation.reasons.length > 0 && (
            <ul className="mt-3 space-y-1">
              {recommendation.reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <X className="w-3 h-3 mt-0.5 text-error flex-shrink-0" />
                  {reason}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <Button variant="ghost" size="sm" className="flex-1">
            <Bookmark className="w-4 h-4" />
            Add to Watchlist
          </Button>
          <Button variant="ghost" size="sm" className="flex-1">
            <FileText className="w-4 h-4" />
            Generate Report
          </Button>
          <Button variant="ghost" size="sm" className="flex-1">
            <XCircle className="w-4 h-4" />
            Pass on Note
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default PortfolioFit;


