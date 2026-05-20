import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
  className?: string;
};

export function Skeleton({ children, className = '' }: Props) {
  return <div className={`skeleton ${className}`}>{children}</div>;
}
