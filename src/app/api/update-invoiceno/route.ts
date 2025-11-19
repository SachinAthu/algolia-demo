import { NextResponse } from "next/server"
import { firebaseAdminDb } from "@/lib/firebase-admin"

export async function PUT() {
  try {
    // Check if collections already exist by querying for at least one document
    const salesSnapshot = await firebaseAdminDb.collection("sales").get()

    // If all collections exist, return early
    if (salesSnapshot.empty) {
      return NextResponse.json({
        success: false,
        message: "No documents found in sales collection. No data updated.",
      })
    }

    const batch = firebaseAdminDb.batch()
    let operationCount = 0

    // Update sales
    for (const doc of salesSnapshot.docs) {
      const data = doc.data()
      const saleRef = firebaseAdminDb.collection("sales").doc(doc.id)
      const match = data.invoiceNo.match(/-(\d+)$/)

      if (match && match[1]) {
        // The '+match[1]' converts the captured string ("099") into a number (99),
        // automatically removing the leading zero.
        batch.update(saleRef, {
          invoiceNoSearch: +match[1],
        })
      }

      operationCount++
    }

    // Commit the batch
    await batch.commit()

    return NextResponse.json({
      success: true,
      message: `Successfully updated ${operationCount} documents`,
    })
  } catch (error) {
    console.error("Error updating invoice no:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update invoice no",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
