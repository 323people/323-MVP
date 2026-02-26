"use client";

import { cn } from "@/lib/utils";

interface Option {
  label: string;
  value: string;
  icon?: string;
}

interface SingleSelectCardProps {
  options: Option[];
  value: string | undefined;
  onChange: (value: string) => void;
}

export default function SingleSelectCard({
  options,
  value,
  onChange,
}: SingleSelectCardProps) {
  return (
    <div className="grid gap-3">
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all",
              isSelected
                ? "border-primary bg-primary/5 text-foreground shadow-sm"
                : "border-border bg-white text-muted-foreground hover:border-primary/40 hover:bg-primary/[0.02]"
            )}
          >
            {option.icon && <span className="text-xl">{option.icon}</span>}
            <span className="flex-1">{option.label}</span>
            <div
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                isSelected
                  ? "border-primary bg-primary"
                  : "border-muted-foreground/30"
              )}
            >
              {isSelected && (
                <svg
                  className="h-3 w-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
