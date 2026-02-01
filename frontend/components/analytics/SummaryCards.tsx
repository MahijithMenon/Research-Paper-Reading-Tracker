'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SummaryMetrics } from '@/types';
import { BookOpen, TrendingUp, CheckCircle, BarChart3 } from 'lucide-react';

interface SummaryCardsProps {
  data: SummaryMetrics;
}

export function SummaryCards({ data }: SummaryCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Papers</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.totalPapers}</div>
          <p className="text-xs text-muted-foreground">
            In your library
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.completionRate}%</div>
          <p className="text-xs text-muted-foreground">
            Fully read papers
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Citations</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {data.avgCitationsByDomain.length > 0 
              ? Math.round(data.avgCitationsByDomain.reduce((acc, curr) => acc + curr.avg, 0) / data.avgCitationsByDomain.length)
              : 0}
          </div>
          <p className="text-xs text-muted-foreground">
            Across all domains
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Papers</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {data.papersByStage.filter(s => s.stage !== 'Fully Read' && s.stage !== 'Notes Completed').reduce((acc, curr) => acc + curr.count, 0)}
          </div>
          <p className="text-xs text-muted-foreground">
            In progress
          </p>
        </CardContent>
      </Card>

      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Average Citations by Domain</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {data.avgCitationsByDomain.map((item) => (
              <div key={item.domain} className="text-center p-3 bg-muted rounded-lg">
                <div className="text-lg font-bold">{item.avg}</div>
                <div className="text-xs text-muted-foreground">{item.domain}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}