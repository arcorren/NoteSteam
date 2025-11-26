import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, Briefcase, Home, Clock, AlertTriangle, Building } from 'lucide-react';
import { Card, Badge } from '../ui';

const metricIcons = {
  populationGrowth: Users,
  population: Users,
  unemployment: Briefcase,
  homePriceGrowth: Home,
  daysOnMarket: Clock,
  foreclosureRate: AlertTriangle,
  rentOwnRatio: Building,
  economicDiversity: Building,
};

const ratingColors = {
  good: 'text-success',
  healthy: 'text-success',
  moderate: 'text-amber-500',
  active: 'text-success',
  low: 'text-success',
  balanced: 'text-success',
  'very small': 'text-warning',
  declining: 'text-error',
  elevated: 'text-warning',
  stagnant: 'text-warning',
  slow: 'text-warning',
  concentrated: 'text-error',
};

const MarketAnalysis = ({ marketAnalysis }) => {
  const { location, stabilityScore, stabilityRating, metrics, economicDrivers, riskFactors } = marketAnalysis;
  const isHighRisk = stabilityScore < 50;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
            Market Analysis: {location}
          </h2>
          <Badge variant="amber">AI-Powered</Badge>
        </div>

        {/* Stability Score */}
        <div className={`
          p-4 rounded-lg mb-6
          ${isHighRisk ? 'bg-error/10 border border-error/20' : 'bg-success/10 border border-success/20'}
        `}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Market Stability Score
              </p>
              <p className={`text-2xl font-bold font-mono-numbers ${isHighRisk ? 'text-error' : 'text-success'}`}>
                {stabilityScore}/100
              </p>
            </div>
            <span className={`text-sm font-medium ${isHighRisk ? 'text-error' : 'text-success'}`}>
              {stabilityRating}
            </span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {Object.entries(metrics).map(([key, data]) => {
            const Icon = metricIcons[key] || Building;
            const colorClass = ratingColors[data.rating] || 'text-slate-500';
            
            // Format the label
            const label = key
              .replace(/([A-Z])/g, ' $1')
              .replace(/^./, str => str.toUpperCase());

            // Format the value
            let displayValue = data.value;
            if (typeof data.value === 'number') {
              if (key.includes('Growth') || key.includes('Rate') || key === 'unemployment') {
                displayValue = `${data.value > 0 ? '+' : ''}${data.value}%`;
              } else if (key === 'daysOnMarket') {
                displayValue = `${data.value} days`;
              } else if (key === 'population') {
                displayValue = data.value.toLocaleString();
              }
            }

            return (
              <div
                key={key}
                className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {label}
                  </span>
                </div>
                <p className="text-lg font-semibold font-mono-numbers text-slate-800 dark:text-white">
                  {displayValue}
                </p>
                {data.average && (
                  <p className="text-xs text-slate-400">
                    Market avg: {data.average}
                  </p>
                )}
                {data.national !== undefined && (
                  <p className="text-xs text-slate-400">
                    National: {data.national}%
                  </p>
                )}
                <p className={`text-xs capitalize mt-1 ${colorClass}`}>
                  ✓ {data.rating}
                </p>
              </div>
            );
          })}
        </div>

        {/* Economic Drivers */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Key Economic Drivers
          </h3>
          <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
            {economicDrivers.map((driver, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                {driver}
              </li>
            ))}
          </ul>
        </div>

        {/* Risk Factors */}
        {riskFactors && riskFactors.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Risk Factors Identified
            </h3>
            <ul className="text-sm space-y-1">
              {riskFactors.map((risk, index) => (
                <li key={index} className="flex items-start gap-2 text-warning">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {risk}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default MarketAnalysis;


