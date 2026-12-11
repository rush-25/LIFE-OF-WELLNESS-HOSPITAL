import React from 'react';

export default function Card({
  children,
  className = '',
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`${
        interactive
          ? 'card-interactive'
          : 'rounded-2xl border border-slate-200/80 bg-white shadow-sm'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
