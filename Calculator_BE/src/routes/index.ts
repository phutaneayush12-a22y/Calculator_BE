import { Router } from 'express';
import calculatorRouter from '../api/calculator/calculator.router';

const router = Router();

// Mount calculator API under /calculations -> full route is /api/calculations
router.use('/calculations', calculatorRouter);

export default router;
