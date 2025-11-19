"use client"

import { useState } from "react"
import { X, Download } from "lucide-react"
import { DateRange } from "react-day-picker"
import { useSalesSearch, useFilterOptions } from "@/hooks/use-sales-search"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SearchBar } from "@/components/sales/search-bar"
import { PaymentStatusFilter } from "@/components/sales/payment-status-filter"
import { CreatedByFilter } from "@/components/sales/created-by-filter"
import { DateRangeFilter } from "@/components/sales/date-range-filter"
import { PriceRangeFilter } from "@/components/sales/price-range-filter"
import type { PriceRange } from "@/components/sales/price-range-filter"
import { SortSelect } from "@/components/sales/sort-select"
import { DataTable } from "@/components/sales/data-table"
import { createColumns } from "@/components/sales/columns"
import { SaleDetailsRow } from "@/components/sales/sale-details-row"
import type { PaymentStatusType, SaleSortOption, SaleType } from "@/lib/types"
import { toast } from "sonner"

export default function SalesPage() {
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("")
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatusType[]>([])
  const [createdBy, setCreatedBy] = useState<string[]>([])
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
  const [priceRange, setPriceRange] = useState<PriceRange | undefined>(undefined)
  const [sortBy, setSortBy] = useState<SaleSortOption>("createdAt_desc")

  // Pagination state
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)

  // Debounce search query to avoid too many API calls
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 300)

  // Fetch filter options (payment statuses and users)
  const { data: filterOptions } = useFilterOptions()

  // Build search params
  const searchParams = {
    query: debouncedSearchQuery,
    filters: {
      paymentStatus: paymentStatus.length > 0 ? paymentStatus : undefined,
      createdBy: createdBy.length > 0 ? createdBy : undefined,
      dateRange:
        dateRange?.from && dateRange?.to
          ? {
              from: dateRange.from,
              to: dateRange.to,
            }
          : undefined,
      priceRange:
        priceRange?.min !== undefined || priceRange?.max !== undefined
          ? priceRange
          : undefined,
    },
    sort: sortBy,
    page,
    hitsPerPage: pageSize,
  }

  // Fetch sales data
  const { data, isLoading, error } = useSalesSearch(searchParams)

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("")
    setPaymentStatus([])
    setCreatedBy([])
    setDateRange(undefined)
    setPriceRange(undefined)
    setSortBy("createdAt_desc")
    setPage(0)
  }

  // Check if any filters are active
  const hasActiveFilters =
    searchQuery ||
    paymentStatus.length > 0 ||
    createdBy.length > 0 ||
    dateRange?.from ||
    priceRange?.min !== undefined ||
    priceRange?.max !== undefined

  // Export to CSV
  const exportToCSV = () => {
    if (!data?.hits || data.hits.length === 0) {
      toast.error("No data to export")
      return
    }

    try {
      // CSV headers
      const headers = [
        "Invoice No",
        "Customer ID",
        "Payment Status",
        "Total",
        "Discount",
        "Final Price",
        "Created By",
        "Created At",
      ]

      // CSV rows
      const rows = data.hits.map((sale) => [
        sale.invoiceNo,
        sale.customerId,
        sale.paymentStatus,
        sale.total.toString(),
        sale.discount.toString(),
        sale.finalPrice.toString(),
        sale.createdBy,
        sale.createdAt.toISOString(),
      ])

      // Combine headers and rows
      const csvContent = [
        headers.join(","),
        ...rows.map((row) => row.join(",")),
      ].join("\n")

      // Create and download file
      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `sales-export-${
        new Date().toISOString().split("T")[0]
      }.csv`
      link.click()
      window.URL.revokeObjectURL(url)

      toast.success("Data exported successfully")
    } catch (error) {
      console.error("Error exporting to CSV:", error)
      toast.error("Failed to export data")
    }
  }

  // Show error if search fails
  if (error) {
    toast.error(
      "Failed to load sales data. Please check your Algolia configuration."
    )
  }

  // Handle edit action
  const handleEdit = (sale: SaleType) => {
    // TODO: Implement edit functionality
    toast.info(`Edit sale: ${sale.invoiceNo}`)
    console.log("Edit sale:", sale)
  }

  // Handle delete action
  const handleDelete = (sale: SaleType) => {
    // TODO: Implement delete functionality
    toast.error(`Delete sale: ${sale.invoiceNo}`)
    console.log("Delete sale:", sale)
  }

  // Create columns with action handlers
  const columns = createColumns(handleEdit, handleDelete)

  return (
    <div className="container mx-auto py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Records</h1>
          <p className="text-muted-foreground">
            Search, filter, and manage your sales data
          </p>
        </div>
        <Button onClick={exportToCSV} variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export to CSV
        </Button>
      </div>

      <Separator />

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <SearchBar initialValue={searchQuery} onChange={setSearchQuery} />

          {/* Filters Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Payment Status Filter */}
            <PaymentStatusFilter
              value={paymentStatus}
              onChange={setPaymentStatus}
              options={
                filterOptions?.paymentStatuses || [
                  { label: "Pending", value: "pending" },
                  { label: "Fully Paid", value: "fully_paid" },
                  { label: "Partially Paid", value: "partially_paid" },
                  { label: "Cancelled", value: "cancelled" },
                ]
              }
            />

            {/* Created By Filter */}
            <CreatedByFilter
              value={createdBy}
              onChange={setCreatedBy}
              options={filterOptions?.createdByUsers || []}
            />

            {/* Date Range Filter */}
            <DateRangeFilter value={dateRange} onChange={setDateRange} />

            {/* Price Range Filter */}
            <PriceRangeFilter value={priceRange} onChange={setPriceRange} />

            {/* Sort By */}
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="gap-2"
              >
                <X className="h-4 w-4" />
                Clear all filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Results</CardTitle>
            {data && (
              <span className="text-sm text-muted-foreground">
                {data.nbHits} total records
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={data?.hits || []}
            pageIndex={page}
            pageSize={pageSize}
            totalPages={data?.nbPages || 0}
            totalResults={data?.nbHits || 0}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            isLoading={isLoading}
            getRowId={(row) => row.id}
            renderExpandedRow={(row) => (
              <SaleDetailsRow saleId={row.original.id} />
            )}
          />
        </CardContent>
      </Card>
    </div>
  )
}
