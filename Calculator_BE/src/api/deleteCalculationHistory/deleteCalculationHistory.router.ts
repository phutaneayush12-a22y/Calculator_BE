import{Router} from 'express';
import {deleteCalculationHistoryController} from './deleteCalculationHistory.controller';

const router = Router();

router.delete('/:id', (req, res) => 
    deleteCalculationHistoryController.deleteCalculationById(req, res)
  );

router.delete('/', (req, res) => 
    deleteCalculationHistoryController.deleteAllCalculations(req, res)
  );

  export default router;