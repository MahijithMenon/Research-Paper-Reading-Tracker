import { Request, Response } from 'express';
import { PaperService } from '../services/paperService';

const paperService = new PaperService();

export const createPaper = async (req: Request, res: Response): Promise<void> => {
  try {
    const paper = await paperService.createPaper(req.body);
    res.status(201).json({
      success: true,
      data: paper
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message || 'Error creating paper'
    });
  }
};

export const getPapers = async (req: Request, res: Response): Promise<void> => {
  try {
    const filters = {
      readingStages: req.query.readingStages ? (req.query.readingStages as string).split(',') : undefined,
      researchDomains: req.query.researchDomains ? (req.query.researchDomains as string).split(',') : undefined,
      impactScores: req.query.impactScores ? (req.query.impactScores as string).split(',') : undefined,
      dateRange: req.query.dateRange as 'week' | 'month' | '3months' | 'all' | undefined
    };

    const papers = await paperService.getPapers(filters);
    res.status(200).json({
      success: true,
      count: papers.length,
      data: papers
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching papers'
    });
  }
};