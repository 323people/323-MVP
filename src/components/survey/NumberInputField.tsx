"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";

interface NumberInputOptions {
  min: number;
  max: number;
  unit: string;
}

interface NumberInputFieldProps {
  options: NumberInputOptions;
  value: number | undefined;
  onChange: (value: number) => void;
}

export default function NumberInputField({
  options,
  value,
  onChange,
}: NumberInputFieldProps) {
  const [inputValue, setInputValue] = useState(value?.toString() ?? "");

  useEffect(() => {
    if (value !== undefined) {
      setInputValue(value.toString());
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setInputValue(raw);

    const num = parseFloat(raw);
    if (!isNaN(num) && num >= options.min && num <= options.max) {
      onChange(num);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-end gap-2">
        <Input
          type="number"
          inputMode="decimal"
          min={options.min}
          max={options.max}
          value={inputValue}
          onChange={handleChange}
          className="h-16 w-32 text-center text-3xl font-bold"
          placeholder="0"
        />
        <span className="pb-4 text-lg font-medium text-muted-foreground">
          {options.unit}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        {options.min}~{options.max}{options.unit} 범위로 입력해 주세요
      </p>
    </div>
  );
}
