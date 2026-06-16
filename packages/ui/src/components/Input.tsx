import { forwardRef } from "react";
import { cn } from "../lib/cn";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  error?: string;
  hint?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, prefix, suffix, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-silver">
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex items-center gap-2 h-9 px-3 rounded-md bg-surface backdrop-blur-md backdrop-saturate-200 border transition-colors",
            error ? "border-red-400" : "border-border focus-within:border-silver/30",
          )}
        >
          {prefix && <span className="text-muted shrink-0 text-sm">{prefix}</span>}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "flex-1 min-w-0 bg-transparent text-sm text-text placeholder:text-muted outline-none",
              className
            )}
            {...props}
          />
          {suffix && <span className="text-muted shrink-0 text-sm">{suffix}</span>}
        </div>
        {(error || hint) && (
          <p className={cn("text-xs", error ? "text-red-600" : "text-muted")}>{error ?? hint}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
