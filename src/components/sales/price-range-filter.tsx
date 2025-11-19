"use client"

import { useState } from "react"
import { DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from "@/components/ui/label"

export type PriceRange = {
  min?: number
  max?: number
}

interface PriceRangeFilterProps {
  value: PriceRange | undefined
  onChange: (value: PriceRange | undefined) => void
}

export function PriceRangeFilter({ value, onChange }: PriceRangeFilterProps) {
  const [open, setOpen] = useState(false)
  const [minValue, setMinValue] = useState<string>(value?.min?.toString() || "")
  const [maxValue, setMaxValue] = useState<string>(value?.max?.toString() || "")
  const [error, setError] = useState<string>("")

  const handleApply = () => {
    const min = minValue ? parseFloat(minValue) : undefined
    const max = maxValue ? parseFloat(maxValue) : undefined

    // Validate that min is not greater than max
    if (min !== undefined && max !== undefined && min > max) {
      setError("Minimum price cannot be greater than maximum price")
      return
    }

    // Clear any previous errors
    setError("")

    if (min !== undefined || max !== undefined) {
      onChange({ min, max })
    } else {
      onChange(undefined)
    }
    setOpen(false)
  }

  const handleClear = () => {
    setMinValue("")
    setMaxValue("")
    setError("")
    onChange(undefined)
    setOpen(false)
  }

  const getDisplayText = () => {
    if (!value || (value.min === undefined && value.max === undefined)) {
      return "Price Range"
    }
    if (value.min !== undefined && value.max !== undefined) {
      return `${value.min} - ${value.max}`
    }
    if (value.min !== undefined) {
      return `≥ ${value.min}`
    }
    return `≤ ${value.max}`
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          <span className="truncate flex items-center gap-2">
            <span>LKR</span>
            {getDisplayText()}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Price Range</h4>
            <p className="text-xs text-muted-foreground">
              Filter by final price range
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="min-price" className="text-xs">
                Minimum Price
              </Label>
              <Input
                id="min-price"
                type="number"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={minValue}
                onChange={(e) => {
                  setMinValue(e.target.value)
                  setError("")
                }}
                className="h-8"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-price" className="text-xs">
                Maximum Price
              </Label>
              <Input
                id="max-price"
                type="number"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={maxValue}
                onChange={(e) => {
                  setMaxValue(e.target.value)
                  setError("")
                }}
                className="h-8"
              />
            </div>
          </div>

          {error && (
            <div className="text-xs text-destructive">
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="flex-1"
            >
              Clear
            </Button>
            <Button size="sm" onClick={handleApply} className="flex-1">
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
