import { IUser } from './user';
import { IEntityDateRange, IEntityDates } from './date';
import { IFile } from './file';
import { ISponsor } from './sponsor';

export type IMarketingPerformanceEntryType =
  | 'google_ads'
  | 'facebook'
  | 'instagram';

export interface IMarketingPerformanceSchedule extends IEntityDates {
  /**
   * Marketing performance schedule ID
   */
  id: string;

  /**
   * User ID who created the marketing performance schedule
   */
  userId: string;

  /**
   * Marketing performance date
   */
  date: Date;

  /**
   * User who created the marketing performance schedule
   */
  user: IUser | Promise<IUser>;
}

export interface IMarketingPerformanceScheduleFilter {
  /**
   * User ID who created the marketing performance schedule
   */
  userId?: string;

  /**
   * Marketing performance date
   */
  date?: IEntityDateRange;
}

export interface ICreateMarketingPerformanceScheduleInput {
  /**
   * Marketing performance date
   */
  date: Date;
}

export interface IUpdateMarketingPerformanceScheduleInput
  extends Partial<ICreateMarketingPerformanceScheduleInput> {}

export interface IMarketingPerformanceEntry extends IEntityDates {
  /**
   * Marketing performance entry ID
   */
  id: string;

  /**
   * User ID who created the marketing performance entry
   */
  userId: string;

  /**
   * Marketing performance schedule ID
   */
  scheduleId: string;

  /**
   * Marketing performance attachment file ID
   */
  attachmentId?: string;

  /**
   * Marketing performance attachment URL
   */
  attachmentUrl?: string;

  /**
   * Marketing performance entry type
   */
  type: IMarketingPerformanceEntryType;

  /**
   * Marketing performance entry params
   */
  params: IMarketingPerformanceEntryParams;

  /**
   * User who created the marketing performance schedule
   */
  user: IUser | Promise<IUser>;

  /**
   * Related marketing performance schedule
   */
  schedule:
    | IMarketingPerformanceSchedule
    | Promise<IMarketingPerformanceSchedule>;

  /**
   * Related attachment file
   */
  attachment: IFile | Promise<IFile>;
}

export interface IMarketingPerformanceEntryFilter {
  /**
   * User ID who created the marketing performance entry
   */
  userId?: string;

  /**
   * Marketing performance schedule ID
   */
  scheduleId?: string;

  /**
   * Marketing performance entry type
   */
  type?: IMarketingPerformanceEntryType;
}

export interface ICreateMarketingPerformanceEntryInput {
  /**
   * Marketing performance schedule ID
   */
  scheduleId: string;

  /**
   * Marketing performance attachment file ID
   */
  attachmentId?: string;

  /**
   * Marketing performance attachment URL
   */
  attachmentUrl?: string;

  /**
   * Marketing performance entry type
   */
  type: IMarketingPerformanceEntryType;

  /**
   * Marketing performance entry params
   */
  params: IMarketingPerformanceEntryParams;
}

export interface IUpdateMarketingPerformanceEntryInput
  extends Partial<ICreateMarketingPerformanceEntryInput> {}

export interface IMarketingPerformanceEntryParams {
  exposure?: number;
  clicks?: number;
  adCosts?: number;
  previousBalance?: number;
  remainingBalance?: number;
}

export interface IMarketingPerformanceSponsor {
  /**
   * Marketing performance sponsor ID
   */
  id: string;

  /**
   * User ID who created the marketing performance sponsor
   */
  userId: string;

  /**
   * Related marketing performance schedule ID
   */
  scheduleId: string;

  /**
   * Related marketing performance sponsor ID
   */
  sponsorId: string;

  /**
   * Marketing performance params
   */
  params: IMarketingPerformanceSponsorParams;

  /**
   * User who created the marketing performance sponsor
   */
  user: IUser | Promise<IUser>;

  /**
   * Related marketing performance schedule
   */
  schedule:
    | IMarketingPerformanceSchedule
    | Promise<IMarketingPerformanceSchedule>;

  /**
   * Related sponsor
   */
  sponsor: ISponsor | Promise<ISponsor>;
}

export interface IMarketingPerformanceSponsorParams {
  signups?: number;
}

export interface IMarketingPerformanceSponsorFilter {
  /**
   * User ID who created the marketing performance sponsor
   */
  userId?: string;

  /**
   * Related marketing performance schedule ID
   */
  scheduleId?: string;

  /**
   * Related marketing performance sponsor ID
   */
  sponsorId?: string;
}

export interface ISetMarketingPerformanceSponsorInput {
  /**
   * Related marketing performance sponsor ID
   */
  sponsorId: string;

  /**
   * Marketing performance params
   */
  params: IMarketingPerformanceSponsorParams;
}

export interface ICreateMarketingPerformanceSponsorInput
  extends ISetMarketingPerformanceSponsorInput {
  /**
   * Related marketing performance schedule ID
   */
  scheduleId: string;
}

export interface IUpdateMarketingPerformanceSponsorInput
  extends Partial<ICreateMarketingPerformanceSponsorInput> {}

export interface ISetMarketingPerformanceScheduleSponsorBatchInput {
  /**
   * Related marketing performance schedule ID
   */
  scheduleId: string;

  /**
   * Array of sponsors and the corresponding params
   */
  sponsors: ISetMarketingPerformanceSponsorInput[];
}

export interface ISponsorWithMarketingPerformance extends ISponsor {
  marketingPerformance?:
    | IMarketingPerformanceSponsor
    | Promise<IMarketingPerformanceSponsor>;
}
