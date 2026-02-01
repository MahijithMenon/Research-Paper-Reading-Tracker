'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { papersApi, Filters } from '@/lib/api';
import { PaperList } from '@/components/papers/PaperList';
import { PaperFilters } from '@/components/papers/PaperFilters';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function LibraryPage() {
  const [filters, setFilters] = useState<Filters>({ dateRange: 'all' });

  const { data, isLoading, error } = useQuery({
    queryKey: ['papers', filters],
    queryFn: () => papersApi.getPapers(filters).then(res => res.data),
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Paper Library</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your research papers
          </p>
        </div>
        <Link href="/add">
          <Button>Add New Paper</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <PaperFilters filters={filters} onFilterChange={setFilters} />
        </div>

        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="text-center py-12">Loading papers...</div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              Error loading papers. Please try again.
            </div>
          ) : (
            <PaperList papers={data?.data || []} />
          )}
        </div>
      </div>
    </div>
  );
}