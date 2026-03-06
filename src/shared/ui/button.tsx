import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'black' | 'danger';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center rounded-md px-4 py-2 font-medium transition-colors',
          'disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-[#22c55e] text-white hover:bg-[#16a34a]': variant === 'primary', // Green base from screenshot
            'border border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700': variant === 'outline',
            'bg-black text-white hover:bg-gray-800': variant === 'black',
            'bg-red-500 text-white hover:bg-red-600': variant === 'danger',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
