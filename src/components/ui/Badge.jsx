const variants = {
  default: 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  amber: 'bg-amber-500/10 text-amber-500',
};

const Badge = ({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1
        px-2.5 py-1 
        text-xs font-medium 
        rounded-full
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;


