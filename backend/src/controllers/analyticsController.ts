import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analyticsService';

const analyticsService = new AnalyticsService();

export const getSummary = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await analyticsService.getSummary();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching summary'
    });
  }
};

export const getFunnel = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await analyticsService.getFunnelData();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching funnel data'
    });
  }
};

export const getScatter = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await analyticsService.getScatterData();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching scatter data'
    });
  }
};

export const getStacked = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await analyticsService.getStackedData();
    res.status(200).json({
      success: true,
      data
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching stacked data'
    });
  }
};