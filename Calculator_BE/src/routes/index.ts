import { Router } from 'express';
import calculatorRouter from '../api/calculator/calculator.router';
import calculationHistoryRouter from '../api/calculationHistory/calculationHistory.router';
import deleteCalculationHistoryRouter from '../api/deleteCalculationHistory/deleteCalculationHistory.router';

const router = Router();

// POST /api/calculations
router.use('/calculations', calculatorRouter);

// GET /api/calculations
router.use('/calculations', calculationHistoryRouter);


router.use('/calculations', deleteCalculationHistoryRouter);

export default router;