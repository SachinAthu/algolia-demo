"use client"

import { useEffect, useState } from "react"
import { Search, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "../ui/button"

interface SearchBarProps {
  initialValue: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({
  initialValue,
  onChange,
  placeholder,
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, 500)

    return () => clearTimeout(timeout)
  }, [value])

  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder || "Search..."}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="px-10"
      />
      {value && (
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground absolute top-1/2 right-1 -translate-y-1/2"
          onClick={() => setValue("")}
        >
          <X />
        </Button>
      )}
    </div>
  )
}
