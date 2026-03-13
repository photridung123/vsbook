import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded transition-all duration-fast focus:outline-none focus:ring-2 focus:ring-vscode-accent focus:ring-offset-2 focus:ring-offset-vscode-bg-primary disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-vscode-accent hover:bg-vscode-accent-hover active:bg-vscode-accent-pressed text-white shadow-sm',
    secondary:
      'bg-vscode-bg-tertiary hover:bg-vscode-bg-elevated border border-vscode-border text-vscode-text-primary',
    ghost: 'hover:bg-vscode-bg-hover text-vscode-text-primary',
    danger:
      'bg-vscode-error/10 hover:bg-vscode-error/20 border border-vscode-error/50 text-vscode-error',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm h-8',
    md: 'px-5 py-2.5 text-md h-10',
    lg: 'px-8 py-4 text-lg h-12',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      disabled={disabled || loading}
      onClick={props.onClick}
      type={props.type}
    >
      {loading ? <Loader className="w-4 h-4 animate-spin" /> : icon ? icon : null}
      {children}
    </motion.button>
  );
}
