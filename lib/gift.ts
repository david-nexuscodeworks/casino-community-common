import { IEntityDates } from './date';
import { IUser } from './user';

export type IGiftStatus = 'created' | 'cancelled' | 'accepted' | 'rejected';

export interface IGift extends IEntityDates {
  /**
   * Point gift ID
   */
  id: string;

  /**
   * Point gift sender user ID
   */
  senderId: string;

  /**
   * Point gift recipient user ID
   */
  recipientId: string;

  /**
   * Point gift message
   */
  message: string;

  /**
   * Point gift amount
   */
  amount: number;

  /**
   * Point gift status
   */
  status: IGiftStatus;

  /**
   * Point gift sender user entity
   */
  sender: IUser | Promise<IUser>;

  /**
   * Point gift recipient user entity
   */
  recipient: IUser | Promise<IUser>;
}

export interface IGiftFilter {
  /**
   * Point gift sender user ID
   */
  senderId?: string;

  /**
   * Point gift recipient user ID
   */
  recipientId?: string;

  /**
   * Point gift status
   */
  status?: IGiftStatus;
}

export interface ICreateGiftInput {
  /**
   * Point gift recipient user ID
   */
  recipientId: string;

  /**
   * Point gift message
   */
  message: string;

  /**
   * Point gift amount
   */
  amount: number;
}
