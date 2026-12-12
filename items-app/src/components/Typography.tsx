import React, { type JSX, type ReactNode } from 'react';

// Heading sizes: 1 = biggest, 3 = smallest
type HeadingLevel = 1 | 2 | 3;

// Props shared by Heading and Text
interface TypographyProps {
  children: ReactNode;      // the text inside
  className?: string;       // extra styles you can add
}

interface HeadingProps extends TypographyProps {
  level?: HeadingLevel;     // which heading size to use
}

// Heading: shows an h1, h2 or h3 depending on the level
export const Heading: React.FC<HeadingProps> = ({
  level = 1, children, className = ""
}) => {
  // Styles for each heading level
  const styles: Record<HeadingLevel, string> = {
    1: "text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900",
    2: "text-3xl font-bold text-slate-800",
    3: "text-xl font-semibold text-slate-700",
  };

  // Builds the tag name from the level (level 2 becomes "h2")
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return <Tag className={`${styles[level]} ${className}`}>{children}</Tag>;
};

// Text: a normal paragraph
export const Text: React.FC<TypographyProps> = ({
  children, className = ""
}) => (
  <p className={`text-slate-600 leading-relaxed text-lg ${className}`}>
    {children}
  </p>
);