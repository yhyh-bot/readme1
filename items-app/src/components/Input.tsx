import React from 'react';

// The props this input accepts, on top of all normal HTML input props
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;           // text shown above the input
  error?: string;           // error message (turns the input red)
  helperText?: string;      // small hint shown below the input
  icon?: React.ReactNode;   // optional icon shown inside the input
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  helperText, 
  icon, 
  className = "", 
  type = "text",            // defaults to a normal text input
  ...props                  // any other props (placeholder, value, etc.) are passed on
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {/* Label: only shown if one was given */}
      {label && (
        <label className="text-sm font-bold text-slate-700 ml-1">
          {label}
        </label>
      )}
      
      <div className="relative group">
        {/* Icon: sits inside the left of the input, turns purple when focused */}
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
            {icon}
          </div>
        )}
        
        {/* The input itself: extra left padding if there is an icon,
            red styling if there is an error, normal styling otherwise */}
        <input
          type={type}
          className={`
            w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none
            text-slate-900 placeholder:text-slate-400 font-medium
            ${icon ? 'pl-11' : 'pl-4'}
            ${error 
              ? 'border-rose-300 bg-rose-50 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10' 
              : 'border-slate-200 bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 shadow-sm'
            }
          `}
          {...props}
        />
      </div>

      {/* Message below: shows the error if there is one, otherwise the helper text */}
      {(error || helperText) && (
        <p className={`text-xs ml-1 font-medium ${error ? 'text-rose-500' : 'text-slate-400'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};