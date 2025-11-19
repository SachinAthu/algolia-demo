import { useQuery } from "@tanstack/react-query"
import { doc, getDoc } from "firebase/firestore"
import { firebaseDB } from "@/lib/firebase-client"
import type { SaleType } from "@/lib/types"

/**
 * Hook to fetch full sale details from Firestore
 */
export function useSaleDetails(saleId: string | null) {
  return useQuery({
    queryKey: ["sale-details", saleId],
    queryFn: async () => {
      if (!saleId) {
        throw new Error("Sale ID is required")
      }

      const saleDocRef = doc(firebaseDB, "sales", saleId)
      const saleDoc = await getDoc(saleDocRef)

      if (!saleDoc.exists()) {
        throw new Error("Sale not found")
      }

      const data = saleDoc.data()

      // Convert Firestore timestamp to Date
      const timestamp = data?.createdAt
      let createdAt = new Date()
      if (timestamp && typeof timestamp.seconds === "number") {
        createdAt = new Date(
          timestamp.seconds * 1000 + Math.round(timestamp.nanoseconds / 1000000)
        )
      }

      return {
        id: saleDoc.id,
        ...data,
        createdAt,
      } as SaleType
    },
    enabled: !!saleId, // Only run query if saleId is provided
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
  })
}
