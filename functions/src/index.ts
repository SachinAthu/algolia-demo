/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// Import v2 functions specifically
import { https, setGlobalOptions, logger } from "firebase-functions/v2"

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 })

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

/**
 * Firebase Functions V2 Transform Function for Algolia Extension.
 *
 * This function intercepts the document payload sent by the Algolia extension,
 * converts the Firestore Timestamp field (`createdAt`) to a numerical Unix
 * timestamp (milliseconds), and returns the transformed document for indexing.
 */
// Replace 'us-central1' with the region where your Algolia extension is deployed.
const REGION = "us-central1"

export const transformSalesPayload = https.onCall(
  { region: REGION },
  async (request: https.CallableRequest) => {
    // The Algolia extension sends a POST request
    if (
      request.rawRequest.method !== "POST" ||
      !request.rawRequest.body ||
      !request.data
    ) {
      logger.error("Invalid request method or missing payload data.")
      throw new https.HttpsError("invalid-argument", "Invalid request")
    }

    try {
      // 1. Extract the actual data payload from the extension's request body
      const payload = request.data

      // 2. Access the Firestore Timestamp object and convert it to milliseconds
      // Note: The structure { seconds: number, nanoseconds: number } is expected.
      const timestamp = payload.createdAt

      logger.log("Payload", payload)

      let convertedTimestamp = 0
      if (timestamp && typeof timestamp.seconds === "number") {
        // Convert seconds to milliseconds and add nanoseconds (converted to ms)
        convertedTimestamp =
          timestamp.seconds * 1000 + Math.round(timestamp.nanoseconds / 1000000)
      } else {
        // Log if the expected timestamp format is missing for better debugging
        logger.warn(
          "createdAt field is missing or not in {seconds, nanoseconds} format.",
          { objectID: payload.objectID }
        )
      }

      // 3. Create the transformed document
      const transformedDocument = {
        // **objectID is required** - The extension usually provides this from the document ID
        objectID: payload.objectID,

        // Copy all other fields you need to index (the spread operator does this)
        ...payload,

        // **Overwrite the date field with the numerical Unix timestamp**
        createdAt: convertedTimestamp,
      }

      // 4. The returned object MUST be wrapped within a "result" property
      // V2 functions use 'response' (lowercase) instead of 'res'
      return { result: transformedDocument }
    } catch (error: any) {
      logger.error("Error transforming payload:", error, { stack: error.stack })
      throw new https.HttpsError("internal", "Error transforming payload")
    }
  }
)
