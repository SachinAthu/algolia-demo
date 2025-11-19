import { firebaseAdminDb } from "@/lib/firebase-admin"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const salesSnapshot = await firebaseAdminDb.collection("sales").get()

    if (salesSnapshot.empty) {
      return NextResponse.json({
        success: false,
        message: "No sales found",
      })
    }

    const salesData = salesSnapshot.docs.map((doc) => {
      const data = doc.data()

      const timestamp = data.createdAt
      let convertedTimestamp = 0
      if (timestamp && typeof timestamp.seconds === "number") {
        // Convert seconds to milliseconds and add nanoseconds (converted to ms)
        convertedTimestamp =
          timestamp.seconds * 1000 + Math.round(timestamp.nanoseconds / 1000000)
      } else {
        // Log if the expected timestamp format is missing for better debugging
        console.log(
          "createdAt field is missing or not in {seconds, nanoseconds} format.",
          { objectID: doc.id }
        )
      }

      // console.log(convertedTimestamp)

      return {
        id: doc.id,
        ...data,
        createdAt: convertedTimestamp,
      }
    })

    return NextResponse.json({
      success: true,
      message: "Successfully fetched sales",
      data: salesData,
    })
  } catch (error) {
    console.error("Error fetching sales:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch sales",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
