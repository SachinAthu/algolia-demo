# Task: Build Sales Data Table Application with Search and Filters

## Overview
Create a single-page sales application with search, filtering, sorting, and pagination using the sales.json data from the project files.

## Technical Stack
- Next.js with TypeScript
- shadcn/ui components (already installed)
- Algolia Search for search functionality
- TanStack Query for data fetching
- TanStack Table for table management
- Tailwind CSS for styling

## Data Source
- Firestore collections sales, items, customers
- Algolia index - sales
- refer `src/lib/types.ts` for types


## Features to Implement

### 1. Page Layout (`app/sales/page.tsx`)
Create a single page with the following structure:
- Page header with title "Sales Records"
- Search bar (full-width, prominent)
- Filters section with three filters in a row:
  - Payment Type dropdown (shadcn Popover with Command component)
  - Created By dropdown (shadcn Popover with Command component)
  - Created At date picker (single date or date range selection). use shadcn Calendar/DatePicker component with range selection
- Sort By dropdown (options: createdBy decending and ascending, final price)
- Data table with columns: Invoice No, Customer ID, P ayment Status, Total, Discount, Final Price, Created By, Created At
- Pagination controls at the bottom (tanstack table server-side pagination with Algolia)

### 2. Algolia Setup
- tell me what to do to configure Algolia

### 3. Search Implementation
- Implement real-time search using Algolia's InstantSearch or search client
- Search should query: invoiceNo, customerId, description fields
- Display search results in the table
- Show "No results found" message when appropriate

### 4. Filters Implementation
Using shadcn/ui components:
Use shadcn Popover with Command component. CommandItem as check boxes.

**Created At Filter:**
- Use shadcn Calendar/DatePicker component with range selection
- Allow single date or date range selection
- Include preset options: Today, Last 7 days, Last 30 days, Custom Range
- Default: All time

### 5. Sort By Implementation
- Use shadcn Select component
- Options:
  - createdAt (newest first)
  - createdAt (oldest first)
  - final price (highest first)
  - final price (lowest first)
- Default: createdAt (newest first)

### 6. Data Table Implementation
Using TanStack Table with shadcn Table components:

**Columns:**
- Invoice No (sortable, clickable)
- Customer ID (sortable)
- Payment Status
- Total (sortable, formatted as currency)
- Final Price (sortable, formatted as currency, highlighted)
- Created By (filterable)
- Created At (sortable, formatted as date time)

**Table Features:**
- Row hover effects
- Responsive design (horizontal scroll on mobile)
- Empty state when no data

### 7. Pagination Implementation
Using TanStack Table pagination with Algolia:
- Show 10 rows per page by default
- Page size options: 10, 25, 50, 100
- Display: "Showing X to Y of Z results"
- First, Previous, Next, Last page buttons
- Current page indicator
- Use shadcn Button components for controls

### 8. State Management
Use TanStack Query for:
- Fetching search results from Algolia
- Caching search results
- Handling loading and error states
- Automatic refetching when filters change

### 9. Component Structure
use a suitable structure

### 10. Styling Requirements
- Use shadcn/ui default theme
- Responsive layout (mobile-first approach)
- Proper spacing and padding
- Consistent component styling
- Loading skeletons for better UX

### 11. Additional Requirements
- Add TypeScript types for all data structures
- Include proper error handling
- Add loading states for async operations
- Implement debounced search (300ms delay)
- Clear filters button to reset all filters
- Export to CSV functionality (bonus feature)
- Display total count of results

### 12. Environment Variables
Create `.env.local` with:
```
NEXT_PUBLIC_ALGOLIA_APP_ID=your_app_id
NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY=your_search_key
ALGOLIA_ADMIN_API_KEY=your_admin_key
```

## Implementation Notes
- What I mainly want is combine Algolia with tanstack query, tanstack table, shadcn components
- Build components in a modular way for reusability
- Use shadcn/ui CLI to add required components: `npx shadcn@latest add [component]`
- Required shadcn components: table, select, calendar, button, input, badge, dropdown-menu, popover, command
- Ensure all filters work together (cumulative filtering)
- Test with different filter combinations
- Add comments explaining complex logic

## Success Criteria
- Search returns relevant results instantly
- All filters work independently and together
- Sorting works correctly for all columns
- Pagination navigates through results correctly
- UI is responsive and accessible
- No console errors or warnings
- Type-safe implementation throughout

## Deliverables
1. Fully functional sales page with all features
2. Algolia indexing script with instructions
3. TypeScript types and interfaces
4. README with setup instructions
5. Comments explaining key functionality

Please implement this step by step, starting with the Algolia setup and data indexing, then the basic table, and finally adding search, filters, and pagination features.