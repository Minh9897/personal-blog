import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLProps<HTMLElement> {
  background?: string;
  children: ReactNode;
}

export const Section: React.FC<SectionProps> = ({ className, children, background: _background, ...props }) => {
  void _background;
  return (
    <section
      className={cn("mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 md:px-8 md:py-16", className)}
      {...props}
    >
      {children}
    </section>
  );
};
