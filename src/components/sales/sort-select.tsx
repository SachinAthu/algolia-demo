"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SaleSortOption } from "@/lib/types";

interface SortSelectProps {
  value: SaleSortOption;
  onChange: (value: SaleSortOption) => void;
}

const SORT_OPTIONS: { value: SaleSortOption; label: string }[] = [
  { value: "createdAt_desc", label: "Date: Newest First" },
  { value: "createdAt_asc", label: "Date: Oldest First" },
  { value: "finalPrice_desc", label: "Price: Highest First" },
  { value: "finalPrice_asc", label: "Price: Lowest First" },
];

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full sm:w-[200px]">
        <SelectValue placeholder="Sort by..." />
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
