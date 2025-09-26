import { IEntityDates } from './date';
import { IUser } from './user';
import { IFile } from './file';

export type IShopOrderStatus = 'created' | 'fulfilled' | 'cancelled';

export interface IShopItem extends IEntityDates {
  /**
   * Shop item ID
   */
  id: string;

  /**
   * Shop item seller ID
   */
  sellerId: string;

  /**
   * Shop item thumbnail file ID
   */
  thumbnailId?: string;

  /**
   * Shop item category ID
   */
  categoryId?: string;

  /**
   * Shop item product
   */
  product: string;

  /**
   * Shop item title
   */
  title: string;

  /**
   * Shop item description body
   */
  body: string;

  /**
   * Shop item description text
   */
  text: string;

  /**
   * Shop item price
   */
  price: number;

  /**
   * Shop item amount
   *
   * This will be the partner wallet amount value in exchange of the
   * price of this shop item.
   */
  amount: number;

  /**
   * Shop item stocks
   */
  stocks: number;

  /**
   * Shop item sold count
   */
  sold: number;

  /**
   * Shop item seller user
   */
  seller: IUser | Promise<IUser>;

  /**
   * Shop item thumbnail
   */
  thumbnail?: IFile | Promise<IFile>;

  /**
   * Shop item category
   */
  category?: IShopCategory | Promise<IShopCategory>;
}

export interface IShopOrder extends IEntityDates {
  /**
   * Shop item ID
   */
  id: string;

  /**
   * Shop order item ID
   */
  itemId: string;

  /**
   * Shop order buyer ID
   */
  buyerId: string;

  /**
   * Shop order seller ID
   */
  sellerId: string;

  /**
   * Shop order price
   */
  price: number;

  /**
   * Shop item amount
   *
   * This will be the partner wallet amount value in exchange of the
   * price of this shop item.
   */
  amount: number;

  /**
   * Shop order quantity
   */
  quantity: number;

  /**
   * Shop order status
   */
  status: IShopOrderStatus;

  /**
   * Shop order item
   */
  item: IShopItem | Promise<IShopItem>;

  /**
   * Shop order buyer user
   */
  buyer: IUser | Promise<IUser>;

  /**
   * Shop order seller user
   */
  seller: IUser | Promise<IUser>;
}

export interface IShopItemFilter {
  /**
   * Filter for shop item title
   */
  title?: string;

  /**
   * Filter for shop item seller ID
   */
  sellerId?: string;

  /**
   * Filter for shop item category ID
   */
  categoryId?: string;
}

export interface IShopOrderFilter {
  /**
   * Filter for shop item
   */
  itemId?: string;

  /**
   * Filter for shop order buyer
   */
  buyerId?: string;

  /**
   * Filter for shop order seller
   */
  sellerId?: string;

  /**
   * Filter for shop order status
   */
  status?: IShopOrderStatus;
}

export interface IShopOrderStatsFilter extends IShopOrderFilter {
  item?: IShopItemFilter;
}

export interface ICreateShopItemInput {
  /**
   * Shop item seller ID
   */
  sellerId?: string;

  /**
   * Shop item thumbnail file ID
   */
  thumbnailId?: string;

  /**
   * Shop item category
   */
  categoryId?: string;

  /**
   * Shop item product
   */
  product: string;

  /**
   * Shop item title
   */
  title: string;

  /**
   * Shop item description body
   */
  body: string;

  /**
   * Shop item price
   */
  price: number;

  /**
   * Shop item stocks
   */
  stocks: number;
}

export interface IUpdateShopItemInput extends Partial<ICreateShopItemInput> {}

export interface ICreateShopOrderInput {
  /**
   * Shop order item ID
   */
  itemId: string;

  /**
   * Shop order quantity
   */
  quantity: number;
}

export interface IUpdateShopOrderStatusInput {
  /**
   * Shop order status
   */
  status: IShopOrderStatus;
}

export interface IShopCategory extends IEntityDates {
  /**
   * Shop category ID
   */
  id: string;

  /**
   * Shop category name
   */
  name: string;

  /**
   * Shop category ordering
   */
  order: number;
}

export interface IShopCategoryFilter {
  /**
   * Shop category name
   */
  name?: string;
}

export interface ICreateShopCategoryInput {
  /**
   * Shop category name
   */
  name: string;

  /**
   * Shop category ordering
   */
  order: number;
}

export interface IUpdateShopCategoryInput
  extends Partial<ICreateShopCategoryInput> {}

export interface IShopStats {
  count: number;
}
