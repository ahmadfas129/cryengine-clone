import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'premium';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
    fullWidth?: boolean;
}

export default function Button({
    variant = 'primary',
    size = 'md',
    children,
    fullWidth = false,
    className = '',
    ...props
}: ButtonProps) {
    const classes = [
        'button',
        `button-${variant}`,
        `button-${size}`,
        fullWidth ? 'button-full' : '',
        className,
    ].filter(Boolean).join(' ');

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}
