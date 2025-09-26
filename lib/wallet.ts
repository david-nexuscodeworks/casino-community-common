import { IExchangeOrderStatus } from './exchange';
import { IEntityDateRange, IEntityDates } from './date';
import { IGiftStatus } from './gift';
import { IShopOrderStatus } from './shop';
import { ITradeOrderStatus } from './trade';
import { IUser, IUserFilter } from './user';
import { IVinusApiTransferDirection, IVinusBetEntryFilter } from './vinus';
import { INumberRange } from './range';
import { IUserPointFilter } from './point';
import {
  ITournamentBudget,
  ITournamentBudgetWeek,
  ITournamentBudgetWeekParticipantSummary,
} from './tournament';
import { IPartnerCategory } from './partner';

export type IWalletType = 'community' | 'tournament' | 'game';

export type IWalletTemplateName = 'community' | 'tournament' | 'game';

export type IWalletCurrency =
  | 'PTS' // points
  | 'KRW' // Korean Won
  | 'USDT'; // USDT

/**
 * Wallet values are always in cents to easily handle decimals.
 * For example, 123.75 is stored as int(12375).
 *
 * You should always transform the values between the API and UI.
 * Divide by 100 to get the formatted value, multiply by 100 to get the value in cents.
 */
export interface IWallet extends IEntityDates {
  /**
   * Wallet ID
   */
  id: string;

  /**
   * Wallet owner user ID
   */
  userId: string;

  /**
   * Wallet last entry ID
   */
  lastEntryId?: string;

  /**
   * Wallet name
   */
  name: string;

  /**
   * Wallet type
   */
  type: IWalletType;

  /**
   * Wallet currency
   */
  currency: IWalletCurrency;

  /**
   * Wallet total value in cents
   */
  total: number;

  /**
   * Wallet daily total value in cents
   */
  dailyTotal: number;

  /**
   * Wallet weekly total value in cents
   */
  weeklyTotal: number;

  /**
   * Wallet monthly total value in cents
   */
  monthlyTotal: number;

  /**
   * The date when the wallet was last reconciled
   */
  reconciledAt?: Date;

  /**
   * Related user object
   */
  user: IUser | Promise<IUser>;
}

export type IWalletEntryContextTemplate =
  | 'user-points-to-wallet' // experience points to community points
  | 'exchange-order' // exchange order payments and refunds
  | 'gift' // gift order payments and refunds
  | 'shop-order' // shop order payments and refunds
  | 'trade-order' // trade order payments and refunds
  | 'wallet-to-wallet' // cross-wallet transfers
  | 'vinus-bet' // Vinus Gaming bets and wins
  | 'vinus-transfer' // Vinus Gaming transfer
  | 'manual' // manual entries
  | 'bulk-upload' // bulk upload entries
  | 'adjustment' // adjustment entries
  | 'system'; // system entries

export interface IWalletEntryContextUserPointsToWalletParameters {
  /**
   * User point ID
   */
  userPointId: string;

  /**
   * Entity ID related to the performed activity
   */
  activityId?: string;

  /**
   * Type of activity that earned the point
   */
  activityType: string;
}

export interface IWalletEntryContextWalletToWalletParameters {
  sourceWalletId: string;
}

export interface IWalletEntryContextExchangeOrderParameters {
  exchangeOrderId: string;
  sourcePartnerId?: string;
  destinationPartnerId?: string;
  sourcePartnerRate?: number;
  destinationPartnerRate?: number;
  status: IExchangeOrderStatus;
}

export interface IWalletEntryContextGiftParameters {
  giftId: string;
  status: IGiftStatus;
}

export interface IWalletEntryContextShopOrderParameters {
  shopItemId: string;
  shopOrderId: string;
  status: IShopOrderStatus;
}

export interface IWalletEntryContextTradeOrderParameters {
  tradeOrderId: string;
  actorUserId?: string;
  status: ITradeOrderStatus;
}

export interface IWalletEntryContextVinusBetParameters {
  timestamp: number;
  betEntryId: string;
  transactionId: string;
  amount?: number;
}

export interface IWalletEntryContextVinusTransferParameters {
  direction: IVinusApiTransferDirection;
  amount: number;
}

export interface IWalletEntryContextManualParameters {
  remarks: string;
  receipt?: string;
  tournament?: IWalletEntryContextManualTournamentBudgetWeekParticipant;
}

export interface IWalletEntryContextBulkUploadParameters
  extends IWalletEntryContextManualParameters {
  fileId: string;
}

