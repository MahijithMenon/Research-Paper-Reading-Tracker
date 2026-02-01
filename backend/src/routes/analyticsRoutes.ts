import express from 'express';
import { getSummary, getFunnel, getScatter, getStacked } from '../controllers/analyticsController';

const router = express.Router();

router.get('/summary', getSummary);
router.get('/funnel', getFunnel);
router.get('/scatter', getScatter);
router.get('/stacked', getStacked);

export default router;