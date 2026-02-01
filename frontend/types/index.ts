export const ResearchDomains = [
  'Computer Science',
  'Biology', 
  'Physics',
  'Chemistry',
  'Mathematics',
  'Social Sciences'
] as const;

export const ReadingStages = [
  'Abstract Read',
  'Introduction Done',
  'Methodology Done',
  'Results Analyzed',
  'Fully Read',
  'Notes Completed'
] as const;

export const ImpactScores = [
  'High Impact',
  'Medium Impact',
  'Low Impact',
  'Unknown'
] as const;

export type ResearchDomain = typeof ResearchDomains[number];
export type ReadingStage = typeof ReadingStages[number];
export type ImpactScore = typeof ImpactScores[number];

export interface Paper {
  _id: string;
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: ResearchDomain;
  readingStage: ReadingStage;
  citationCount: number;
  impactScore: ImpactScore;
  dateAdded: string;
}

export interface CreatePaperInput {
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: ResearchDomain;
  readingStage: ReadingStage;
  citationCount: number;
  impactScore: ImpactScore;
}

export interface FunnelData {
  name: string;
  value: number;
}

export interface ScatterData {
  x: number;
  y: number;
  impactScore: ImpactScore;
  paperTitle: string;
}

export interface StackedData {
  domain: string;
  [key: string]: string | number;
}

export interface SummaryMetrics {
  totalPapers: number;
  papersByStage: { stage: string; count: number }[];
  avgCitationsByDomain: { domain: string; avg: number }[];
  completionRate: number;
}