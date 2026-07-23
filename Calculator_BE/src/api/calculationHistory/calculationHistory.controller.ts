import { Request, Response } from 'express';
import { calculationHistoryService } from './calculationHistory.service';
import { HTTP_STATUS } from '../../constants/httpCode';
import { HTTP_ERROR_MESSAGE } from '../../constants/httpErrorMessage';
import { HTTP_SUCCESS_MESSAGE } from '../../constants/httpSuccessMessage';

export class CalculationHistoryController {
  // GET /api/calculations
  public async getCalculations(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const calculations =
        await calculationHistoryService.getAllCalculations();

      return res.status(HTTP_STATUS.OK).json({
        message: HTTP_SUCCESS_MESSAGE.CALCULATION_FETCHED,
        data: calculations,
      });
    } catch (error) {
      console.error('Error in getCalculations:', error);

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        message: HTTP_ERROR_MESSAGE.INTERNAL_SERVER_ERROR,
      });
    }
  }
}

export const calculationHistoryController =
  new CalculationHistoryController();