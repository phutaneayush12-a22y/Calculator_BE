import { CalculationHistory } from '../../database/models/calculationHistory';

export class CalculationHistoryService {
  // GET all calculation history from MySQL
  public async getAllCalculations(): Promise<CalculationHistory[]> {
    const calculations = await CalculationHistory.findAll({
      order: [['id', 'DESC']],
    });

    return calculations;
  }
}

export const calculationHistoryService = new CalculationHistoryService();