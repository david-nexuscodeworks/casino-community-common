import { IPlayer } from './game';
import { IEntityDateRange, IEntityDates } from './date';
import { IPartnerGameParameters, IPartnerParameters } from './partner';

export type IVinusCallbackCommand =
  | 'authenticate'
  | 'balance'
  | 'bet'
  | 'sports-bet'
  | 'sports-bet-change'
  | 'sports-bet-commit'
  | 'bet-win'
  | 'win'
  | 'sports-win'
  | 'win-add'
  | 'bonus'
  | 'bonusWin'
  | 'jackpotWin'
  | 'promoWin'
  | 'cancel'
  | 'sports-cancel';

export type IVinusCallbackCheck =
  | '11' // Check provided token
  | '21' // Check user existence
  | '22' // Check if user is active
  | '31' // Check user money
  | '41' // Check if the transaction has already been processed
  | '51' // Check if the transaction has already been processed
  | '42' // Check if transaction exists
  | '52'; // Check if transaction exists

export interface IVinusBetEntry extends IEntityDates {
  /**
   * Vinus bet entry ID
   */
  id: string;

  /**
   * Vinus bet entry related player ID
   */
  playerId: string;

  /**
   * Vinus bet entry transaction ID
   */
  transactionId: string;

  /**
   * Vinus bet entry type
   */
  type: IVinusBetEntryType;

  /**
   * Vinus method
   */
  method: IVinusMethod;

  /**
   * Vinus bet amount in cents
   */
  amount: number;

  /**
   * Vinus bet entry parameters
   */
  parameters: Record<string, any>;

  /**
   * Vinus bet entry timestamp
   */
  timestamp: number;

  /**
   * Player object
   */
  player: IPlayer | Promise<IPlayer>;
}

export type IVinusBetEntryType = 'BET' | 'WIN' | 'CANCEL' | 'REFUND';

export interface IVinusPlayGame {
  result: number;
  url: string;
}

export interface IVinusBetEntryFilter {
  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Player ID
   */
  playerId?: string;

  /**
   * User ID
   */
  userId?: string;

  /**
   * Vinus bet entry transaction ID
   */
  transactionId?: string;

  /**
   * Vinus bet entry type
   */
  type?: IVinusBetEntryType;

  /**
   * Vinus method
   */
  method?: IVinusMethod;

  /**
   * Vinus bet entry parameters
   */
  parameters?: IVinusBetEntryParametersFilter;

  /**
   * Vinus bet entry related
   */
  related?: IVinusBetEntryRelatedFilter;

  /**
   * Created at range
   */
  createdAt?: IEntityDateRange;
}

export interface IVinusBetEntryReferenceFilter {
  ref: string;
  entry: IVinusBetEntryFilter;
}

export interface IVinusBetEntryBatchFilter {
  inputs: IVinusBetEntryReferenceFilter[];
}

export interface IVinusBetEntrySummaryReference {}

export interface IVinusBetEntryParametersFilter {
  gameId?: string;

  game?: string;

  vendor?: string;
}

export interface IVinusBetEntryRelatedFilter {
  partnerName?: string;

  partnerCategory?: string;

  userName?: string;
}

export interface IVinusBetEntrySummary {
  amount: number;
}

export interface IVinusBetEntrySummaryReference {
  ref: string;
  result: IVinusBetEntrySummary;
}

export type IVinusMethod = 'transfer' | 'seamless';

export type IVinusPlatform = 'WEB' | 'MOBILE';

export type IVinusStrategies =
  | 'token:uuid' // Use UUID in user tokens
  | 'token:nanoid' // Use nanoid in user tokens (for providers with length restrictions)
  | 'play:v1' // Use v1 of play game API call
  | 'play:v2' // Use v2 of play game API call
  | 'balance:v1' // Use v1 of balance API calls
  | 'balance:v2'; // Use v2 of balance API calls

export interface IVinusParameters extends IPartnerParameters {
  vendor: string;
  methods: IVinusMethod[];
  lobby: boolean;
  iframe: boolean;
  strategies: IVinusStrategies[];
}

export interface IVinusGameParameters extends IPartnerGameParameters {
  game: string;
  name: string;
  logo: string;
}

export interface IVinusGameProviderParameters {
  method: IVinusMethod;
  platform: IVinusPlatform;
}

export type IVinusCallbackRequest =
  | Record<string, any>
  | IVinusCallbackRequestCheckToken
  | IVinusCallbackRequestCheckBalance
  | IVinusCallbackRequestCommandBet
  | IVinusCallbackRequestCommandBetWin
  | IVinusCallbackRequestCommandBonus
  | IVinusCallbackRequestCommandCancel;

export interface IVinusCallback<
  T extends IVinusCallbackRequest = Record<string, any>,
> {
  timestamp: number;
  command: IVinusCallbackCommand;
  check: IVinusCallbackCheck[];
  data: T;
}

export interface IVinusCallbackRequestCheckToken {
  token: string;
}

export interface IVinusCallbackRequestCheckBalance {
  amount: string;
}

export interface IVinusCallbackRequestCheckTransaction {
  transaction_id: string;
}

export interface IVinusCallbackRequestUser {
  user_id: string;
}

export interface IVinusCallbackRequestCommandBet {
  user_id: string;
  transaction_id: string;
  game_id: string;
  game_type: string;
  game_sort: string;
  vendor: string;
  round_id: string;
  amount: number;
  game: string;
  transfer?: 'Y';
}

export interface IVinusCallbackRequestCommandBetWin
  extends IVinusCallbackRequestCommandBet {
  bet: number;
  win: number;
}

export interface IVinusCallbackRequestCommandWin {
  user_id: string;
  transaction_id: string;
  game_id: string;
  round_id: string;
  game: string;
  amount: number;
  transfer?: 'Y';
}

export interface IVinusCallbackRequestCommandBonus {
  user_id: string;
  transaction_id: string;
  round_id: string;
  game_id: string;
  game_sort: string;
  vendor: string;
  amount: number;
  transfer?: 'Y';
}

export interface IVinusCallbackRequestCommandCancel {
  user_id: string;
  transaction_id: string;
}

export type IVinusCallbackResponse =
  | IVinusCallbackResponseUser
  | IVinusCallbackResponseBalance;

export interface IVinusCallbackResponseUser {
  user_id: string;
  user_username: string;
  user_nickname: string;
  balance: number;
}

export interface IVinusCallbackResponseBalance {
  balance: number;
}

export interface IVinusApiBalanceRequest {
  userid: string;
  vendor: string;
}

export interface IVinusApiBalanceResponse {
  code: number;
  balance: number;
}

export interface IVinusApiChargeBalanceRequest {
  userid: string;
}

export interface IVinusApiChargeBalanceResponse {
  result: number;
  charge: number;
  balance: number;
}

export interface IVinusApiTransferRequest extends IVinusApiBalanceRequest {
  amount: number;
}

export type IVinusApiTransferDirection = 'deposit' | 'withdraw';

export interface IVinusApiPlayGameRequest extends IVinusGameProviderParameters {
  token: string;
  vendor: string;
  game: string;
  balance?: number;
}

export interface IVinusUserBalance {
  balance: number;
}

export interface IVinusReconcileBalance {
  userId: string;
  partnerId: string;
}
