import { IEntityDates } from './date';

/**
 * Represents the ledger-like entries of collected points
 */
export interface IUserPointEntry extends IEntityDates {
  /**
   * User point entry ID
   */
  id: string;

  /**
   * User point parent ID
   */
  parentId?: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * User ID that performed the point entry
   */
  actorUserId?: string;

  /**
   * Entity ID related to the performed activity
   */
  activityId?: string;

  /**
   * Type of activity that earned the point
   */
  activityType: string;

  /**
   * User point entry serial number by user
   */
  serialNumber: number;

  /**
   * Amount of point earned for the activity
   */
  amount: number;
}

export interface ILogUserPoint {
  /**
   * User ID
   */
  userId: string;

  /**
   * User ID that performed the point entry
   */
  actorUserId?: string;

  /**
   * Entity ID related to the performed activity
   */
  activityId?: string;

  /**
   * Type of activity that earned the point
   */
  activityType: string;

  /**
   * Amount of point earned for the activity
   */
  amount: number;
}

export interface IUserPointLock {
  lastPointEntryId?: string;
}

export interface ICreateUserPointInput {
  /**
   * Amount of point earned for the activity
   */
  amount: number;
}

/**
 * Represents the computed total user points
 */
export interface IUserPoint extends IEntityDates {
  /**
   * User point ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Last point entry ID
   */
  lastPointEntryId?: string;

  /**
   * Total user points
   */
  totalPoints: number;

  /**
   * Total user points for the day
   */
  dailyTotalPoints: number;

  /**
   * Total user points for the week
   */
  weeklyTotalPoints: number;

  /**
   * Total user points for the month
   */
  monthlyTotalPoints: number;

  /**
   * Acquired level name
   */
  levelName?: string;

  /**
   * Acquired level number
   */
  levelNumber?: number;

  /**
   * Acquired level points start
   */
  levelPointsStart?: number;

  /**
   * Acquired level points end
   */
  levelPointsEnd?: number;

  /**
   * Acquired level background color
   */
  levelBackgroundColor?: string;

  /**
   * Acquired level foreground color
   */
  levelForegroundColor?: string;

  /**
   * The date when this user point was last reconciled
   */
  reconciledAt: Date;
}

export interface IUserPointFilter {
  /**
   * Acquired level name
   */
  levelName?: string;

  /**
   * Acquired level number
   */
  levelNumber?: number;
}

export interface IUserPointDiscrepancy extends IEntityDates {
  /**
   * User point discrepancy ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * User point entry ID where the discrepancy was found
   */
  cursorId: string;
}

export interface IUserPointContributorQualifier<T = Record<string, any>> {
  key: keyof T;
  value: string | number | boolean;
}

export type IUserPointContributorCounter = 'time' | 'quantity';

export interface IUserPointContributor extends IEntityDates {
  /**
   * Point contributor ID
   */
  id: string;

  /**
   * Point contributor name
   */
  name: string;

  /**
   * Point contributor value
   */
  value: number;

  /**
   * Point contributor cooldown before collecting points
   * from the same pointable again
   */
  cooldown: number;

  /**
   * Point contributor limit after which it will stop collecting
   * points from the same pointable again
   */
  limit: number;

  /**
   * Point contributor counter type
   */
  counter: IUserPointContributorCounter;

  /**
   * Point contributor qualifiers
   */
  qualifiers: IUserPointContributorQualifier[];
}

export type IPointableActionNames = string[];

export interface ICreateUserPointContributorInput {
  /**
   * Point contributor name
   */
  name: string;

  /**
   * Point contributor value
   */
  value: number;

  /**
   * Point contributor cooldown before collecting points
   * from the same pointable again
   */
  cooldown: number;

  /**
   * Point contributor limit after which it will stop collecting
   * points from the same pointable again
   */
  limit: number;

  /**
   * Point contributor counter type
   */
  counter: IUserPointContributorCounter;

  /**
   * Point contributor qualifiers
   */
  qualifiers: IUserPointContributorQualifier[];
}

export interface IUpdateUserPointContributorInput
  extends Partial<Omit<ICreateUserPointContributorInput, 'name'>> {}

export interface IUserPointLevel extends IEntityDates {
  /**
   * Point level ID
   */
  id: string;

  /**
   * Point level number
   */
  number: number;

  /**
   * Point level name
   */
  name: string;

  /**
   * Point level minimum points to qualify
   */
  points: number;

  /**
   * Point level background color
   */
  backgroundColor: string;

  /**
   * Point level foreground color
   */
  foregroundColor: string;
}

export interface ICreateUserPointLevelInput {
  /**
   * Point level number
   */
  number: number;

  /**
   * Point level name
   */
  name: string;

  /**
   * Point level minimum points to qualify
   */
  points: number;

  /**
   * Point level background color
   */
  backgroundColor: string;

  /**
   * Point level foreground color
   */
  foregroundColor: string;
}

export interface IUpdateUserPointLevelInput
  extends Partial<ICreateUserPointLevelInput> {}
