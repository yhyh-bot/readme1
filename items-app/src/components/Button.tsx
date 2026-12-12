import React, { type ReactNode } from 'react';

// The four colour options a button can have
export type ButtonVariant = 'success' | 'info' | 'danger' | 'alert';

// The props (settings) this button accepts
interface ButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;      // the text or content inside the button
  onClick?: () => void;     // function to run when clicked
  className?: string;       // extra styles you can add
}

export const Button: React.FC<ButtonProps> = ({
  variant = "info",         // defaults to the purple "info" style
  children,
  onClick,
  className = ""
}) => {
  // Colours for each variant
  const variants: Record<ButtonVariant, string> = {
    success: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-100 ring-emerald-500/20",
    info: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 ring-indigo-500/20",
    danger: "bg-rose-500 hover:bg-rose-600 shadow-rose-100 ring-rose-500/20",
    alert: "bg-amber-500 hover:bg-amber-600 shadow-amber-100 ring-amber-500/20",
  };

  return (
    // Shared styles (rounded, bold, white text, shrinks when pressed, lifts on hover)
    // plus the colours for the chosen variant
    <button
      onClick={onClick}
      className={`
        px-6 py-3 rounded-2xl font-bold text-white transition-all duration-200
        active:scale-95 shadow-xl hover:-translate-y-1 focus:ring-4
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </button>
  );
};