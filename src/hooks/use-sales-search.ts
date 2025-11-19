import { useQuery, UseQueryResult } from "@tanstack/react-query"
import {
  searchSales,
  getFilterOptions,
  SearchResponse,
} from "@/lib/algolia-utils"
import type { FilterOptionType, SaleSearchParams } from "@/lib/types"

/**
 * Hook for searching sales with Algolia
 * Uses React Query for caching and automatic refetching
 */
export function useSalesSearch(
  params: SaleSearchParams
): UseQueryResult<SearchResponse, Error> {
  return useQuery({
    queryKey: ["sales-search", params],
    queryFn: () => searchSales(params),
    staleTime: 1000 * 60, // Consider data fresh for 1 minute
  })
}

/**
 * Hook for getting filter options (payment statuses and created by users)
 * Cached separately since this data changes less frequently
 */
export function useFilterOptions(): UseQueryResult<
  {
    paymentStatuses: FilterOptionType[]
    createdByUsers: FilterOptionType[]
  },
  Error
> {
  return useQuery({
    queryKey: ["filter-options"],
    queryFn: () => getFilterOptions(),
    staleTime: 1000 * 60 * 5, // Consider fresh for 5 minutes
  })
}
