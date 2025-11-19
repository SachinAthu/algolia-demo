"use client"

import { useSaleDetails } from "@/hooks/use-sale-details"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, convertDateToLocal } from "@/lib/utils"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

interface SaleDetailsRowProps {
  saleId: string
}

export function SaleDetailsRow({ saleId }: SaleDetailsRowProps) {
  const { data: sale, isLoading, error } = useSaleDetails(saleId)

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load sale details: {error.message}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  if (!sale) {
    return null
  }

  const { dateOnly, timeOnly } = convertDateToLocal(sale.createdAt)

  return (
    <div className="p-6 bg-muted/50 space-y-6">
      {/* Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Invoice Number
          </p>
          <p className="text-lg font-semibold">{sale.invoiceNo}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Customer ID
          </p>
          <p className="text-lg">{sale.customerId}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Payment Status
          </p>
          <Badge className="mt-1">{sale.paymentStatus}</Badge>
        </div>
      </div>

      {/* Description */}
      {sale.description && (
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Description
          </p>
          <p className="text-sm">{sale.description}</p>
        </div>
      )}

      {/* Items */}
      {sale.items && sale.items.length > 0 && (
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-3">
            Items ({sale.items.length})
          </p>
          <div className="space-y-2">
            {sale.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-background rounded-md border"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">Item ID: {item.itemId}</p>
                  <p className="text-xs text-muted-foreground">
                    Quantity: {item.quantity} × {formatCurrency(item.price)}
                  </p>
                </div>
                <p className="font-semibold">{formatCurrency(item.total)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pricing Summary */}
      <div className="space-y-2 border-t pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal:</span>
          <span>{formatCurrency(sale.total)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Discount:</span>
          <span className="text-destructive">
            -{formatCurrency(sale.discount)}
          </span>
        </div>
        <div className="flex justify-between text-lg font-bold border-t pt-2">
          <span>Final Price:</span>
          <span className="text-primary">{formatCurrency(sale.finalPrice)}</span>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4 text-sm">
        <div>
          <p className="text-muted-foreground">Created By</p>
          <p className="font-medium">{sale.createdBy}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Created At</p>
          <p className="font-medium">
            {dateOnly} <span className="text-muted-foreground">{timeOnly}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
