'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { StackedData, ReadingStages } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StackedBarChartProps {
  data: StackedData[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function StackedBarChart({ data }: StackedBarChartProps) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Papers by Domain and Reading Stage</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="domain" />
              <YAxis />
              <Tooltip />
              <Legend />
              {ReadingStages.map((stage, index) => (
                <Bar
                  key={stage}
                  dataKey={stage}
                  stackId="a"
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}