export interface IWalletEntryContextAdjustmentParameters {
  remarks: string;
}

export type IWalletEntryContextParameters =
  | IWalletEntryContextUserPointsToWalletParameters
  | IWalletEntryContextExchangeOrderParameters
  | IWalletEntryContextGiftParameters
  | IWalletEntryContextShopOrderParameters
  | IWalletEntryContextTradeOrderParameters
  | IWalletEntryContextWalletToWalletParameters
  | IWalletEntryContextVinusBetParameters
  | IWalletEntryContextVinusTransferParameters
  | IWalletEntryContextManualParameters
  | IWalletEntryContextBulkUploadParameters
  | IWalletEntryContextAdjustmentParameters;

export interface IWalletEntryContext<
  Parameters extends IWalletEntryContextParameters,
> {
  template: IWalletEntryContextTemplate;
  parameters: Parameters;
}

export interface IWalletEntryContextManualTournamentBudgetWeekParticipant
  extends ITournamentBudgetWeekParticipantSummary {
  /**
   * Year number
   */
  year: number;

  /**
   * 1-indexed month number. Example: 1-31
   */
  month: number;

  /**
   * 0-indexed week number. Example 0-6
   */
  week: number;
}

/**
 * Wallet values are always in cents to easily handle decimals.
 * For example, 123.75 is stored as int(12375).
 *
 * You should always transform the values between the API and UI.
 * Divide by 100 to get the formatted value, multiply by 100 to get the value in cents.
 */
export interface IWalletEntry extends IEntityDates {
  /**
   * Wallet entry ID
   */
  id: string;

  /**
   * Wallet ID
   */
  walletId: string;

  /**
   * Wallet parent entry ID
   */
  parentId?: string;

  /**
   * Wallet entry actor user ID
   */
  actorId?: string;

  /**
   * Wallet entry transaction ID
   */
  transactionId: string;

  /**
   * Wallet entry context
   */
  context: IWalletEntryContext<IWalletEntryContextParameters>;

  /**
   * Wallet entry serial number
   */
  serialNumber: number;

  /**
   * Wallet entry amount in cents
   */
  amount: number;

  /**
   * Wallet entry related wallet object
   */
  wallet: IWallet | Promise<IWallet>;
}

export interface IWalletLock {
  /**
   * Wallet last entry ID
   */
  lastEntryId?: string;
}

export interface IWalletDiscrepancy extends IEntityDates {
  /**
   * Wallet discrepancy ID
   */
  id: string;

  /**
   * Wallet ID
   */
  walletId: string;

  /**
   * Wallet entry ID where discrepancy is found
   */
  entryId: string;
}

export interface IWalletSnapshot extends IEntityDates {
  /**
   * Wallet snapshot ID
   */
  id: string;

  /**
   * Wallet ID
   */
  walletId: string;

  /**
   * Wallet snapshot total
   */
  total: number;

  /**
   * Wallet snapshot max
   */
  max: number;

  /**
   * Related wallet object
   */
  wallet: IWallet | Promise<IWallet>;
}

export interface IWalletEntrySummary {
  additions: number;
  deductions: number;
  total: number;
}

export interface IWalletEntrySummaryReference {
  ref: string;
  result: IWalletEntrySummary;
}

export type IWalletCounterField = keyof Pick<
  IWallet,
  'total' | 'dailyTotal' | 'weeklyTotal' | 'monthlyTotal'
>;

export interface IWalletFilter {
  /**
   * Wallet owner user ID
   */
  userId?: string;

  /**
   * Wallet type
   */
  type?: IWalletType;

  /**
   * Wallet currency
   */
  currency?: IWalletCurrency;
}

export interface IWalletEntryFilter {
  /**
   * Wallet owner user ID
   */
  userId?: string;

  /**
   * Wallet ID
   */
  walletId?: string;

  /**
   * Wallet entry actor user ID
   *
   * This is useful for manual wallet entries where we record which
   * user has created the wallet entry.
   */
  actorId?: string;

  /**
   * Wallet entry transaction ID
   */
  transactionId?: string;

  /**
   * Wallet entry amount range
   */
  amount?: INumberRange;

  /**
   * Wallet entry context
   */
  context?: IWalletEntryContextFilter;

  /**
   * Wallet entry related entities
   */
  relation?: IWalletEntryRelationFilter;

  /**
   * Wallet entry lookup entities
   */
  lookup?: IWalletEntryLookupFilter;

  /**
   * Wallet entry created at date range
   */
  createdAt?: IEntityDateRange;
}

