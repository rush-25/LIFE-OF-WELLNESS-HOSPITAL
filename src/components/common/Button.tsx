import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'navy' | 'emergency' | 'glass';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  navy: 'btn-navy',
  emergency: 'btn-emergency',
  glass: 'btn-glass',
};

export default function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button type="button" className={`${VARIANT_CLASSES[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
