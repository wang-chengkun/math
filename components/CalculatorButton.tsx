import React from 'react';

interface CalculatorButtonProps {
  label?: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'accent' | 'danger' | 'secondary';
  className?: string;
  span?: number;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  label,
  icon,
  onClick,
  variant = 'default',
  className = '',
  span = 1,
}) => {
  const baseStyles = "h-16 sm:h-20 rounded-2xl text-xl sm:text-2xl font-medium transition-all duration-150 active:scale-95 flex items-center justify-center shadow-md select-none";
  
  const variants = {
    default: "bg-calculator-key text-calculator-text hover:bg-calculator-keyHover",
    accent: "bg-calculator-accent text-white hover:bg-calculator-accentHover shadow-blue-900/20",
    danger: "bg-calculator-danger/10 text-calculator-danger hover:bg-calculator-danger/20",
    secondary: "bg-slate-700 text-cyan-400 hover:bg-slate-600"
  };

  const spanClass = span === 2 ? 'col-span-2' : 'col-span-1';

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${spanClass} ${className}`}
      onClick={onClick}
      type="button"
    >
      {icon ? icon : label}
    </button>
  );
};

export default CalculatorButton;