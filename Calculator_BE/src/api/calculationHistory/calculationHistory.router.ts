import { Router } from 'express';
import { calculationHistoryController } from './calculationHistory.controller';

const router = Router();

// GET /api/calculations
router.get('/', (req, res) =>
  calculationHistoryController.getCalculations(req, res)
);

export default router;