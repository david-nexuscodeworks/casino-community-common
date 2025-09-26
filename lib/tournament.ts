import { IWalletCurrency, IWalletEntryBulkUploadField } from './wallet';
import { IEntityDateRange, IEntityDates } from './date';
import { IUser, IUserFilter } from './user';
import { IPartner, IPartnerCategory } from './partner';

export interface ITournamentBudget extends IEntityDates {
  /**
   * Tournament budget ID
   */
  id: string;

  /**
   * Tournament budget creator user ID
   */
  creatorId: string;

  /**
   * Tournament budget updator user ID
   */
  updatorId: string;

  /**
   * Tournament budget date
   */
  date: Date;

  /**
   * Tournament budget creator user
   */
  creator: IUser | Promise<IUser>;

  /**
   * Tournament budget creator user
   */
  updator: IUser | Promise<IUser>;
}

export interface ICreateTournamentBudgetInput {
  /**
   * Tournament budget date
   */
  date: Date;
}

export interface IUpdateTournamentBudgetInput
  extends Partial<ICreateTournamentBudgetInput> {}

export interface ITournamentBudgetFilter {
  /**
   * Tournament budget date
   */
  date?: IEntityDateRange;
}

export interface ITournamentBudgetWeek extends IEntityDates {
  /**
   * Tournament budget week ID
   */
  id: string;

  /**
   * Tournament budget week creator user ID
   */
  creatorId: string;

  /**
   * Tournament budget week updator user ID
   */
  updatorId: string;

  /**
   * Tournament budget ID
   */
  budgetId: string;

  /**
   * Tournament budget week winner user ID
   */
  winnerId?: string;

  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Tournament name for the week
   */
  name?: string;

  /**
   * Company name related to this week tournament
   */
  company?: string;

  /**
   * Giveaway name related to this week tournament
   */
  giveaway?: string;

  /**
   * Tournament budget week number
   */
  week: number;

  /**
   * Designates this week when the monthly tournament was held
   */
  designated: boolean;

  /**
   * Tournament budget week currency
   */
  currency: IWalletCurrency;

  /**
   * Tournament budget week amount
   */
  amount: number;

  /**
   * Tournament budget week creator user
   */
  creator: IUser | Promise<IUser>;

  /**
   * Tournament budget week creator user
   */
  updator: IUser | Promise<IUser>;

  /**
   * Tournament budget week winner user
   */
  winner?: IUser | Promise<IUser>;

  /**
   * Tournament budget week partner
   */
  partner?: IPartner | Promise<IPartner>;
}

export interface ICreateTournamentBudgetWeekInput {
  /**
   * Tournament budget ID
   */
  budgetId: string;

  /**
   * Tournament budget week winner user ID
   */
  winnerId?: string;

  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Tournament name for the week
   */
  name?: string;

  /**
   * Company name related to this week tournament
   */
  company?: string;

  /**
   * Giveaway name related to this week tournament
   */
  giveaway?: string;

  /**
   * Tournament budget week number
   */
  week: number;

  /**
   * Designates this week when the monthly tournament was held
   */
  designated: boolean;

  /**
   * Tournament budget week currency
   */
  currency: IWalletCurrency;

  /**
   * Tournament budget week amount
   */
  amount: number;
}

export interface IUpdateTournamentBudgetWeekInput
  extends Partial<ICreateTournamentBudgetWeekInput> {}

export interface ITournamentBudgetWeekFilter {
  /**
   * Tournament budget ID
   */
  budgetId?: string;

  /**
   * Tournament budget week winner user ID
   */
  winnerId?: string;

  /**
   * Tournament budget week number
   */
  week?: number;

  /**
   * Designated week when the monthly tournament was held
   */
  designated?: boolean;
}

export interface ITournamentBudgetWeekParticipantParameters {
  pToG: number;

  totalBetAmount: number;

  winnings: number;

  giveaway: string;
}

export interface ITournamentBudgetWeekParticipant extends IEntityDates {
  /**
   * Tournament budget week participant ID
   */
  id: string;

  /**
   * Tournament budget week ID
   */
  weekId: string;

  /**
   * Tournament budget week participant user ID
   */
  userId: string;

  /**
   * Tournament budget week participant parameters
   */
  parameters: ITournamentBudgetWeekParticipantParameters;

  /**
   * Tournament budget week
   */
  week: ITournamentBudgetWeek | Promise<ITournamentBudgetWeek>;

  /**
   * Tournament budget week participant user
   */
  user: IUser | Promise<IUser>;
}

export interface ICreateTournamentBudgetWeekParticipantInput {
  /**
   * Tournament budget week ID
   */
  weekId: string;

  /**
   * Tournament budget week participant user ID
   */
  userId: string;

  /**
   * Tournament budget week participant parameters
   */
  parameters: ITournamentBudgetWeekParticipantParameters;
}

