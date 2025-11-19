import { firebaseAdminDb } from "@/lib/firebase-admin"
import { NextResponse } from "next/server"
import { PAYMENT_STATUS, SaleType } from "@/lib/types"

export async function PUT() {
  try {
    const collectionRef = firebaseAdminDb.collection("sales")
    const snapshot = await collectionRef.get()

    if (snapshot.empty) {
      return NextResponse.json(
        {
          success: true,
          message: `No documents found in sales collection.`,
          updatedCount: 0,
        },
        { status: 200 }
      )
    }

    const batch = firebaseAdminDb.batch()
    let updatedCount = 0

    snapshot.forEach((doc) => {
      const data = doc.data() as SaleType
      let paymentStatus = data.paymentStatus

      if (!paymentStatus) {
        // get random payment state
        paymentStatus =
          PAYMENT_STATUS[Math.floor(Math.random() * PAYMENT_STATUS.length)]

        batch.update(doc.ref, {
          paymentStatus,
        })
        updatedCount++
      }
    })

    if (updatedCount > 0) {
      await batch.commit()
    }

    // 3. Return Response
    return NextResponse.json(
      {
        success: true,
        message: `Operation completed on sales collection.`,
        updatedCount,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error updating sales:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update sales",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
