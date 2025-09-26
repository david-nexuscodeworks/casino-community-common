import { IEntityDates } from './date';

export type ITickerMessagePosition = 'top' | 'bottom';

export interface ITickerMessage extends IEntityDates {
  /**
   * Ticker message ID
   */
  id: string;

  /**
   * User ID that created the ticker message
   */
  userId: string;

  /**
   * Ticker message position
   */
  position: ITickerMessagePosition;

  /**
   * Ticker message duration
   */
  duration: number;

  /**
   * Ticker message body
   */
  body: string;

  /**
   * Ticker message url
   */
  url?: string;
}

export interface ITickerMessageFilter {
  /**
   * Ticker message position
   */
  position?: ITickerMessagePosition;
}

export interface ICreateTickerMessageInput {
  /**
   * Ticker message position
   */
  position: ITickerMessagePosition;

  /**
   * Ticker message duration
   */
  duration: number;

  /**
   * Ticker message body
   */
  body: string;

  /**
   * Ticker message url
   */
  url?: string;
}

export interface IUpdateTickerMessageInput
  extends Partial<ICreateTickerMessageInput> {}