export interface IUpdateTournamentBudgetWeekParticipantInput
  extends Partial<
    Omit<ICreateTournamentBudgetWeekParticipantInput, 'weekId' | 'userId'>
  > {}

export interface ITournamentBudgetWeekParticipantFilter {
  /**
   * Tournament budget ID
   */
  budgetId?: string;

  /**
   * Tournament budget week ID
   */
  weekId?: string;

  /**
   * Tournament budget week participant user ID
   */
  userId?: string;
}

export interface ITournamentBudgetWeekParticipantSummary {
  pToG: number;

  totalBetAmount: number;

  winnings: number;
}

export interface ICreateTournamentBudgetWeekParticipantBulkUploadInput {
  fileId: string;
}

export interface ISetTournamentBudgetWeekParticipantBulkUploadOptionsInput {
  context?: ISetTournamentBudgetWeekParticipantBulkUploadContextInput;
}

export interface ISetTournamentBudgetWeekParticipantBulkUploadContextInput {
  tournamentBudgetWeekId?: string;
}

export interface ITournamentBudgetWeekParticipantBulkUploadEntryField<
  T = string,
> {
  id?: string;
  value: T;
}

export interface ITournamentBudgetWeekParticipantBulkUploadEntry {
  /**
   * User username
   */
  user: ITournamentBudgetWeekParticipantBulkUploadEntryField;

  /**
   * Tournament budget year
   */
  year: number;

  /**
   * Tournament budget month
   */
  month: number;

  /**
   * Tournament budget week
   */
  week: number;

  /**
   * Tournament budget participant P > G
   */
  pToG: number;

  /**
   * Tournament budget participant total bet amount
   */
  totalBetAmount: number;

  /**
   * Tournament budget participant winnings
   */
  winnings: number;

  /**
   * Tournament budget participant giveaway
   */
  giveaway: string;
}

export interface ITournamentBudgetWeekParticipantBulkUploadSynthesizedEntry
  extends ICreateTournamentBudgetWeekParticipantInput {}

export interface ITournamentBudgetWeekParticipantBulkUploadSynthesisResult {
  fileId: string;
  entries: PromiseSettledResult<ITournamentBudgetWeekParticipantBulkUploadSynthesizedEntry>[];
}

export interface ITournamentBudgetWeekParticipantBulkUploadCompletedResult {
  results: PromiseSettledResult<ITournamentBudgetWeekParticipant>[];
}

export interface ITournamentStatisticsFilter {
  /**
   * Tournament budget week ID
   */
  tournamentBudgetWeekId?: string;

  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Partner category
   */
  partnerCategory?: IPartnerCategory;

  /**
   * Inclusive dates for statistics
   */
  date?: IEntityDateRange;

  /**
   * Filter statistics by user
   */
  user?: IUserFilter;
}

export interface ITournamentStatistics {
  rank: number;
  user: IUser;

  partner: {
    id: string;
    name: string;
    categories: string[];
  };

  betting: {
    pToG: number;
    bets: number;
    score: number;
  };

  attendance: {
    days: number;
    score: number;
  };

  tournament: {
    points: number;
    prize: number;
  };
}

export interface ITournamentStatisticsComputationParams {
  /**
   * Distribution of prizes per rank
   *
   * Array indices correspond to the rank while the values correspond to the distribution.
   * Values are represented by percentage range from 0 - 1.
   *
   * Example: [0.5, 0.2, 0.15, 0.1, 0.05]
   *  Rank  ->  Percentage
   *  1     ->  50%
   *  2     ->  20%
   *  3     ->  15%
   *  4     ->  10%
   *  5     ->  5%
   */
  prizeDistribution: number[];
}

export interface ITournamentStatisticsComputation {
  /**
   * Tournament statistics computation ID
   */
  id: string;

  /**
   * Tournament statistics computation params
   */
  params: ITournamentStatisticsComputationParams;

  /**
   * Tournament statistics computation default flag
   */
  default: boolean;
}

export interface ICreateTournamentStatisticsComputation {
  /**
   * Tournament statistics computation params
   */
  params: ITournamentStatisticsComputationParams;

  /**
   * Tournament statistics computation default flag
   */
  default: boolean;
}

export interface IUpdateTournamentStatisticsComputation
  extends Partial<ICreateTournamentStatisticsComputation> {}

export interface ITournamentStatisticsWalletEntryBulkUploadEntry {
  rank: string;

  user: IWalletEntryBulkUploadField;

  bettingPtoG: string;

  bettingTotal: string;

  bettingScore: string;

  attendanceDays: string;

  attendanceScore: string;

  tournamentPoints: string;

  tournamentPrize: string;

  tournamentYear: string;

  tournamentMonth: string;

  tournamentWeek: string;

  remarks: string;

  receipt: string;
}
