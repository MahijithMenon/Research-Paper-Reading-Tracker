'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ResearchDomains, ReadingStages, ImpactScores } from '@/types';
import { Filters } from '@/lib/api';

interface PaperFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

export function PaperFilters({ filters, onFilterChange }: PaperFiltersProps) {
  const handleMultiSelect = (field: keyof Filters, value: string) => {
    const currentValues = (filters[field] as string[]) || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];

    onFilterChange({
      ...filters,
      [field]: newValues.length > 0 ? newValues : undefined
    });
  };

  const handleDateRangeChange = (range: Filters['dateRange']) => {
    onFilterChange({
      ...filters,
      dateRange: range
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const FilterButton = ({ 
    label, 
    active, 
    onClick 
  }: { 
    label: string; 
    active: boolean; 
    onClick: () => void 
  }) => (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-sm border transition-colors ${
        active 
          ? 'bg-primary text-primary-foreground border-primary' 
          : 'bg-background hover:bg-accent border-input'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear All
        </Button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Date Added</label>
        <div className="flex flex-wrap gap-2">
          {(['all', 'week', 'month', '3months'] as const).map((range) => (
            <FilterButton
              key={range}
              label={range === 'all' ? 'All Time' : range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'Last 3 Months'}
              active={filters.dateRange === range || (!filters.dateRange && range === 'all')}
              onClick={() => handleDateRangeChange(range)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Research Domain</label>
        <div className="flex flex-wrap gap-2">
          {ResearchDomains.map((domain) => (
            <FilterButton
              key={domain}
              label={domain}
              active={filters.researchDomains?.includes(domain) || false}
              onClick={() => handleMultiSelect('researchDomains', domain)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Reading Stage</label>
        <div className="flex flex-wrap gap-2">
          {ReadingStages.map((stage) => (
            <FilterButton
              key={stage}
              label={stage}
              active={filters.readingStages?.includes(stage) || false}
              onClick={() => handleMultiSelect('readingStages', stage)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Impact Score</label>
        <div className="flex flex-wrap gap-2">
          {ImpactScores.map((score) => (
            <FilterButton
              key={score}
              label={score}
              active={filters.impactScores?.includes(score) || false}
              onClick={() => handleMultiSelect('impactScores', score)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}