export interface IWalletEntryReferenceFilter {
  ref: string;
  entry: IWalletEntryFilter;
}

export interface IWalletEntryBatchFilter {
  inputs: IWalletEntryReferenceFilter[];
}

export interface IWalletEntrySummaryPerUserFilter {
  /**
   * Wallet entry created at date range
   */
  createdAt: IEntityDateRange;
}

export interface IWalletEntryContextFilter
  extends Omit<
    IWalletEntryContext<IWalletEntryContextParameters>,
    'parameters'
  > {
  parameters?: Partial<IWalletEntryContextParameters>;
}

export interface IWalletEntryRelationExchangeOrderParameters {
  sourceWallet?: IWalletFilter;
  destinationWallet?: IWalletFilter;
}

export interface IWalletEntryRelationFilter {
  user?: IUserFilter;
  point?: IUserPointFilter;
  wallet?: IWalletFilter;
  exchangeOrder?: IWalletEntryRelationExchangeOrderParameters;
  vinusBetEntry?: IVinusBetEntryFilter;
}

export interface IWalletEntryLookupFilter {
  partnerCategory?: IPartnerCategory;
}

export interface IWalletDiscrepancyFilter {
  /**
   * Wallet owner user ID
   */
  userId?: string;

  /**
   * Wallet ID
   */
  walletId?: string;
}

export interface IWalletLeaderFilter {
  /**
   * Wallet user
   */
  user?: IUserFilter;

  /**
   * Wallet type
   */
  type?: IWalletType;

  /**
   * Wallet snapshot created at date
   */
  period?: IEntityDateRange;
}

export interface IWalletLeaderRanking {
  /**
   * User ID
   */
  userId: string;

  /**
   * Wallet ID
   */
  walletId: string;

  /**
   * Ranking against other leaders
   */
  rank: number;

  /**
   * Wallet snapshot total
   */
  total: number;

  /**
   * Wallet snapshot max
   */
  max: number;
}

export interface ICreateWalletFromTemplateInput {
  userId: string;

  templateName: IWalletTemplateName;
}

export interface ICreateManualWalletEntryInput
  extends IWalletEntryContextManualParameters {
  /**
   * Wallet entry amount in cents
   */
  amount: number;
}

export interface ICreateWalletEntryBulkUploadInput {
  fileId: string;

  type?: string;
}

export interface IWalletEntryBulkUploadField<T = string> {
  id?: string;
  value: T;
}

export interface IWalletEntryBulkUploadEntry {
  /**
   * User username
   */
  user: IWalletEntryBulkUploadField;

  /**
   * Wallet name
   */
  wallet: IWalletEntryBulkUploadField<IWalletType>;

  /**
   * Wallet entry amount
   */
  amount: number;

  /**
   * Wallet entry remarks
   */
  remarks: string;

  /**
   * Wallet entry receipt
   */
  receipt?: string;

  /**
   * Tournament year
   */
  tournamentYear?: string;

  /**
   * Tournament month
   */
  tournamentMonth?: string;

  /**
   * Tournament week
   */
  tournamentWeek?: string;

  /**
   * Tournament P to G
   */
  tournamentPtoG?: string;

  /**
   * Tournament total bet amount
   */
  tournamentTotalBetAmount?: string;

  /**
   * Tournament winnings
   */
  tournamentWinnings?: string;
}

export interface ISetWalletEntryBulkUploadOptionsInput {
  context?: ISetWalletEntryBulkUploadContextInput;
}

export interface ISetWalletEntryBulkUploadContextInput {
  tournamentBudgetWeekId?: string;
}

export interface IWalletEntryBulkUploadSynthesizedEntry
  extends ICreateManualWalletEntryInput {
  /**
   * User object
   */
  user: IUser;

  /**
   * Wallet object
   */
  wallet: IWallet;

  /**
   * Related objects
   */
  relations?: {
    tournamentBudget?: ITournamentBudget;
    tournamentBudgetWeek?: ITournamentBudgetWeek;
  };
}

export type IWalletEntryBulkUploadInputType =
  | 'wallet'
  | 'tournament-statistics';

export interface IWalletEntryBulkUploadSynthesisResult {
  fileId: string;
  type: IWalletEntryBulkUploadInputType;
  entries: PromiseSettledResult<IWalletEntryBulkUploadSynthesizedEntry>[];
}

export interface IWalletEntryBulkUploadCompletedResult {
  results: PromiseSettledResult<IWalletEntry>[];
}

export interface IWalletEntriesStats {
  count: number;
  users: number;
}
