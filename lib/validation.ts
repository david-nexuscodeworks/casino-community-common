export type IValidationErrors = Record<string, string[]>;

export type IValidationDetails = Record<string, Record<string, string>>;

export interface IValidationErrorResponse {
  statusCode: number;
  message: string;
  errors: IValidationErrors;
  details: IValidationDetails;
}

export type IPrimitiveType =
  | 'string'
  | 'string-list'
  | 'number'
  | 'number-list'
  | 'date'
  | 'date-list';

export type IPrimitiveValue =
  | string
  | string[]
  | number
  | number[]
  | Date
  | Date[];

export interface IPrimitiveValidation {
  stringIn?: string[];
  stringMinLength?: number;
  stringMaxLength?: number;
  numberIn?: number[];
  numberMin?: number;
  numberMax?: number;
  dateMin?: Date;
  dateMax?: Date;
  dateMinNow?: boolean;
  dateMaxNow?: boolean;
  listMinLength?: number;
  listMaxLength?: number;
}
