# Quick Start Guide

Get your sales table up and running in 5 minutes!

## Prerequisites
- ✅ Firebase project created
- ✅ Algolia account created
- ✅ Firebase Algolia Extension installed

## 1. Add Environment Variables

Edit `.env.local` and add your Algolia credentials:

```env
NEXT_PUBLIC_ALGOLIA_APP_ID="your_app_id"
NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY="your_search_key"
ALGOLIA_ADMIN_API_KEY="your_admin_key"
```

## 2. Configure Algolia Index

In Algolia Dashboard for `sales` index:

**Searchable Attributes:**
- invoiceNo
- customerId
- description

**Facets:**
- paymentStatus
- createdBy

**Create 4 Replica Indices:**
- `sales_createdAt_desc`
- `sales_createdAt_asc`
- `sales_finalPrice_desc`
- `sales_finalPrice_asc`

## 3. Import Data

```bash
npm run dev
curl -X POST http://localhost:3000/api/import-data
```

## 4. Launch Application

Visit: **http://localhost:3000/sales**

## Key Features

### Search
Type in the search bar to find sales by:
- Invoice number
- Customer ID
- Description

### Filters
- **Payment Status**: Click to select multiple statuses
- **Created By**: Click to select multiple users
- **Date Range**: Click calendar icon, choose preset or custom range

### Sort
Use the dropdown to sort by:
- Date (Newest/Oldest First)
- Price (Highest/Lowest First)

### Export
Click "Export to CSV" to download current results

### Clear
Click "Clear all filters" to reset everything

## File Locations

```
Key Files:
├── src/app/sales/page.tsx              # Main sales page
├── src/lib/algolia-client.ts           # Algolia config
├── src/lib/algolia-utils.ts            # Search logic
└── src/hooks/use-sales-search.ts       # React Query hooks

Components:
└── src/components/sales/
    ├── search-bar.tsx                  # Search input
    ├── payment-status-filter.tsx       # Payment filter
    ├── created-by-filter.tsx           # User filter
    ├── date-range-filter.tsx           # Date filter
    ├── sort-select.tsx                 # Sort dropdown
    ├── data-table.tsx                  # Table component
    └── columns.tsx                     # Column definitions
```

## Customization

### Change Columns
Edit `src/components/sales/columns.tsx`

### Change Filters
Edit filter components in `src/components/sales/`

### Change Sort Options
Edit `src/components/sales/sort-select.tsx`

### Change Page Sizes
Edit `src/components/sales/data-table.tsx` (line with `[10, 25, 50, 100]`)

## Troubleshooting

**No search results?**
- Check `.env.local` has correct Algolia keys
- Verify data imported to Firestore
- Check Firebase Extension is running

**Filters empty?**
- Configure facets in Algolia Dashboard
- Ensure data has `paymentStatus` and `createdBy` fields

**Sort not working?**
- Create all 4 replica indices in Algolia
- Names must match exactly

**Build errors?**
```bash
npm run build
```

## Documentation

- **Full Setup**: See `SETUP.md`
- **Algolia Configuration**: See `ALGOLIA_SETUP_CHECKLIST.md`
- **Implementation Details**: See `IMPLEMENTATION_SUMMARY.md`
- **Project Overview**: See `CLAUDE.md`

## Support

Questions? Check the documentation files above or:
- [Algolia Docs](https://www.algolia.com/doc/)
- [Next.js Docs](https://nextjs.org/docs)
- [TanStack Query](https://tanstack.com/query)
- [shadcn/ui](https://ui.shadcn.com/)

---

**Ready to go? Start with step 1 above!** 🚀
