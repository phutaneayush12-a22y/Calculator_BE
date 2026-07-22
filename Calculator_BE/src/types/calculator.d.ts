export interface ICalculationRequest {
  operation: string;
  result: number;
}

export interface ICalculationResponse {
  message: string;
  data?: any;
}

export interface ICalculationHistoryAttributes {
  id?: number;
  operation: string;
  input: string;
  result: number;
}
