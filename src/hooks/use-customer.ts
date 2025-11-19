import { useQuery } from "@tanstack/react-query"
import { doc, getDoc } from "firebase/firestore"
import { firebaseDB } from "@/lib/firebase-client"

export type Customer = {
  customerId: string
  name: string
  email: string
}

/**
 * Fetch a single customer by ID from Firestore
 */
async function fetchCustomer(customerId: string): Promise<Customer> {
  const customerDoc = await getDoc(doc(firebaseDB, "customers", customerId))

  if (!customerDoc.exists()) {
    throw new Error(`Customer ${customerId} not found`)
  }

  const data = customerDoc.data()

  return {
    customerId: customerDoc.id,
    name: data.name || "Unknown Customer",
    email: data.email || "",
  }
}

/**
 * Hook to fetch customer data with React Query
 * Only fetches when enabled is true
 */
export function useCustomer(customerId: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["customer", customerId],
    queryFn: () => fetchCustomer(customerId),
    enabled, // Only fetch when enabled
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    gcTime: 1000 * 60 * 10, // Keep in cache for 10 minutes (formerly cacheTime)
    retry: 1, // Only retry once on failure
  })
}
