'use client';

import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { papersApi } from '@/lib/api';
import { ResearchDomains, ReadingStages, ImpactScores } from '@/types';

export function PaperForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    paperTitle: '',
    firstAuthorName: '',
    researchDomain: '',
    readingStage: '',
    citationCount: 0,
    impactScore: ''
  });

  const mutation = useMutation({
    mutationFn: papersApi.createPaper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['papers'] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
      router.push('/');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'citationCount' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <Label htmlFor="paperTitle">Paper Title *</Label>
        <Input
          id="paperTitle"
          name="paperTitle"
          value={formData.paperTitle}
          onChange={handleChange}
          required
          placeholder="Enter paper title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="firstAuthorName">First Author Name *</Label>
        <Input
          id="firstAuthorName"
          name="firstAuthorName"
          value={formData.firstAuthorName}
          onChange={handleChange}
          required
          placeholder="Enter first author name"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="researchDomain">Research Domain *</Label>
          <Select
            id="researchDomain"
            name="researchDomain"
            value={formData.researchDomain}
            onChange={handleChange}
            required
          >
            <option value="">Select Domain</option>
            {ResearchDomains.map(domain => (
              <option key={domain} value={domain}>{domain}</option>
            ))}
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="readingStage">Reading Stage *</Label>
          <Select
            id="readingStage"
            name="readingStage"
            value={formData.readingStage}
            onChange={handleChange}
            required
          >
            <option value="">Select Stage</option>
            {ReadingStages.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="citationCount">Citation Count</Label>
          <Input
            id="citationCount"
            name="citationCount"
            type="number"
            min="0"
            value={formData.citationCount}
            onChange={handleChange}
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="impactScore">Impact Score *</Label>
          <Select
            id="impactScore"
            name="impactScore"
            value={formData.impactScore}
            onChange={handleChange}
            required
          >
            <option value="">Select Impact</option>
            {ImpactScores.map(score => (
              <option key={score} value={score}>{score}</option>
            ))}
          </Select>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button type="submit" disabled={mutation.isPending} className="flex-1">
          {mutation.isPending ? 'Saving...' : 'Add Paper'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/')}>
          Cancel
        </Button>
      </div>

      {mutation.isError && (
        <div className="text-red-500 text-sm">
          Error saving paper. Please try again.
        </div>
      )}
    </form>
  );
}