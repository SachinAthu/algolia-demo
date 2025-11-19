import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Database, Search, Filter, Table } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Algolia Search Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A production-ready sales data table with advanced search, filtering,
            sorting, and pagination powered by Algolia and Next.js
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/sales">
              <Button size="lg" className="gap-2">
                View Sales Table
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <Search className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Powerful Search</CardTitle>
              <CardDescription>
                Real-time search across invoice numbers, customer IDs, and descriptions
                with typo-tolerance and relevance ranking
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Filter className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Advanced Filters</CardTitle>
              <CardDescription>
                Multi-select filters for payment status and users, plus date range
                picker with preset options
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Table className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Interactive Table</CardTitle>
              <CardDescription>
                Sortable columns, responsive design, pagination controls, and CSV
                export functionality
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Database className="h-8 w-8 mb-2 text-primary" />
              <CardTitle>Firebase Integration</CardTitle>
              <CardDescription>
                Real-time sync between Firestore and Algolia using Firebase
                Extensions
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Tech Stack */}
        <Card>
          <CardHeader>
            <CardTitle>Technology Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-semibold">Frontend:</span>
                <ul className="mt-1 text-muted-foreground space-y-1">
                  <li>• Next.js 16</li>
                  <li>• React 19</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS v4</li>
                </ul>
              </div>
              <div>
                <span className="font-semibold">Data & Search:</span>
                <ul className="mt-1 text-muted-foreground space-y-1">
                  <li>• Algolia Search</li>
                  <li>• Firebase Firestore</li>
                  <li>• TanStack Query</li>
                  <li>• TanStack Table</li>
                </ul>
              </div>
              <div>
                <span className="font-semibold">UI Components:</span>
                <ul className="mt-1 text-muted-foreground space-y-1">
                  <li>• shadcn/ui</li>
                  <li>• Lucide Icons</li>
                  <li>• React Day Picker</li>
                  <li>• Sonner Toasts</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
