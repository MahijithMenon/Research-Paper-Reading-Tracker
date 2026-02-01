'use client';

import React from 'react';
import { 
  ScatterChart as ReScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { ScatterData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ScatterChartProps {
  data: ScatterData[];
}

const COLORS: { [key: string]: string } = {
  'High Impact': '#22c55e',
  'Medium Impact': '#eab308',
  'Low Impact': '#ef4444',
  'Unknown': '#6b7280'
};

export function ScatterChart({ data }: ScatterChartProps) {
  const groupedData = Object.keys(COLORS).map(impact => ({
    name: impact,
    data: data.filter(d => d.impactScore === impact),
    fill: COLORS[impact]
  })).filter(g => g.data.length > 0);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Citations vs Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ReScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis 
                type="number" 
                dataKey="x" 
                name="Citation Count" 
                label={{ value: 'Citation Count', position: 'bottom', offset: 0 }}
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                name="Date Added" 
                tickFormatter={formatDate}
                label={{ value: 'Date Added', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-2 border rounded shadow text-sm">
                        <p className="font-semibold">{data.paperTitle}</p>
                        <p>Citations: {data.x}</p>
                        <p>Impact: {data.impactScore}</p>
                        <p>Date: {formatDate(data.y)}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              {groupedData.map((group) => (
                <Scatter
                  key={group.name}
                  name={group.name}
                  data={group.data}
                  fill={group.fill}
                />
              ))}
            </ReScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}