import { CalculationHistory } from '../../database/models/calculationHistory';
import { ICalculationRequest, ICalculationHistoryAttributes } from '../../types/calculator';

export class CalculatorService {
  /**
   * Helper function to detect operation type ("addition", "subtraction", "multiplication", "division")
   * based on operators present in the input string (e.g. "10 + 20").
   */
  private detectOperationType(inputString: string): string {
    if (inputString.includes('+')) return 'addition';
    if (inputString.includes('-')) return 'subtraction';
    if (inputString.includes('*') || inputString.includes('×')) return 'multiplication';
    if (inputString.includes('/') || inputString.includes('÷')) return 'division';
    return 'unknown';
  }

  /**
   * Save calculation to MySQL database
   */
  public async saveCalculation(data: ICalculationRequest): Promise<CalculationHistory> {
    const { operation, result } = data;

    // Detect operation type from the expression string (e.g., "10 + 20" -> "addition")
    const detectedOperation = this.detectOperationType(operation);

    const calculationData: ICalculationHistoryAttributes = {
      operation: detectedOperation,
      input: operation, // Store "10 + 20" in the input column
      result: Number(result),
    };

    const savedRecord = await CalculationHistory.create(calculationData);
    return savedRecord;
  }
}

export const calculatorService = new CalculatorService();
