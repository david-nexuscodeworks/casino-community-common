import { IUser } from './user';
import { IEntityDateRange, IEntityDates } from './date';

export interface IUserStat extends IEntityDates {
  /**
   * User daily stats ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Stats date
   */
  date: Date;

  /**
   * User attendance
   */
  attendances: number;

  /**
   * User posts count
   */
  posts: number;

  /**
   * User comments count
   */
  comments: number;
}

export interface IUserRanking extends IEntityDates {
  /**
   * User ranking ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * User score
   */
  score: number;

  /**
   * User ranking breakdown
   */
  breakdown: IUserRankingBreakdown;

  /**
   * User object
   */
  user: IUser | Promise<IUser>;
}

export interface IUserRankingBreakdown {
  attendances: number;
  posts: number;
  comments: number;
}

export interface IUserRankingLabel extends IEntityDates {
  /**
   * User ranking label ID
   */
  id: string;

  /**
   * User ranking label name
   */
  name: string;

  /**
   * User ranking label percentile qualifier
   */
  percentile: number;

  /**
   * Point level background color
   */
  backgroundColor: string;

  /**
   * Point level foreground color
   */
  foregroundColor: string;
}

export interface IUserRankingPlacement extends IEntityDates {
  /**
   * User ranking placement ID
   */
  id: string;

  /**
   * User ranking placement related user ID
   */
  userId: string;

  /**
   * User ranking placement related ranking ID
   */
  rankingId: string;

  /**
   * User ranking placement related label ID
   */
  labelId: string;

  /**
   * User ranking placement related user entity
   */
  user: IUser | Promise<IUser>;

  /**
   * User ranking placement related ranking entity
   */
  ranking: IUserRanking | Promise<IUserRanking>;

  /**
   * User ranking placement related label entity
   */
  label: IUserRankingLabel | Promise<IUserRankingLabel>;
}

export interface IUserRankingPlacementFilter {
  createdAt?: IEntityDateRange;
}

export interface IWebsiteStats {
  users: number;
  posts: number;
  comments: number;
  points: number;
}
