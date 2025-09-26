import { IVinusGameProviderParameters } from './vinus';
import { IEntityDates } from './date';
import { IPartner, IPartnerCategory } from './partner';
import { IUser } from './user';
import { IWallet } from './wallet';

export interface IPlayer extends IEntityDates {
  /**
   * Player ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Partner ID
   */
  partnerId: string;

  /**
   * Wallet ID
   */
  walletId: string;

  /**
   * Nano ID
   */
  nanoId: string;

  /**
   * User object
   */
  user: IUser | Promise<IUser>;

  /**
   * Partner object
   */
  partner: IPartner | Promise<IPartner>;

  /**
   * Wallet object
   */
  wallet: IWallet | Promise<IWallet>;
}

export interface IPlayerFilter {
  /**
   * User ID
   */
  userId?: string;

  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Partner category
   */
  partnerCategory?: IPartnerCategory;

  /**
   * Wallet ID
   */
  walletId?: string;
}

export interface IRequestPlayerInput {
  partnerId: string;
}

export interface IPlayerStats {
  count: number;
}

export type IStartGameParameters =
  | Record<string, any>
  | IVinusGameProviderParameters;

export interface IStartGameInput<
  T extends IStartGameParameters = IStartGameParameters,
> {
  partnerId?: string;
  partnerGameId?: string;
  parameters: T;
}

export interface IStartGameOutput {
  player: IPlayer;
  url: string;
}
