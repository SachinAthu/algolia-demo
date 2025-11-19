"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { cn, toHumanReadable } from "@/lib/utils"
import type { FilterOptionType, PaymentStatusType } from "@/lib/types"

interface PaymentStatusFilterProps {
  value: PaymentStatusType[]
  onChange: (value: PaymentStatusType[]) => void
  options: FilterOptionType[]
}

export function PaymentStatusFilter({
  value,
  onChange,
  options,
}: PaymentStatusFilterProps) {
  const [open, setOpen] = useState(false)

  const handleToggle = (status: PaymentStatusType) => {
    const newValue = value.includes(status)
      ? value.filter((v) => v !== status)
      : [...value, status]
    onChange(newValue)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          <span className="truncate">
            {value.length === 0
              ? "Payment Status"
              : value.length === 1
              ? toHumanReadable(value[0])
              : `${value.length} selected`}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search status..." />
          <CommandList>
            <CommandEmpty>No status found.</CommandEmpty>
            <CommandGroup>
              {options.map((status) => (
                <CommandItem
                  key={status.value}
                  onSelect={() =>
                    handleToggle(status.value as PaymentStatusType)
                  }
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    checked={value.includes(status.value as PaymentStatusType)}
                    onCheckedChange={() =>
                      handleToggle(status.value as PaymentStatusType)
                    }
                  />
                  <span className="flex-1">
                    {toHumanReadable(status.label)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {status.count}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
