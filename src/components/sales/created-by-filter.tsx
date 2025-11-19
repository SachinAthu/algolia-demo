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
import { cn } from "@/lib/utils"
import { FilterOptionType } from "@/lib/types"

interface CreatedByFilterProps {
  value: string[]
  onChange: (value: string[]) => void
  options: FilterOptionType[]
}

export function CreatedByFilter({
  value,
  onChange,
  options,
}: CreatedByFilterProps) {
  const [open, setOpen] = useState(false)

  const handleToggle = (user: string) => {
    const newValue = value.includes(user)
      ? value.filter((v) => v !== user)
      : [...value, user]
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
              ? "Created By"
              : value.length === 1
              ? value[0]
              : `${value.length} selected`}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search user..." />
          <CommandList>
            <CommandEmpty>No user found.</CommandEmpty>
            <CommandGroup>
              {options.map((user) => (
                <CommandItem
                  key={user.value}
                  onSelect={() => handleToggle(user.value)}
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    checked={value.includes(user.value)}
                    onCheckedChange={() => handleToggle(user.value)}
                  />
                  <span className="flex-1">{user.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {user.count}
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
