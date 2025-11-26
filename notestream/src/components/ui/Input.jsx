import { forwardRef } from 'react';

const Input = forwardRef(({ 
  label,
  error,
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`
          w-full px-4 py-3 rounded-lg
          bg-white dark:bg-navy-800 
          border border-slate-200 dark:border-navy-800 
          focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 
          outline-none transition-all
          text-slate-600 dark:text-white 
          placeholder:text-slate-400
          ${error ? 'border-error focus:border-error focus:ring-error/20' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-error">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;


