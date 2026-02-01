import mongoose, { Schema, Document } from 'mongoose';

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

export type ResearchDomainType = typeof ResearchDomains[number];
export type ReadingStageType = typeof ReadingStages[number];
export type ImpactScoreType = typeof ImpactScores[number];

export interface IPaper extends Document {
  paperTitle: string;
  firstAuthorName: string;
  researchDomain: ResearchDomainType;
  readingStage: ReadingStageType;
  citationCount: number;
  impactScore: ImpactScoreType;
  dateAdded: Date;
}

const PaperSchema: Schema = new Schema({
  paperTitle: { 
    type: String, 
    required: [true, 'Paper title is required'] 
  },
  firstAuthorName: { 
    type: String, 
    required: [true, 'First author name is required'] 
  },
  researchDomain: { 
    type: String, 
    enum: ResearchDomains,
    required: [true, 'Research domain is required']
  },
  readingStage: { 
    type: String, 
    enum: ReadingStages,
    required: [true, 'Reading stage is required']
  },
  citationCount: { 
    type: Number, 
    default: 0,
    min: [0, 'Citation count cannot be negative']
  },
  impactScore: { 
    type: String, 
    enum: ImpactScores,
    required: [true, 'Impact score is required']
  },
  dateAdded: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.model<IPaper>('Paper', PaperSchema);