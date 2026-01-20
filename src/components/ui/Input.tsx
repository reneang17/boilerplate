import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  id?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, id, className, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const hasError = !!error;
    const displayText = error || helperText;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            {label}
            {props.required && (
              <span className="text-red-500 ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "block w-full rounded-md border shadow-sm transition-colors",
            "px-3 py-2 text-sm",
            "focus:outline-none focus:ring-2 focus:ring-offset-2",
            "disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed",
            "dark:bg-gray-800 dark:text-gray-100",
            hasError
              ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:border-red-600"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600",
            className
          )}
          aria-invalid={hasError}
          aria-describedby={displayText ? `${inputId}-description` : undefined}
          {...props}
        />
        {displayText && (
          <p
            id={`${inputId}-description`}
            className={cn(
              "mt-1 text-sm",
              hasError
                ? "text-red-600 dark:text-red-400"
                : "text-gray-500 dark:text-gray-400"
            )}
            role={hasError ? "alert" : undefined}
          >
            {displayText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
