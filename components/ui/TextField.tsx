import type { InputHTMLAttributes } from "react";

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
}

export function TextField({
  id,
  label,
  required = false,
  error,
  ...rest
}: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block meta-label text-walnut mb-2">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="w-full min-h-[48px] rounded-none border-b border-limestone bg-transparent py-3 text-base text-foreground placeholder:text-walnut/60 focus:border-foreground focus:outline-none"
        {...rest}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-walnut">
          {error}
        </p>
      )}
    </div>
  );
}
