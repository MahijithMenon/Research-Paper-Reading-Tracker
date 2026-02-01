import Paper, { IPaper, ResearchDomainType, ReadingStageType, ImpactScoreType } from '../models/Paper';

interface CreatePaperInput {
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: ResearchDomainType;
  readingStage: ReadingStageType;
  citationCount?: number;
  impactScore: ImpactScoreType;
}

interface FilterOptions {
  readingStages?: string[];
  researchDomains?: string[];
  impactScores?: string[];
  dateRange?: 'week' | 'month' | '3months' | 'all';
}

export class PaperService {
  async createPaper(input: CreatePaperInput): Promise<IPaper> {
    const paper = new Paper(input);
    return await paper.save();
  }

  async getPapers(filters: FilterOptions): Promise<IPaper[]> {
    const query: any = {};

    if (filters.readingStages && filters.readingStages.length > 0) {
      query.readingStage = { $in: filters.readingStages };
    }

    if (filters.researchDomains && filters.researchDomains.length > 0) {
      query.researchDomain = { $in: filters.researchDomains };
    }

    if (filters.impactScores && filters.impactScores.length > 0) {
      query.impactScore = { $in: filters.impactScores };
    }

    if (filters.dateRange && filters.dateRange !== 'all') {
      const now = new Date();
      let startDate: Date;

      switch (filters.dateRange) {
        case 'week':
          startDate = new Date(now.setDate(now.getDate() - 7));
          break;
        case 'month':
          startDate = new Date(now.setMonth(now.getMonth() - 1));
          break;
        case '3months':
          startDate = new Date(now.setMonth(now.getMonth() - 3));
          break;
        default:
          startDate = new Date(0);
      }

      query.dateAdded = { $gte: startDate };
    }

    return await Paper.find(query).sort({ dateAdded: -1 });
  }

  async getPaperById(id: string): Promise<IPaper | null> {
    return await Paper.findById(id);
  }
}