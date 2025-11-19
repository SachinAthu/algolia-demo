import { algoliasearch, SearchClient } from "algoliasearch"

// Validate environment variables
const appId = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID
const searchApiKey = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY

if (!appId || !searchApiKey) {
  throw new Error(
    "Missing Algolia environment variables. Please set NEXT_PUBLIC_ALGOLIA_APP_ID and NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY in .env.local"
  )
}

// Initialize Algolia client for client-side searches
export const searchClient: SearchClient = algoliasearch(appId, searchApiKey)

// Index name - should match the Firebase Algolia extension configuration
export const SALES_INDEX_NAME = "sales"
