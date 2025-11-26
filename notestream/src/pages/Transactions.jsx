import { motion } from 'framer-motion';
import { ArrowDownCircle, ArrowUpCircle, RefreshCw, Search, Filter, Download } from 'lucide-react';
import { DashboardHeader } from '../components/dashboard';
import { Card, Button, Input } from '../components/ui';
import { formatCurrency, formatDate } from '../data/dummyData';

const transactions = [
  { id: 1, date: '2024-11-15', type: 'distribution', description: 'Monthly income distribution', amount: 178.43, status: 'completed' },
  { id: 2, date: '2024-11-01', type: 'deposit', description: 'Deposit to Premium tier', amount: 2500.00, status: 'completed' },
  { id: 3, date: '2024-10-15', type: 'distribution', description: 'Monthly income distribution', amount: 165.93, status: 'completed' },
  { id: 4, date: '2024-10-01', type: 'transfer', description: 'Transfer: Flexible → Standard', amount: 5000.00, status: 'completed' },
  { id: 5, date: '2024-09-15', type: 'distribution', description: 'Monthly income distribution', amount: 152.08, status: 'completed' },
  { id: 6, date: '2024-09-01', type: 'deposit', description: 'Deposit to Standard tier', amount: 3000.00, status: 'completed' },
  { id: 7, date: '2024-08-15', type: 'distribution', description: 'Monthly income distribution', amount: 145.83, status: 'completed' },
  { id: 8, date: '2024-08-01', type: 'deposit', description: 'Initial deposit', amount: 15000.00, status: 'completed' },
];

const typeConfig = {
  distribution: { icon: ArrowDownCircle, color: 'text-success', bg: 'bg-success/10', label: 'Distribution' },
  deposit: { icon: ArrowUpCircle, color: 'text-amber-500', bg: 'bg-amber-500/10', label: 'Deposit' },
  transfer: { icon: RefreshCw, color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Transfer' },
};

const Transactions = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                Transactions
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                View your complete transaction history
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>

          {/* Filters */}
          <Card className="mb-6" hover={false}>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 focus:border-amber-500 outline-none text-sm"
                />
              </div>
              <div className="flex gap-2">
                <select className="px-4 py-2 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm text-slate-600 dark:text-slate-400">
                  <option>All Types</option>
                  <option>Distributions</option>
                  <option>Deposits</option>
                  <option>Transfers</option>
                </select>
                <select className="px-4 py-2 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm text-slate-600 dark:text-slate-400">
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>This year</option>
                  <option>All time</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Transactions Table */}
          <Card hover={false} padding={false}>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-navy-800">
                      <th className="text-left py-4 px-4 sm:px-6 text-sm font-medium text-slate-500 dark:text-slate-400">Date</th>
                      <th className="text-left py-4 px-4 sm:px-6 text-sm font-medium text-slate-500 dark:text-slate-400">Type</th>
                      <th className="text-left py-4 px-4 sm:px-6 text-sm font-medium text-slate-500 dark:text-slate-400">Description</th>
                      <th className="text-right py-4 px-4 sm:px-6 text-sm font-medium text-slate-500 dark:text-slate-400">Amount</th>
                      <th className="text-right py-4 px-4 sm:px-6 text-sm font-medium text-slate-500 dark:text-slate-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, index) => {
                      const config = typeConfig[tx.type];
                      const Icon = config.icon;
                      
                      return (
                        <motion.tr
                          key={tx.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-slate-100 dark:border-navy-800/50 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors"
                        >
                          <td className="py-4 px-4 sm:px-6 text-sm font-mono text-slate-600 dark:text-slate-400">
                            {formatDate(tx.date)}
                          </td>
                          <td className="py-4 px-4 sm:px-6">
                            <div className="flex items-center gap-2">
                              <div className={`p-1.5 rounded-lg ${config.bg}`}>
                                <Icon className={`w-4 h-4 ${config.color}`} />
                              </div>
                              <span className="text-sm font-medium text-slate-800 dark:text-white">
                                {config.label}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-sm text-slate-600 dark:text-slate-400">
                            {tx.description}
                          </td>
                          <td className={`py-4 px-4 sm:px-6 text-sm font-mono font-semibold text-right ${
                            tx.type === 'distribution' ? 'text-success' : 'text-slate-800 dark:text-white'
                          }`}>
                            {tx.type === 'distribution' ? '+' : ''}{formatCurrency(tx.amount)}
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-right">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                              Completed
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-navy-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing 1-8 of 8 transactions
              </p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-400 cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-1.5 text-sm rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-400 cursor-not-allowed">
                  Next
                </button>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default Transactions;


