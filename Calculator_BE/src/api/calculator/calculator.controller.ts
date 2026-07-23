import { Request, Response } from 'express';
import { calculatorService } from './calculator.service';
import { HTTP_STATUS } from '../../constants/httpCode';
import { HTTP_ERROR_MESSAGE } from '../../constants/httpErrorMessage';
import { HTTP_SUCCESS_MESSAGE } from '../../constants/httpSuccessMessage';
import { ICalculationRequest } from '../../types/calculator';

export class CalculatorController {
  /**
   * POST /api/calculations
   * Store a new calculation in the database
   */
  public async storeCalculation(req: Request, res: Response): Promise<Response> {
    try {
      console.log('BODY RECEIVED FROM FRONTEND:', req.body);

      const { operation, result }: ICalculationRequest = req.body;

      // 1. Validate request data
      if (
        operation === undefined ||
        operation === null ||
        result === undefined ||
        result === null
      ) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          message: HTTP_ERROR_MESSAGE.MISSING_FIELDS,
        });
      }

      if (
        typeof operation !== 'string' ||
        operation.trim() === '' ||
        isNaN(Number(result))
      ) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          message: HTTP_ERROR_MESSAGE.INVALID_DATA_TYPES,
        });
      }

      // 2. Save operation and result to MySQL
      await calculatorService.saveCalculation({
        operation: operation.trim(),
        result: Number(result),
      });

      // 3. Send success response
      return res.status(HTTP_STATUS.CREATED).json({
        message: HTTP_SUCCESS_MESSAGE.CALCULATION_SAVED,
      });
    } catch (error) {
      console.error('Error in storeCalculation:', error);

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        message: HTTP_ERROR_MESSAGE.SAVE_FAILED,
      });
    }
  }
}

export const calculatorController = new CalculatorController();