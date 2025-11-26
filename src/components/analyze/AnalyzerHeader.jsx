import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Badge } from '../ui';

const AnalyzerHeader = () => {
  return (
    <div className="mb-8">
      <Link 
        to="/dashboard" 
        className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-amber-500 transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            AI Note Analyzer
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Evaluate mortgage notes for portfolio acquisition
          </p>
        </div>
        <Badge variant="warning" className="text-xs uppercase tracking-wide">
          Internal Tool Example
        </Badge>
      </div>
    </div>
  );
};

export default AnalyzerHeader;

