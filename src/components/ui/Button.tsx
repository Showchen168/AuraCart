import React from 'react';
import { cn } from '@/lib/utils'; // We will create this utility

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
                    {
                        'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary',
                        'border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50': variant === 'outline',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';
