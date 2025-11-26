import { motion } from 'framer-motion';
import { Card } from '../ui';
import { formatCurrency, formatPercent } from '../../data/dummyData';

const NoteDetails = ({ note }) => {
  const details = [
    { label: 'Property', value: note.address },
    { label: 'Property Type', value: note.propertyType },
    { label: 'Original Balance', value: formatCurrency(note.originalBalance) },
    { label: 'Current UPB', value: formatCurrency(note.currentUPB) },
    { label: 'Interest Rate', value: `${note.interestRate}%` },
    { label: 'Loan Type', value: note.loanType },
    { label: 'Origination Date', value: note.originationDate },
    { 
      label: 'Remaining Term', 
      value: note.remainingTerm 
        ? `${note.remainingTerm.years} years, ${note.remainingTerm.months} months`
        : `${note.remainingPayments} payments`
    },
    { 
      label: 'Payment History', 
      value: note.paymentHistory 
        ? `${note.paymentHistory.onTime} of ${note.paymentHistory.total} on-time (${note.paymentHistory.rating})`
        : 'N/A'
    },
    { 
      label: 'Asking Price', 
      value: `${formatCurrency(note.askingPrice)} (${note.askingPricePercent}% of UPB)` 
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
          Note Overview
        </h2>

        <div className="space-y-3 sm:space-y-4">
          {details.map((detail, index) => (
            <div 
              key={detail.label}
              className="flex justify-between items-start gap-3 py-2 border-b border-slate-100 dark:border-navy-800 last:border-0"
            >
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex-shrink-0">
                {detail.label}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-white text-right break-words min-w-0">
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
};

export default NoteDetails;


