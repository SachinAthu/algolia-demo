# Algolia Setup Checklist

Follow these steps to complete your Algolia configuration and get the sales table working.

## Step 1: Add Algolia Credentials

Update your `.env.local` file with your Algolia credentials:

```env
NEXT_PUBLIC_ALGOLIA_APP_ID="your_app_id_here"
NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY="your_search_only_api_key_here"
ALGOLIA_ADMIN_API_KEY="your_admin_api_key_here"
```

**Where to find these:**
1. Go to [Algolia Dashboard](https://www.algolia.com/dashboard)
2. Select your application
3. Go to Settings > API Keys
4. Copy:
   - Application ID
   - Search-Only API Key
   - Admin API Key (keep this secret!)

## Step 2: Configure Firebase Algolia Extension

### Install the Extension
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Extensions > Browse Extensions
4. Search for "Search with Algolia"
5. Click Install

### Configure the Extension
When prompted, enter:

**Algolia Configuration:**
- **Algolia Application ID**: `[Your Algolia App ID]`
- **Algolia Admin API Key**: `[Your Algolia Admin API Key]`

**Collection Configuration:**
- **Collection Path**: `sales`
- **Index Name**: `sales`

**Fields to Index:**
```
invoiceNo,customerId,description,paymentStatus,createdBy,total,finalPrice,discount,items,createdAt
```

**Algolia Index Settings (optional - can be JSON):**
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

## Step 3: Configure Algolia Index

Go to your Algolia Dashboard and configure the `sales` index:

### Searchable Attributes
Navigate to: Configuration > Searchable Attributes

Add these attributes (in order of importance):
1. `invoiceNo`
2. `customerId`
3. `description`

### Attributes for Faceting
Navigate to: Configuration > Facets

Add these attributes:
- `paymentStatus`
- `createdBy`

### Numeric Attributes for Filtering
Navigate to: Configuration > Filtering

Add these numeric attributes:
- `createdAt` (for date range filtering)
- `finalPrice` (for price range filtering, if needed)
- `total` (for total amount filtering, if needed)

### Custom Ranking (Optional)
Navigate to: Configuration > Ranking and Sorting

Add these ranking criteria:
1. `desc(createdAt)` - Prioritize recent sales
2. `desc(finalPrice)` - Prioritize higher value sales

## Step 4: Create Replica Indices for Sorting

The application uses replica indices for sorting. Create these in Algolia:

### Create Replicas
Navigate to: Configuration > Replicas

Create 4 replicas:

#### 1. `sales_createdAt_desc`
- **Custom Ranking**: `desc(createdAt)`
- Use for: Sort by Date (Newest First)

#### 2. `sales_createdAt_asc`
- **Custom Ranking**: `asc(createdAt)`
- Use for: Sort by Date (Oldest First)

#### 3. `sales_finalPrice_desc`
- **Custom Ranking**: `desc(finalPrice)`
- Use for: Sort by Price (Highest First)

#### 4. `sales_finalPrice_asc`
- **Custom Ranking**: `asc(finalPrice)`
- Use for: Sort by Price (Lowest First)

### How to Create Replicas
1. Go to Algolia Dashboard
2. Select `sales` index
3. Click "Replicas" tab
4. Click "Create Replica"
5. Enter replica name (e.g., `sales_createdAt_desc`)
6. Go to the replica's Configuration > Ranking and Sorting
7. Set the Custom Ranking as specified above
8. Repeat for all 4 replicas

## Step 5: Import Sample Data

Make sure your Firebase Firestore has data:

```bash
# Start the development server
npm run dev

# Import sample data
curl -X POST http://localhost:3000/api/import-data
```

This will import data from:
- `src/lib/data/sales.json`
- `src/lib/data/customers.json`
- `src/lib/data/items.json`

The Firebase Algolia Extension will automatically sync this data to Algolia.

## Step 6: Verify Data in Algolia

1. Go to Algolia Dashboard
2. Select `sales` index
3. Click "Browse" tab
4. You should see your sales records
5. Check that all fields are indexed correctly

## Step 7: Test the Application

```bash
npm run dev
```

Visit: http://localhost:3000/sales

### Test Checklist
- [ ] Search for an invoice number
- [ ] Search for a customer ID
- [ ] Filter by payment status
- [ ] Filter by created by user
- [ ] Filter by date range
- [ ] Combine multiple filters
- [ ] Sort by date (newest/oldest)
- [ ] Sort by price (highest/lowest)
- [ ] Change page size (10, 25, 50, 100)
- [ ] Navigate between pages
- [ ] Export to CSV
- [ ] Clear all filters

## Troubleshooting

### Search Returns No Results

**Possible causes:**
1. Data not synced to Algolia
2. Index name mismatch
3. API keys incorrect

**Solutions:**
- Check Firebase Extension logs
- Verify index name is `sales` in both Firebase Extension and `.env.local`
- Verify API keys in `.env.local`
- Manually trigger sync by updating a document in Firestore

### Filters Don't Show Options

**Possible causes:**
1. Facets not configured in Algolia
2. Data missing required fields

**Solutions:**
- Verify `paymentStatus` and `createdBy` are in "Attributes for Faceting"
- Check that your data has these fields populated
- Re-sync data if needed

### Date Range Filter Doesn't Work

**Possible causes:**
1. `createdAt` not configured as numeric attribute for filtering
2. Data not synced properly
3. Incorrect timestamp format

**Solutions:**
- Verify `createdAt` is in "Numeric Attributes for Filtering" in Algolia Dashboard
- Check that data has numeric timestamps (milliseconds since epoch)
- Re-sync data from Firebase if needed
- Check browser console for filter string being sent to Algolia

### Sorting Doesn't Work

**Possible causes:**
1. Replica indices not created
2. Replica names don't match

**Solutions:**
- Verify all 4 replica indices exist
- Check replica names match exactly:
  - `sales_createdAt_desc`
  - `sales_createdAt_asc`
  - `sales_finalPrice_desc`
  - `sales_finalPrice_asc`

### TypeScript Errors

**Solution:**
```bash
npm run build
```

This will show any type errors that need to be fixed.

### Firebase Extension Not Syncing

**Possible causes:**
1. Extension not installed or configured correctly
2. Algolia credentials incorrect
3. Collection path wrong

**Solutions:**
- Check Firebase Console > Extensions
- Verify extension is running (green status)
- Check extension logs for errors
- Reconfigure extension if needed

## Advanced Configuration (Optional)

### Index Settings JSON
If you want to configure everything via JSON:

```json
{
  "searchableAttributes": [
    "invoiceNo",
    "customerId",
    "description"
  ],
  "attributesForFaceting": [
    "filterOnly(paymentStatus)",
    "filterOnly(createdBy)"
  ],
  "numericAttributesForFiltering": [
    "createdAt",
    "finalPrice",
    "total"
  ],
  "customRanking": [
    "desc(createdAt)",
    "desc(finalPrice)"
  ],
  "attributesToRetrieve": [
    "objectID",
    "invoiceNo",
    "customerId",
    "description",
    "items",
    "discount",
    "total",
    "finalPrice",
    "paymentStatus",
    "createdAt",
    "createdBy"
  ],
  "typoTolerance": true,
  "minWordSizefor1Typo": 4,
  "minWordSizefor2Typos": 8,
  "hitsPerPage": 10,
  "maxValuesPerFacet": 100
}
```

### Performance Optimization
- Enable query suggestions
- Configure synonyms for common terms
- Set up analytics to track popular searches
- Monitor API usage in Algolia Dashboard

## Support Resources

- [Algolia Documentation](https://www.algolia.com/doc/)
- [Firebase Algolia Extension Docs](https://firebase.google.com/products/extensions/algolia-firestore-algolia-search)
- [TanStack Query Docs](https://tanstack.com/query)
- [shadcn/ui Docs](https://ui.shadcn.com/)

## Estimated Setup Time
- Firebase Extension: 5-10 minutes
- Algolia Configuration: 10-15 minutes
- Replica Indices: 10 minutes
- Testing: 5-10 minutes

**Total: ~30-45 minutes**

## Next Steps After Setup
Once everything is working:
1. Customize the table columns to your needs
2. Add more filter options
3. Implement authentication
4. Add role-based access control
5. Create invoice detail pages
6. Add data export in other formats (PDF, Excel)
7. Implement bulk operations
8. Add analytics and reporting
