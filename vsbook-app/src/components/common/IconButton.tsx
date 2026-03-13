import { motion } from 'framer-motion';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  tooltip?: string;
  active?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function IconButton({
  icon,
  tooltip,
  active = false,
  size = 'md',
  className,
  disabled,
  ...props
}: IconButtonProps) {
  const sizeClasses = {
    sm: 'p-1.5 w-7 h-7',
    md: 'p-2 w-9 h-9',
    lg: 'p-2.5 w-11 h-11',
  };

  return (
    <motion.button
      whileHover={{ 
        scale: disabled ? 1 : 1.08, 
        backgroundColor: active ? undefined : '#2a2d2e' 
      }}
      whileTap={{ scale: disabled ? 1 : 0.92 }}
      transition={{ duration: 0.15 }}
      className={clsx(
        'rounded-md transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-vscode-accent focus:ring-offset-1 focus:ring-offset-vscode-bg-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center',
        active
          ? 'bg-vscode-accent text-white shadow-md'
          : 'text-vscode-text-secondary hover:text-vscode-text-bright hover:bg-vscode-bg-hover',
        sizeClasses[size],
        className
      )}
      disabled={disabled}
      title={tooltip}
      onClick={props.onClick}
      type={props.type}
    >
      {icon}
    </motion.button>
  );
}
