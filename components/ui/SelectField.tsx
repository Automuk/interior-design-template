"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

export function SelectField({
  id,
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  required = false,
  error,
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const labelId = `${baseId}-label`;
  const errorId = `${id}-error`;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const currentIdx = options.findIndex((o) => o.value === value);
        setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
        setOpen(true);
        return;
      }

      setHighlightedIndex((prev) => {
        if (e.key === "ArrowDown") {
          return (prev + 1) % options.length;
        }
        return (prev - 1 + options.length) % options.length;
      });
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setHighlightedIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      const option = options[highlightedIndex];
      if (option) {
        onChange(option.value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label id={labelId} htmlFor={id} className="block meta-label text-walnut mb-2">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>

      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        aria-activedescendant={
          open ? `${listboxId}-option-${highlightedIndex}` : undefined
        }
        onClick={() => {
          setOpen((prev) => {
            if (!prev) {
              const currentIdx = options.findIndex((o) => o.value === value);
              setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
            }
            return !prev;
          });
        }}
        onKeyDown={handleTriggerKeyDown}
        className="group flex w-full min-h-[48px] cursor-pointer items-center justify-between gap-4 border-b border-limestone bg-transparent py-3 text-left text-base transition-colors duration-300 hover:border-walnut focus:border-foreground focus:outline-none"
      >
        <span
          className={`min-w-0 truncate ${
            selectedOption ? "text-foreground" : "text-walnut/60"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 stroke-[1.25] text-walnut transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-foreground ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-0 right-0 z-30 mt-1 max-h-60 overflow-y-auto overscroll-contain border border-limestone bg-background py-1.5 shadow-sm"
            data-lenis-prevent
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isHighlighted = idx === highlightedIndex;

              return (
                <li
                  key={option.value}
                  id={`${listboxId}-option-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-sm transition-colors duration-200 hover:bg-surface/70 hover:text-foreground ${
                    isSelected
                      ? "bg-surface text-foreground font-medium"
                      : isHighlighted
                        ? "bg-surface/60 text-foreground"
                        : "text-walnut"
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 stroke-[1.5] text-foreground" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-walnut">
          {error}
        </p>
      )}
    </div>
  );
}
