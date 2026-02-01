'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api';
import { SummaryCards } from '@/components/analytics/SummaryCards';
import { FunnelChart } from '@/components/analytics/FunnelChart';
import { ScatterChart } from '@/components/analytics/ScatterChart';
import { StackedBarChart } from '@/components/analytics/StackedBarChart';

export default function AnalyticsPage() {
  const { data: summaryData, isLoading: summaryLoading } = useQuery({
    queryKey: ['analytics', 'summary'],
    queryFn: () => analyticsApi.getSummary().then(res => res.data),
  });

  const { data: funnelData, isLoading: funnelLoading } = useQuery({
    queryKey: ['analytics', 'funnel'],
    queryFn: () => analyticsApi.getFunnel().then(res => res.data),
  });

  const { data: scatterData, isLoading: scatterLoading } = useQuery({
    queryKey: ['analytics', 'scatter'],
    queryFn: () => analyticsApi.getScatter().then(res => res.data),
  });

  const { data: stackedData, isLoading: stackedLoading } = useQuery({
    queryKey: ['analytics', 'stacked'],
    queryFn: () => analyticsApi.getStacked().then(res => res.data),
  });

  const isLoading = summaryLoading || funnelLoading || scatterLoading || stackedLoading;

  if (isLoading) {
    return <div className="text-center py-12">Loading analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reading Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Insights into your research paper reading patterns
        </p>
      </div>

      {summaryData?.data && <SummaryCards data={summaryData.data} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {funnelData?.data && <FunnelChart data={funnelData.data} />}
        {scatterData?.data && <ScatterChart data={scatterData.data} />}
      </div>

      {stackedData?.data && <StackedBarChart data={stackedData.data} />}
    </div>
  );
}