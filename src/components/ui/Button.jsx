import { forwardRef } from 'react';

const variants = {
  primary: 'bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-navy-950 font-semibold',
  ghost: 'bg-transparent hover:bg-navy-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-400 font-medium',
  outline: 'bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-navy-950 font-semibold',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}, ref) => {
  return (
    <button
      ref={ref}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        inline-flex items-center justify-center gap-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;


