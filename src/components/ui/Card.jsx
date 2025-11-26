const Card = ({ 
  children, 
  className = '', 
  hover = true,
  padding = true,
  ...props 
}) => {
  return (
    <div
      className={`
        bg-white dark:bg-navy-900 
        rounded-lg 
        border border-slate-200 dark:border-navy-800 
        ${hover ? 'hover:shadow-lg hover:border-slate-300 dark:hover:border-navy-700' : ''}
        transition-all duration-200
        ${padding ? 'p-4 sm:p-6' : ''}
        overflow-hidden
        w-full
        min-w-0
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;


