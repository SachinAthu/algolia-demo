import { NextResponse } from "next/server"
import { firebaseAdminDb } from "@/lib/firebase-admin"
import salesData from "@/lib/data/sales.json"
import customersData from "@/lib/data/customers.json"
import itemsData from "@/lib/data/items.json"

export async function POST() {
  try {
    // Check if collections already exist by querying for at least one document
    const [customersSnapshot, itemsSnapshot, salesSnapshot] = await Promise.all(
      [
        firebaseAdminDb.collection("customers").limit(1).get(),
        firebaseAdminDb.collection("items").limit(1).get(),
        firebaseAdminDb.collection("sales").limit(1).get(),
      ]
    )

    const customersExist = !customersSnapshot.empty
    const itemsExist = !itemsSnapshot.empty
    const salesExist = !salesSnapshot.empty

    // If all collections exist, return early
    if (customersExist && itemsExist && salesExist) {
      return NextResponse.json({
        success: false,
        message: "All collections already exist. No data imported.",
        details: {
          customersExist,
          itemsExist,
          salesExist,
        },
      })
    }

    const batch = firebaseAdminDb.batch()
    let operationCount = 0

    // Import customers if collection doesn't exist
    if (!customersExist) {
      for (const customer of customersData) {
        const customerRef = firebaseAdminDb
          .collection("customers")
          .doc(customer.customerId)
        batch.set(customerRef, customer)
        operationCount++
      }
    }

    // Import items if collection doesn't exist
    if (!itemsExist) {
      for (const item of itemsData) {
        const itemRef = firebaseAdminDb.collection("items").doc(item.itemId)
        batch.set(itemRef, item)
        operationCount++
      }
    }

    // Import sales if collection doesn't exist
    if (!salesExist) {
      for (const sale of salesData) {
        const saleRef = firebaseAdminDb.collection("sales").doc(sale.id)

        batch.set(saleRef, {
          ...sale,
          invoiceNoSearch: sale.invoiceNo.replace(/-/g, ""),
          createdAt: new Date(sale.createdAt),
        })
        operationCount++
      }
    }

    // Commit the batch
    await batch.commit()

    return NextResponse.json({
      success: true,
      message: `Successfully imported ${operationCount} documents`,
      details: {
        customersImported: !customersExist,
        itemsImported: !itemsExist,
        salesImported: !salesExist,
        totalDocuments: operationCount,
      },
    })
  } catch (error) {
    console.error("Error importing data:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to import data",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
