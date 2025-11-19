"use client"

import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SaleType, PaymentStatusType } from "@/lib/types"
import { convertDateToLocal, formatCurrency } from "@/lib/utils"
import { CustomerName } from "./customer-name"

const PAYMENT_STATUS_CONFIG: Record<
  PaymentStatusType,
  {
    label: string
    variant: "default" | "secondary" | "destructive" | "outline"
  }
> = {
  pending: { label: "Pending", variant: "outline" },
  fully_paid: { label: "Fully Paid", variant: "default" },
  partially_paid: { label: "Partially Paid", variant: "secondary" },
  cancelled: { label: "Cancelled", variant: "destructive" },
}

/**
 * Column factory to create table columns with actions
 */
export const createColumns = (
  onEdit?: (sale: SaleType) => void,
  onDelete?: (sale: SaleType) => void
): ColumnDef<SaleType>[] => [
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const sale = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onEdit?.(sale)}
              className="cursor-pointer"
            >
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete?.(sale)}
              className="cursor-pointer text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
  {
    accessorKey: "invoiceNo",
    header: "Invoice No",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("invoiceNo")}</div>
    ),
  },
  {
    accessorKey: "customerId",
    header: "Customer",
    cell: ({ row }) => {
      const customerId = row.getValue("customerId") as string
      return <CustomerName customerId={customerId} />
    },
  },
  {
    accessorKey: "paymentStatus",
    header: "Payment Status",
    cell: ({ row }) => {
      const status = row.getValue("paymentStatus") as PaymentStatusType
      const config = PAYMENT_STATUS_CONFIG[status]
      return <Badge variant={config.variant}>{config.label}</Badge>
    },
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => {
      const amount = row.getValue("total") as number
      return <div>{formatCurrency(amount)}</div>
    },
  },
  {
    accessorKey: "discount",
    header: "Discount",
    cell: ({ row }) => {
      const discount = row.getValue("discount") as number
      return <div>{formatCurrency(discount)}</div>
    },
  },
  {
    accessorKey: "finalPrice",
    header: "Final Price",
    cell: ({ row }) => {
      const amount = row.getValue("finalPrice") as number
      return (
        <div className="font-semibold text-primary">
          {formatCurrency(amount)}
        </div>
      )
    },
  },
  {
    accessorKey: "createdBy",
    header: "Created By",
    cell: ({ row }) => <div>{row.getValue("createdBy")}</div>,
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = row.getValue("createdAt") as Date
      const { dateOnly, timeOnly } = convertDateToLocal(date)
      return (
        <div className="text-sm">
          {dateOnly}
          <div className="text-xs text-muted-foreground">{timeOnly}</div>
        </div>
      )
    },
  },
]

// Default columns without actions (for backward compatibility)
export const columns = createColumns()
