"use client";

import { Check } from "lucide-react";

interface CheckboxFieldProps {
  id: string;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  error?: string;
}

export function CheckboxField({
  id,
  name,
  checked,
  onChange,
  label,
  error,
}: CheckboxFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="flex items-start gap-3.5">
        <input type="hidden" name={name} value={checked ? "true" : "false"} />
        <button
          id={id}
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onClick={() => onChange(!checked)}
          className={`relative mt-0.5 flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:-inset-3 hover:border-foreground [@media(hover:hover)]:hover:scale-105 active:scale-95 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:scale-100 ${
            checked
              ? "border-foreground bg-foreground text-background"
              : "border-walnut bg-transparent text-transparent hover:bg-surface/60"
          }`}
        >
          <Check className="h-3 w-3 stroke-[2]" aria-hidden="true" />
        </button>

        <label
          htmlFor={id}
          onClick={(e) => {
            e.preventDefault();
            onChange(!checked);
          }}
          className="cursor-pointer select-none text-xs leading-relaxed text-walnut"
        >
          {label}
        </label>
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-walnut">
          {error}
        </p>
      )}
    </div>
  );
}
