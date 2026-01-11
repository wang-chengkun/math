export type Operation = '+' | '-' | '×' | '÷';

export enum CalculatorActionType {
  ADD_DIGIT = 'ADD_DIGIT',
  CHOOSE_OPERATION = 'CHOOSE_OPERATION',
  CLEAR = 'CLEAR',
  DELETE_DIGIT = 'DELETE_DIGIT',
  EVALUATE = 'EVALUATE',
}

export interface CalculatorState {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: Operation | null;
  overwrite: boolean;
}

export type CalculatorAction =
  | { type: CalculatorActionType.ADD_DIGIT; payload: { digit: string } }
  | { type: CalculatorActionType.CHOOSE_OPERATION; payload: { operation: Operation } }
  | { type: CalculatorActionType.CLEAR }
  | { type: CalculatorActionType.DELETE_DIGIT }
  | { type: CalculatorActionType.EVALUATE };
