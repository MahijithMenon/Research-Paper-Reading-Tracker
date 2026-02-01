'use client';

import React from 'react';
import { Paper } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

interface PaperListProps {
  papers: Paper[];
}

export function PaperList({ papers }: PaperListProps) {
  if (papers.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No papers found. Add your first paper to get started!
      </div>
    );
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High Impact': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium Impact': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low Impact': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Fully Read':
      case 'Notes Completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Results Analyzed':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {papers.map((paper) => (
        <Card key={paper._id} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start gap-2">
              <CardTitle className="text-lg leading-tight">{paper.paperTitle}</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">by {paper.firstAuthorName}</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={getImpactColor(paper.impactScore)}>
                {paper.impactScore}
              </Badge>
              <Badge variant="outline" className={getStageColor(paper.readingStage)}>
                {paper.readingStage}
              </Badge>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">{paper.researchDomain}</span>
              <span className="font-medium">{paper.citationCount} citations</span>
            </div>

            <div className="text-xs text-muted-foreground pt-2 border-t">
              Added on {formatDate(paper.dateAdded)}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}