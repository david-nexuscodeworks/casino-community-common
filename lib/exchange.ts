import { IEntityDates } from './date';
import { IUser } from './user';

export type IExchangeOrderStatus = 'created' | 'fulfilled' | 'cancelled';

export interface IExchangeOrder extends IEntityDates {
  /**
   * Points exchange order ID
   */
  id: string;

  /**
   * Points exchange order user ID
   */
  userId: string;

  /**
   * Point exchange source wallet ID
   */
  sourceWalletId: string;

  /**
   * Point exchange destination wallet ID
   *
   * Specify destinationWalletId or destinationPartnerId but not both
   */
  destinationWalletId: string;

  /**
   * Points exchange order amount
   */
  amount: number;

  /**
   * Points exchange order status
   */
  status: IExchangeOrderStatus;

  /**
   * User entity that made the point exchange order
   */
  user: IUser | Promise<IUser>;
}

export interface IExchangeOrderFilter {
  /**
   * Points exchange order user ID
   */
  userId?: string;

  /**
   * Points exchange order partner ID
   */
  partnerId?: string;

  /**
   * Points exchange order status
   */
  status?: IExchangeOrderStatus;
}

export interface ICreateExchangeOrderInput {
  /**
   * Point exchange source wallet ID
   */
  sourceWalletId: string;

  /**
   * Point exchange destination wallet ID
   */
  destinationWalletId: string;

  /**
   * Points exchange order amount
   */
  amount: number;
}

export interface IUpdateExchangeOrderStatusInput {
  status: IExchangeOrderStatus;
}

export interface IExchangeOrderComputation {
  baseRate: number;

  baseAmount: number;

  sourceWalletRate: number;

  sourceWalletBalance: number;

  destinationWalletRate: number;

  destinationWalletBalance: number;
}
