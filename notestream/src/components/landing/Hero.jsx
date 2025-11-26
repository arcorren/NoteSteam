import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Building } from 'lucide-react';
import { Button, Badge } from '../ui';

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-50 via-white to-amber-50/30 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="amber" className="mb-6">
              <TrendingUp className="w-3 h-3" />
              Now accepting investors
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-white leading-tight mb-6">
              Earn{' '}
              <span className="text-gradient">7-9% Annual Yield</span>
              {' '}Backed by American Homes
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl">
              Access the $12 trillion mortgage market previously reserved for institutions. 
              Fractional ownership of performing residential mortgages with monthly distributions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/dashboard">
                <Button size="lg">Start Investing →</Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg">View Demo Dashboard</Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 dark:text-slate-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-success" />
                <span>SEC Regulated</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-success" />
                <span>Bank-Level Security</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-amber-500">$50M+</span>
                <span>Notes Acquired</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 shadow-xl">
              {/* Mock yield display */}
              <div className="text-center mb-6 sm:mb-8">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Your Monthly Income</p>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5, duration: 0.8 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold font-mono-numbers text-amber-500"
                >
                  $178.43
                </motion.div>
                <p className="text-sm text-success mt-2">↑ $12.50 from last month</p>
              </div>

              {/* Mini chart representation */}
              <div className="flex items-end justify-between h-32 gap-1 px-4">
                {[35, 45, 55, 60, 70, 75, 80, 85, 90, 95, 100].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.8 + i * 0.05, duration: 0.4 }}
                    className="flex-1 bg-gradient-to-t from-amber-500 to-amber-400 rounded-t"
                  />
                ))}
              </div>

              {/* Portfolio stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-200 dark:border-navy-800">
                <div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Total Value</p>
                  <p className="text-lg sm:text-xl font-semibold font-mono-numbers text-slate-800 dark:text-white">$25,847</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Yield</p>
                  <p className="text-lg sm:text-xl font-semibold font-mono-numbers text-success">8.2% APY</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute -right-2 sm:-right-4 top-4 sm:top-8 bg-white dark:bg-navy-800 rounded-lg shadow-lg border border-slate-200 dark:border-navy-700 px-3 sm:px-4 py-2"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">Next Distribution</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-white">Dec 15, 2025</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


