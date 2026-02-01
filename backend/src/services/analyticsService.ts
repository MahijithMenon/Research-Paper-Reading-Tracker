import Paper, { ReadingStages, ResearchDomains } from '../models/Paper';

interface FunnelData {
  name: string;
  value: number;
}

interface ScatterData {
  x: number;
  y: number;
  impactScore: string;
  paperTitle: string;
}

interface StackedData {
  domain: string;
  [key: string]: string | number;
}

interface SummaryMetrics {
  totalPapers: number;
  papersByStage: { stage: string; count: number }[];
  avgCitationsByDomain: { domain: string; avg: number }[];
  completionRate: number;
}

export class AnalyticsService {
  async getFunnelData(): Promise<FunnelData[]> {
    const pipeline = [
      {
        $group: {
          _id: '$readingStage',
          count: { $sum: 1 }
        }
      }
    ];

    const results = await Paper.aggregate(pipeline);
    const stageMap = new Map(results.map(r => [r._id, r.count]));

    return ReadingStages.map(stage => ({
      name: stage,
      value: stageMap.get(stage) || 0
    }));
  }

  async getScatterData(): Promise<ScatterData[]> {
    const papers = await Paper.find({}, 'paperTitle citationCount impactScore dateAdded');

    return papers.map(paper => ({
      x: paper.citationCount,
      y: new Date(paper.dateAdded).getTime(),
      impactScore: paper.impactScore,
      paperTitle: paper.paperTitle
    }));
  }

  async getStackedData(): Promise<StackedData[]> {
    const pipeline = [
      {
        $group: {
          _id: {
            domain: '$researchDomain',
            stage: '$readingStage'
          },
          count: { $sum: 1 }
        }
      }
    ];

    const results = await Paper.aggregate(pipeline);
    const domainMap = new Map();

    ResearchDomains.forEach(domain => {
      const domainData: any = { domain };
      ReadingStages.forEach(stage => {
        domainData[stage] = 0;
      });
      domainMap.set(domain, domainData);
    });

    results.forEach((result: any) => {
      const { domain, stage } = result._id;
      if (domainMap.has(domain)) {
        domainMap.get(domain)[stage] = result.count;
      }
    });

    return Array.from(domainMap.values());
  }

  async getSummary(): Promise<SummaryMetrics> {
    const totalPapers = await Paper.countDocuments();

    const stagePipeline = [
      { $group: { _id: '$readingStage', count: { $sum: 1 } } }
    ];
    const stageResults = await Paper.aggregate(stagePipeline);
    const papersByStage = stageResults.map(r => ({ stage: r._id, count: r.count }));

    const avgPipeline = [
      {
        $group: {
          _id: '$researchDomain',
          avgCitations: { $avg: '$citationCount' }
        }
      }
    ];
    const avgResults = await Paper.aggregate(avgPipeline);
    const avgCitationsByDomain = avgResults.map(r => ({ 
      domain: r._id, 
      avg: Math.round(r.avgCitations * 10) / 10 
    }));

    const fullyReadCount = await Paper.countDocuments({ readingStage: 'Fully Read' });
    const completionRate = totalPapers > 0 ? (fullyReadCount / totalPapers) * 100 : 0;

    return {
      totalPapers,
      papersByStage,
      avgCitationsByDomain,
      completionRate: Math.round(completionRate * 10) / 10
    };
  }
}