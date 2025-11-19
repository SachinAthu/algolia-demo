import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatInTimeZone } from "date-fns-tz"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format currency value
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "LKR",
  }).format(value)
}

/**
 * Format date to local format
 */
export function convertDateToLocal(date: string | Date) {
  if (!date) return { fullDate: date, dateOnly: "", timeOnly: "" }

  try {
    const fullDate = formatInTimeZone(
      new Date(date),
      "Asia/Colombo",
      "yyyy-LL-dd hh:mm a"
    )
    // 56685-08-13 11:30:00 PM
    const segs = fullDate.split(" ")
    const dateOnly = segs[0]
    const timeOnly = segs[1] + " " + segs[2]

    return {
      fullDate,
      dateOnly,
      timeOnly,
    }
  } catch (_) {
    return {
      fullDate: date,
      dateOnly: "",
      timeOnly: "",
    }
  }
}

export function toHumanReadable(str: string): string {
  if (!str) return ""

  return (
    str
      // Insert space before uppercase letters (for camelCase)
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      // Replace underscores and hyphens with spaces
      .replace(/[_-]/g, " ")
      // Trim and capitalize each word
      .replace(
        /\w\S*/g,
        (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
  )
}
