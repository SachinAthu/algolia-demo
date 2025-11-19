# Sales Data Table Application - Setup Guide

This application demonstrates a production-ready sales data table with Algolia search, filtering, sorting, and pagination capabilities.

## Prerequisites

- Node.js 18+ installed
- Firebase project with Firestore
- Algolia account
- Firebase Algolia Extension installed

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Firebase Configuration

### 2.1 Firebase Project Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Create the following collections:
   - `sales`
   - `customers`
   - `items`

### 2.2 Import Sample Data

The project includes sample data in JSON format. Import it using the API route:

```bash
# Start the development server
npm run dev

# Import data (POST request)
curl -X POST http://localhost:3000/api/import-data
```

## Step 3: Algolia Configuration

### 3.1 Create Algolia Account

1. Sign up at [Algolia](https://www.algolia.com/)
2. Create a new application
3. Get your credentials:
   - Application ID
   - Search-Only API Key
   - Admin API Key

### 3.2 Install Firebase Algolia Extension

1. Go to Firebase Console > Extensions
2. Install "Search with Algolia" extension
3. Configure the extension:
   - **Algolia Application ID**: Your Algolia app ID
   - **Algolia Admin API Key**: Your admin API key
   - **Collection Path**: `sales`
   - **Index Name**: `sales`
   - **Fields to Index**: `invoiceNo,customerId,description,paymentStatus,createdBy,total,finalPrice,discount,items,createdAt`

### 3.3 Configure Algolia Index Settings

In your Algolia dashboard, configure the `sales` index:

#### Searchable Attributes
```json
[
  "invoiceNo",
  "customerId",
  "description"
]
```

#### Attributes for Faceting
```json
[
  "paymentStatus",
  "createdBy"
]
```

#### Custom Ranking (optional)
```json
[
  "desc(createdAt)",
  "desc(finalPrice)"
]
```

#### Replica Indices (for sorting)
Create the following replica indices:
- `sales_createdAt_desc` - Sort by date (newest first)
- `sales_createdAt_asc` - Sort by date (oldest first)
- `sales_finalPrice_desc` - Sort by price (highest first)
- `sales_finalPrice_asc` - Sort by price (lowest first)

For each replica, configure:
- **Custom Ranking**: Match the replica name (e.g., `desc(createdAt)` for `sales_createdAt_desc`)

## Step 4: Environment Variables

Update `.env.local` with your credentials:

```env
# Website
NEXT_PUBLIC_WEBSITE_URL="http://localhost:3000"

# Algolia
NEXT_PUBLIC_ALGOLIA_APP_ID="your_algolia_app_id"
NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY="your_search_api_key"
ALGOLIA_ADMIN_API_KEY="your_admin_api_key"

# Firebase Client (Public)
NEXT_PUBLIC_FIREBASE_API_KEY="your_firebase_api_key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_project.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=""

# Firebase Admin (Server-side)
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## Step 5: Run the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit [http://localhost:3000/sales](http://localhost:3000/sales) to see the sales data table.

## Features

### Search
- Real-time search across invoice number, customer ID, and description
- Debounced input (300ms) to reduce API calls
- Powered by Algolia's typo-tolerance and relevance ranking

### Filters
- **Payment Status**: Multi-select filter (Pending, Fully Paid, Partially Paid, Cancelled)
- **Created By**: Multi-select user filter
- **Date Range**: Calendar picker with presets (Today, Last 7 days, Last 30 days, Custom)

### Sorting
- Date: Newest First / Oldest First
- Price: Highest First / Lowest First

### Data Table
- 8 columns: Invoice No, Customer ID, Payment Status, Total, Discount, Final Price, Created By, Created At
- Responsive design with horizontal scroll on mobile
- Hover effects for better UX
- Currency formatting
- Date/time formatting

### Pagination
- Server-side pagination via Algolia
- Page size options: 10, 25, 50, 100 rows per page
- Navigation: First, Previous, Next, Last page
- Results counter: "Showing X to Y of Z results"

### Additional Features
- **Export to CSV**: Download current search results
- **Clear Filters**: Reset all filters with one click
- **Loading States**: Skeleton loaders during data fetch
- **Error Handling**: Toast notifications for errors
- **State Management**: React Query for caching and automatic refetching

## Technology Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Search**: Algolia Search v5
- **Data Fetching**: TanStack Query (React Query) v5
- **Table**: TanStack Table v8
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **Date Handling**: date-fns + React Day Picker
- **Notifications**: Sonner
- **Backend**: Firebase Firestore + Firebase Functions

## Project Structure

```
src/
├── app/
│   ├── sales/
│   │   └── page.tsx              # Main sales page
│   ├── api/
│   │   ├── import-data/          # Import sample data
│   │   ├── get-sales/            # Fetch sales from Firestore
│   │   └── update-sales/         # Update sales data
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Homepage
├── components/
│   ├── sales/
│   │   ├── columns.tsx           # Table column definitions
│   │   ├── data-table.tsx        # Reusable data table component
│   │   ├── search-bar.tsx        # Search input component
│   │   ├── payment-status-filter.tsx
│   │   ├── created-by-filter.tsx
│   │   ├── date-range-filter.tsx
│   │   └── sort-select.tsx
│   └── ui/                       # shadcn/ui components
├── hooks/
│   ├── use-sales-search.ts       # React Query hooks for search
│   └── use-debounced-value.ts    # Debounce hook
└── lib/
    ├── algolia-client.ts         # Algolia client initialization
    ├── algolia-utils.ts          # Search utilities
    ├── firebase-client.ts        # Client-side Firebase
    ├── firebase-admin.ts         # Server-side Firebase Admin
    ├── types.ts                  # TypeScript type definitions
    └── providers/
        ├── query-provider.tsx    # React Query provider
        └── get-query-client.ts   # Query client factory
```

## Troubleshooting

### Algolia Search Returns No Results

1. Verify Firebase Algolia Extension is running
2. Check that data was imported to Firestore
3. Verify Algolia index name matches (`sales`)
4. Check Algolia API keys in `.env.local`
5. Ensure searchable attributes are configured

### Type Errors

```bash
# Regenerate types
npm run build
```

### Firebase Extension Not Syncing

1. Check Firebase Extensions logs in Firebase Console
2. Verify Algolia credentials in extension configuration
3. Manually trigger sync by updating a document in Firestore

### Filters Not Working

1. Verify facets are configured in Algolia dashboard
2. Check that `paymentStatus` and `createdBy` are in "Attributes for Faceting"
3. Ensure data has these fields populated

## Performance Optimization

- React Query caches search results for 1 minute
- Debounced search input (300ms delay)
- Server-side pagination via Algolia
- Only fetch necessary attributes from Algolia
- Lazy loading with skeleton states

## Next Steps

- Add authentication with Firebase Auth
- Implement role-based access control
- Add invoice detail modal/page
- Integrate with payment gateway
- Add analytics dashboard
- Implement bulk operations
- Add advanced filters (price range, item filters)

## Support

For issues or questions:
- Check [Algolia Documentation](https://www.algolia.com/doc/)
- Check [Next.js Documentation](https://nextjs.org/docs)
- Check [TanStack Query Documentation](https://tanstack.com/query)
- Check [Firebase Documentation](https://firebase.google.com/docs)
