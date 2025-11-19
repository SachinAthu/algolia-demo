export type PaymentStatusType =
  | "pending"
  | "fully_paid"
  | "partially_paid"
  | "cancelled"

export const PAYMENT_STATUS: PaymentStatusType[] = [
  "pending",
  "fully_paid",
  "partially_paid",
  "cancelled",
]

export type ItemType = {
  id: string
  price: number
}

export type CustomerType = {
  id: string
  name: string
  email: string
}

export type SaleItemType = {
  itemId: string
  price: number
  quantity: number
  total: number
}

export type SaleType = {
  id: string
  invoiceNo: string
  invoiceNoSearch: string
  customerId: string
  description: string
  items: SaleItemType[]
  discount: number
  total: number
  finalPrice: number
  paymentStatus: PaymentStatusType
  createdAt: Date
  createdBy: string
}

// Algolia search types
export type PriceRange = {
  min?: number
  max?: number
}

export type SaleSearchFilters = {
  paymentStatus?: PaymentStatusType[]
  createdBy?: string[]
  dateRange?: {
    from: Date
    to: Date
  }
  priceRange?: PriceRange
}

export type SaleSortOption =
  | "createdAt_desc"
  | "createdAt_asc"
  | "finalPrice_desc"
  | "finalPrice_asc"

export type SaleSearchParams = {
  query?: string
  filters?: SaleSearchFilters
  sort?: SaleSortOption
  page?: number
  hitsPerPage?: number
}

export type FilterOptionType = {
  value: string
  label: string
  count?: number
}
