import React, { type ReactNode } from 'react';

// Props shared by both components
interface LayoutProps {
  children: ReactNode;      // whatever is placed inside
  className?: string;       // extra styles you can add
}

// Container: centers content and adds side padding
export const Container: React.FC<LayoutProps> = ({
  children, className = ""
}) => (
  <div className={`max-w-9xl mx-auto px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

// Section: adds vertical spacing and a background colour
interface SectionProps extends LayoutProps {
  bg?: string;              // Tailwind background class, defaults to white
}

export const Section: React.FC<SectionProps> = ({
  children, className = "", bg = "bg-white"
}) => (
  <section className={`py-20 md:py-32 ${bg} ${className}`}>
    {children}
  </section>
);