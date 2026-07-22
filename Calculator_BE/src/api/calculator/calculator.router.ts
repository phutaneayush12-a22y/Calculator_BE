import { Router } from 'express';
import { calculatorController } from './calculator.controller';

const router = Router();

// POST /api/calculations
router.post('/', (req, res) => calculatorController.storeCalculation(req, res));

export default router;
