"use client"

import { useState, useEffect } from "react"
import { useCustomer } from "@/hooks/use-customer"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface CustomerNameProps {
  customerId: string
}

export function CustomerName({ customerId }: CustomerNameProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Only fetch when user clicks (isExpanded = true)
  const { data: customer, isLoading, error } = useCustomer(customerId, isExpanded)

  // Show error toast when fetch fails
  useEffect(() => {
    if (error) {
      toast.error(`Failed to load customer: ${error.message}`)
    }
  }, [error])

  const handleClick = () => {
    setIsExpanded(!isExpanded)
  }

  if (isLoading) {
    return <Skeleton className="h-5 w-32" />
  }

  if (isExpanded && customer) {
    return (
      <div className="space-y-1">
        <div className="font-medium">{customer.name}</div>
        <Button
          variant="link"
          size="sm"
          className="h-auto p-0 text-xs text-muted-foreground"
          onClick={handleClick}
        >
          {customerId}
        </Button>
      </div>
    )
  }

  if (isExpanded && error) {
    return (
      <div className="space-y-1">
        <div className="text-sm text-destructive">Customer Not Found</div>
        <Button
          variant="link"
          size="sm"
          className="h-auto p-0 text-xs text-muted-foreground"
          onClick={handleClick}
        >
          {customerId}
        </Button>
      </div>
    )
  }

  return (
    <Button
      variant="link"
      size="sm"
      className="h-auto p-0 text-muted-foreground font-normal"
      onClick={handleClick}
    >
      {customerId}
    </Button>
  )
}
