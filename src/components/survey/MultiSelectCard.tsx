"use client";

import { cn } from "@/lib/utils";

interface Option {
  label: string;
  value: string;
  icon?: string;
}

interface MultiSelectCardProps {
  options: Option[];
  value: string[] | undefined;
  onChange: (value: string[]) => void;
  maxSelect?: number;
}

export default function MultiSelectCard({
  options,
  value = [],
  onChange,
  maxSelect,
}: MultiSelectCardProps) {
  const handleToggle = (optionValue: string) => {
    // "없어요" 등 단독 선택 옵션 처리
    if (optionValue === "none") {
      onChange(value.includes("none") ? [] : ["none"]);
      return;
    }

    const filtered = value.filter((v) => v !== "none");

    if (filtered.includes(optionValue)) {
      onChange(filtered.filter((v) => v !== optionValue));
    } else {
      if (maxSelect && filtered.length >= maxSelect) return;
      onChange([...filtered, optionValue]);
    }
  };

  return (
    <div className="space-y-2">
      {maxSelect && (
        <p className="text-xs text-muted-foreground">
          최대 {maxSelect}개 선택 가능 ({value.length}/{maxSelect})
        </p>
      )}
      <div className="grid gap-3">
        {options.map((option) => {
          const isSelected = value.includes(option.value);
          const isDisabled =
            !isSelected &&
            maxSelect !== undefined &&
            value.filter((v) => v !== "none").length >= maxSelect &&
            option.value !== "none";

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleToggle(option.value)}
              disabled={isDisabled}
              className={cn(
                "flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all",
                isSelected
                  ? "border-primary bg-primary/5 text-foreground shadow-sm"
                  : "border-border bg-white text-muted-foreground hover:border-primary/40",
                isDisabled && "cursor-not-allowed opacity-40"
              )}
            >
              {option.icon && <span className="text-xl">{option.icon}</span>}
              <span className="flex-1">{option.label}</span>
              <div
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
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
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
