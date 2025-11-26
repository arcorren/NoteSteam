const variants = {
  default: 'bg-amber-500',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
};

const ProgressBar = ({ 
  value, 
  max = 100, 
  variant = 'default',
  showLabel = false,
  label,
  size = 'md',
  className = '',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={`w-full ${className}`}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {label}
          </span>
          {showLabel && (
            <span className="text-sm font-mono-numbers text-slate-600 dark:text-slate-400">
              {value}{typeof max === 'number' && max !== 100 ? `/${max}` : '%'}
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden ${sizes[size]}`}>
        <div
          className={`${sizes[size]} ${variants[variant]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;


