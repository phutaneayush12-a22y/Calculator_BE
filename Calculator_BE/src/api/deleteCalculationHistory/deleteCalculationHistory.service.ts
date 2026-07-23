import { CalculationHistory } from '../../database/models/calculationHistory';

export class DeleteCalculationHistoryService {
  // DELETE one calculation by id
  public async deleteCalculationById(id: number): Promise<boolean> {
    const deletedCount = await CalculationHistory.destroy({
      where: { id },
    });

    return deletedCount > 0;
  }

  // DELETE all calculation history rows
  public async deleteAllCalculations(): Promise<number> {
    const deletedCount = await CalculationHistory.destroy({
      where: {},
    });

    return deletedCount;
  }
}

export const deleteCalculationHistoryService =
  new DeleteCalculationHistoryService();