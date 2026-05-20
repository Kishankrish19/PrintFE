import { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'small' | 'regular';
  children: ReactNode;
};

export function Button({ variant = 'primary', size = 'regular', children, ...props }: Props) {
  return (
    <button className={`button button--${variant} button--${size}`} {...props}>
      {children}
    </button>
  );
}
