import { searchClient, SALES_INDEX_NAME } from "./algolia-client"
import type {
  SaleSearchParams,
  SaleSearchFilters,
  SaleSortOption,
  SaleType,
  FilterOptionType,
} from "./types"

export type SearchResponse = {
  hits: SaleType[]
  nbHits: number
  page: number
  nbPages: number
  hitsPerPage: number
}

/**
 * Build Algolia filter string from structured filters
 */
function buildFilterString(filters?: SaleSearchFilters): string {
  if (!filters) return ""

  const filterParts: string[] = []

  // Payment status filter (OR condition)
  if (filters.paymentStatus && filters.paymentStatus.length > 0) {
    const statusFilters = filters.paymentStatus
      .map((status) => `paymentStatus:${status}`)
      .join(" OR ")
    filterParts.push(`(${statusFilters})`)
  }

  // Created by filter (OR condition)
  if (filters.createdBy && filters.createdBy.length > 0) {
    const createdByFilters = filters.createdBy
      .map((user) => `createdBy:"${user}"`)
      .join(" OR ")
    filterParts.push(`(${createdByFilters})`)
  }

  // Date range filter (numeric range)
  if (filters.dateRange) {
    const fromTimestamp = filters.dateRange.from.getTime()
    const toTimestamp = filters.dateRange.to.getTime()
    filterParts.push(`createdAt:${fromTimestamp} TO ${toTimestamp}`)
    // console.log("Date range filter:", {
    //   from: filters.dateRange.from,
    //   to: filters.dateRange.to,
    //   fromTimestamp,
    //   toTimestamp,
    //   filterString: `createdAt:${fromTimestamp} TO ${toTimestamp}`,
    //   humanReadableFrom: new Date(fromTimestamp).toISOString(),
    //   humanReadableTo: new Date(toTimestamp).toISOString(),
    // })
  }

  // Price range filter (numeric range)
  if (filters.priceRange) {
    const min = filters.priceRange.min
    const max = filters.priceRange.max

    if (min !== undefined && max !== undefined) {
      filterParts.push(`finalPrice:${min} TO ${max}`)
    } else if (min !== undefined) {
      filterParts.push(`finalPrice >= ${min}`)
    } else if (max !== undefined) {
      filterParts.push(`finalPrice <= ${max}`)
    }
  }

  // Join all filters with AND
  return filterParts.join(" AND ")
}

/**
 * Build Algolia sort/ranking string from sort option
 */
function buildSortString(sort?: SaleSortOption): string {
  if (!sort) return "createdAt_desc"

  const sortMap: Record<SaleSortOption, string> = {
    createdAt_desc: "createdAt_desc",
    createdAt_asc: "createdAt_asc",
    finalPrice_desc: "finalPrice_desc",
    finalPrice_asc: "finalPrice_asc",
  }

  return sortMap[sort] || "createdAt_desc"
}

/**
 * Search sales using Algolia
 */
export async function searchSales(
  params: SaleSearchParams = {}
): Promise<SearchResponse> {
  const {
    query = "",
    filters,
    sort = "createdAt_desc",
    page = 0,
    hitsPerPage = 10,
  } = params

  try {
    const filterString = buildFilterString(filters)
    const indexName = sort
      ? `${SALES_INDEX_NAME}_${buildSortString(sort)}`
      : SALES_INDEX_NAME

    const { results } = await searchClient.search({
      requests: [
        {
          indexName,
          query,
          filters: filterString,
          page,
          hitsPerPage,
          attributesToRetrieve: [
            "objectID",
            "invoiceNo",
            "customerId",
            "discount",
            "total",
            "finalPrice",
            "paymentStatus",
            "createdAt",
            "createdBy",
          ],
        },
      ],
    })

    const firstResult = results[0]

    // Type guard to ensure we have a search result
    if (!("hits" in firstResult)) {
      throw new Error("Unexpected search result format")
    }

    // Transform Algolia results to our SaleType format
    const hits: SaleType[] = firstResult.hits.map((hit: any) => ({
      id: hit.objectID,
      invoiceNo: hit.invoiceNo,
      invoiceNoSearch: hit.invoiceNoSearch,
      customerId: hit.customerId,
      description: hit.description || "",
      items: hit.items || [],
      discount: hit.discount || 0,
      total: hit.total || 0,
      finalPrice: hit.finalPrice || 0,
      paymentStatus: hit.paymentStatus || "pending",
      createdAt: new Date(hit.createdAt), // Convert timestamp to Date
      createdBy: hit.createdBy,
    }))

    return {
      hits,
      nbHits: firstResult.nbHits ?? 0,
      page: firstResult.page ?? 0,
      nbPages: firstResult.nbPages ?? 0,
      hitsPerPage: firstResult.hitsPerPage ?? 10,
    }
  } catch (error) {
    console.error("Error searching sales:", error)
    throw error
  }
}

/**
 * Get unique values for filter options
 */
export async function getFilterOptions(): Promise<{
  paymentStatuses: FilterOptionType[]
  createdByUsers: FilterOptionType[]
}> {
  try {
    // Get facets from Algolia
    const { results } = await searchClient.search({
      requests: [
        {
          indexName: SALES_INDEX_NAME,
          query: "",
          facets: ["paymentStatus", "createdBy"],
          hitsPerPage: 0, // We only need facets, not hits
        },
      ],
    })

    console.log("facets", results)

    const firstResult = results[0]

    // Type guard to ensure we have a search result with facets
    if (!("facets" in firstResult)) {
      return {
        paymentStatuses: [],
        createdByUsers: [],
      }
    }

    let paymentStatuses: FilterOptionType[] = []
    let createdByUsers: FilterOptionType[] = []

    if (firstResult.facets?.paymentStatus) {
      Object.keys(firstResult.facets.paymentStatus).forEach((status) => {
        paymentStatuses.push({
          value: status,
          label: status,
          count: firstResult.facets?.paymentStatus[status] ?? 0,
        })
      })
    }
    if (firstResult.facets?.createdBy) {
      Object.keys(firstResult.facets.createdBy).forEach((user) => {
        createdByUsers.push({
          value: user,
          label: user,
          count: firstResult.facets?.createdBy[user] ?? 0,
        })
      })
    }

    return {
      paymentStatuses,
      createdByUsers,
    }
  } catch (error) {
    console.error("Error getting filter options:", error)
    return {
      paymentStatuses: [],
      createdByUsers: [],
    }
  }
}
