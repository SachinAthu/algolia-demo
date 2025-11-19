# Date Filter Fix

## Problem

The `createdAt` date range filter in the sales page was not filtering results correctly. When users selected a date range, all results were still displayed instead of being filtered.

## Root Cause

There were **two issues** causing the date filter to fail:

### 1. Incorrect Algolia Filter Syntax

**Location:** `src/lib/algolia-utils.ts:44-48`

**Original Code:**
```typescript
const fromTimestamp = Math.floor(filters.dateRange.from.getTime())
const toTimestamp = Math.floor(filters.dateRange.to.getTime())
filterParts.push(
  `createdAt >= ${fromTimestamp} AND createdAt <= ${toTimestamp}`
)
```

**Issue:** This syntax uses SQL-style comparison operators (`>=` and `<=`) which Algolia doesn't support for numeric range filters. While Algolia does support comparison operators, **numeric range filters should use the `attribute:FROM TO TO` syntax** for better performance and correctness.

**Fixed Code:**
```typescript
const fromTimestamp = Math.floor(filters.dateRange.from.getTime())
const toTimestamp = Math.floor(filters.dateRange.to.getTime())
filterParts.push(`createdAt:${fromTimestamp} TO ${toTimestamp}`)
```

### 2. Missing Algolia Index Configuration

**Issue:** The `createdAt` field was not configured as a numeric attribute for filtering in the Algolia index settings. Without this configuration, Algolia treats `createdAt` as a regular attribute and cannot perform numeric range filtering on it.

**Required Configuration:**

In your Algolia Dashboard (or via the Firebase Algolia Extension settings), you need to add `createdAt` to the `numericAttributesForFiltering` array:

```json
{
  "numericAttributesForFiltering": [
    "createdAt",
    "finalPrice",
    "total"
  ]
}
```

## How to Apply the Fix

### Step 1: Code Changes (Already Applied)

The filter syntax in `src/lib/algolia-utils.ts` has been updated to use the correct Algolia numeric range format.

### Step 2: Configure Algolia Index

You need to update your Algolia index configuration:

#### Option A: Via Algolia Dashboard (Recommended)

1. Go to [Algolia Dashboard](https://www.algolia.com/dashboard)
2. Select your application
3. Select the `sales` index
4. Navigate to: **Configuration > Filtering**
5. Add these numeric attributes:
   - `createdAt`
   - `finalPrice` (optional, for future price filtering)
   - `total` (optional, for future total filtering)

#### Option B: Via Firebase Algolia Extension

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to: **Extensions > Search with Algolia**
4. Click "Reconfigure"
5. Update the "Algolia Index Settings" field with:

```json
{
  "searchableAttributes": [
    "invoiceNo",
    "customerId",
    "description"
  ],
  "attributesForFaceting": [
    "paymentStatus",
    "createdBy"
  ],
  "numericAttributesForFiltering": [
    "createdAt",
    "finalPrice",
    "total"
  ]
}
```

### Step 3: Verify the Fix

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to: `http://localhost:3000/sales`

3. Test the date range filter:
   - Click the "Created Date" filter button
   - Select "Last 7 days" or choose a custom date range
   - Verify that the results are filtered correctly
   - Check the browser console to see the filter string being sent

Expected filter string format:
```
createdAt:1705320000000 TO 1705406399999
```

## Technical Details

### Date to Timestamp Conversion

The code converts JavaScript `Date` objects to Unix timestamps in milliseconds:

```typescript
const fromTimestamp = Math.floor(filters.dateRange.from.getTime())
const toTimestamp = Math.floor(filters.dateRange.to.getTime())
```

- `getTime()` returns milliseconds since January 1, 1970 (Unix epoch)
- `Math.floor()` removes any decimal places (not typically needed for dates)

### How Data Flows

1. **User selects date range** → `DateRangeFilter` component (`src/components/sales/date-range-filter.tsx`)
2. **Date stored in state** → `dateRange` state in `SalesPage` (`src/app/sales/page.tsx:26`)
3. **Converted to filter params** → `searchParams` object (`src/app/sales/page.tsx:40-56`)
4. **Passed to search hook** → `useSalesSearch` hook (`src/hooks/use-sales-search.ts`)
5. **Converted to Algolia filter** → `buildFilterString` function (`src/lib/algolia-utils.ts:21-54`)
6. **Sent to Algolia** → Search API request (`src/lib/algolia-utils.ts:92-113`)
7. **Results returned** → Displayed in `DataTable` component

### Algolia Numeric Range Filter Syntax

Algolia supports multiple filter syntaxes for numeric attributes:

**Numeric Range (Recommended):**
```
createdAt:FROM TO TO
```

**Comparison Operators (Alternative):**
```
createdAt >= FROM AND createdAt <= TO
```

The range syntax (`FROM TO TO`) is more concise and performs better for simple range queries, which is why we use it for the date filter.

## Files Modified

1. `src/lib/algolia-utils.ts` - Fixed filter syntax
2. `ALGOLIA_SETUP_CHECKLIST.md` - Added configuration instructions
3. `DATE_FILTER_FIX.md` - This documentation

## Additional Resources

- [Algolia Numeric Filters Documentation](https://www.algolia.com/doc/guides/managing-results/refine-results/filtering/how-to/filter-by-numeric-value/)
- [Algolia Filter Syntax](https://www.algolia.com/doc/api-reference/api-parameters/filters/)
- [Firebase Algolia Extension](https://firebase.google.com/products/extensions/algolia-firestore-algolia-search)
