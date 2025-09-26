import { IFile } from './file';
import { IEntityDates } from './date';
import { IUser } from './user';
import { INumberRange } from './range';

export type ITradePaymentMethod =
  | 'Bank Transfer'
  | 'E-Wallet'
  | 'PayPal'
  | 'USDT';

export type ITradeNetwork = 'TRC-20' | 'BEP-20' | 'ERC-20' | 'SOL' | 'MATIC';

export type ITradeItemStatus = 'available' | 'on-hold' | 'disabled';

export type ITradeOrderStatus = 'created' | 'fulfilled' | 'cancelled';

export type ITradeFiatCurrency = 'PHP' | 'KRW' | 'USDT';

export interface ITradeItem extends IEntityDates {
  /**
   * Trade item ID
   */
  id: string;

  /**
   * Trade item seller ID
   */
  sellerId: string;

  /**
   * Trade item image ID
   */
  imageId?: string;

  /**
   * Trade item real money currency
   */
  fiatCurrency: ITradeFiatCurrency;

  /**
   * Trade item real money price
   */
  fiatPrice: number;

  /**
   * Trade item points to trade
   */
  points: number;

  /**
   * Trade item payment methods
   */
  paymentMethods: ITradePaymentMethod[];

  /**
   * Trade item network
   */
  network: ITradeNetwork;

  /**
   * Trade item account number
   */
  accountNumber?: string;

  /**
   * Trade item terms
   */
  terms?: string;

  /**
   * Trade item status
   */
  status: ITradeItemStatus;

  /**
   * Trade item seller user
   */
  seller: IUser | Promise<IUser>;

  /**
   * Trade item image
   */
  image?: IFile | Promise<IFile>;
}

export interface ITradeOrder extends IEntityDates {
  /**
   * Trade item ID
   */
  id: string;

  /**
   * Trade order item ID
   */
  itemId: string;

  /**
   * Trade order buyer ID
   */
  buyerId: string;

  /**
   * Trade order seller ID
   */
  sellerId: string;

  /**
   * Trade item real money currency
   */
  fiatCurrency: ITradeFiatCurrency;

  /**
   * Trade order real money price
   */
  fiatPrice: number;

  /**
   * Trade order point price
   */
  points: number;

  /**
   * Trade order status
   */
  status: ITradeOrderStatus;

  /**
   * Trade order item
   */
  item: ITradeItem | Promise<ITradeItem>;

  /**
   * Trade order buyer user
   */
  buyer: IUser | Promise<IUser>;

  /**
   * Trade order seller user
   */
  seller: IUser | Promise<IUser>;

  /**
   * Trade order expiration date
   */
  expiresAt: Date;
}

export interface ITradeItemFilter {
  /**
   * Trade item seller ID
   */
  sellerId?: string;

  /**
   * Trade item real money currency
   */
  fiatCurrency?: ITradeFiatCurrency;

  /**
   * Trade item status
   */
  status?: ITradeItemStatus;

  /**
   * Trade item network
   */
  network?: ITradeNetwork;

  /**
   * Trade item payment methods
   */
  paymentMethods?: ITradePaymentMethod[];

  /**
   * Trade item points to trade
   */
  points?: INumberRange;
}

export interface ITradeOrderFilter {
  /**
   * Filter for trade order buyer
   */
  buyerId?: string;

  /**
   * Filter for trade order seller
   */
  sellerId?: string;

  /**
   * Trade item real money currency
   */
  fiatCurrency?: ITradeFiatCurrency;

  /**
   * Trade order real money price
   */
  fiatPrice?: INumberRange;

  /**
   * Trade order point price
   */
  points?: INumberRange;

  /**
   * Filter for trade order status
   */
  status?: ITradeOrderStatus;

  /**
   * Filter for trade item
   */
  item?: ITradeItemFilter;
}

export interface ICreateUserTradeItemInput {
  /**
   * Trade item image ID
   */
  imageId?: string;

  /**
   * Trade item real money currency
   */
  fiatCurrency: ITradeFiatCurrency;

  /**
   * Trade item real money price
   */
  fiatPrice: number;

  /**
   * Trade item points to trade
   */
  points: number;

  /**
   * Trade item payment methods
   */
  paymentMethods: ITradePaymentMethod[];

  /**
   * Trade item network
   */
  network: ITradeNetwork;

  /**
   * Trade item account number
   */
  accountNumber?: string;

  /**
   * Trade item terms
   */
  terms?: string;
}

export interface ICreateTradeItemInput extends ICreateUserTradeItemInput {
  /**
   * Trade item seller user ID
   */
  sellerId: string;

  /**
   * Trade item status
   */
  status: ITradeItemStatus;
}

export interface IUpdateUserTradeItemInput
  extends Partial<ICreateUserTradeItemInput> {}

export interface IUpdateTradeItemInput extends Partial<ICreateTradeItemInput> {}

export interface ICreateTradeOrderInput {
  /**
   * Trade order item ID
   */
  itemId: string;
}

export interface IUpdateTradeOrderStatusInput {
  /**
   * Trade order status
   */
  status: ITradeOrderStatus;
}

export interface ITradeOrderCountOutput {
  count: number;
}

export interface ITradeOrderPaymentProof extends IEntityDates {
  /**
   * Trade order payment proof ID
   */
  id: string;

  /**
   * Trade order ID
   */
  orderId: string;

  /**
   * Image full ID
   */
  imageFullId: string;

  /**
   * Image thumbnail ID
   */
  imageThumbnailId: string;

  /**
   * Image full object
   */
  imageFull: IFile | Promise<IFile>;

  /**
   * Image thumbnail object
   */
  imageThumbnail: IFile | Promise<IFile>;
}

export interface ITradeOrderPaymentProofFilter {
  /**
   * Trade order ID
   */
  orderId?: string;
}

export interface ICreateTradeOrderPaymentProofInput {
  /**
   * Image full ID
   */
  imageFullId: string;

  /**
   * Image thumbnail ID
   */
  imageThumbnailId: string;
}

export interface ITradeUserStats {
  sellers: number;
  buyers: number;
}

export interface ITradeOrdersStats {
  count: number;
  points: number;
}
