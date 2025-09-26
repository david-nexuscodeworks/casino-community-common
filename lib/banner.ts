import { IFile } from './file';
import { IEntityDates } from './date';
import { IUser } from './user';

export interface IBannerGroup extends IEntityDates {
  /**
   * Banner group ID
   */
  id: string;

  /**
   * Banner group name
   */
  name: string;

  /**
   * Banner group interval
   */
  interval: number;
}

export interface IBannerGroupFilter {
  /**
   * Banner group name
   */
  name?: string;
}

export interface ICreateBannerGroupInput {
  /**
   * Banner group name
   */
  name: string;

  /**
   * Banner group interval
   */
  interval: number;
}

export interface IUpdateBannerGroupInput
  extends Partial<ICreateBannerGroupInput> {}

export type IBannerGroupAssignmentTargetType = 'TheSportType' | 'Video';

export interface IBannerGroupAssignment extends IEntityDates {
  /**
   * Banner group assignment ID
   */
  id: string;

  /**
   * Banner group ID
   */
  groupId: string;

  /**
   * Banner group assignment target entity ID
   */
  targetId: string;

  /**
   * Banner group assignment target entity type
   */
  targetType: IBannerGroupAssignmentTargetType;
}

export interface IBannerGroupAssignmentFilter {
  /**
   * Banner group ID
   */
  groupId?: string;

  /**
   * Banner group assignment target entity ID
   */
  targetId?: string;

  /**
   * Banner group assignment target entity type
   */
  targetType?: IBannerGroupAssignmentTargetType;
}

export interface ICreateBannerGroupAssignment {
  /**
   * Banner group ID
   */
  groupId: string;

  /**
   * Banner group assignment target entity ID
   */
  targetId: string;

  /**
   * Banner group assignment target entity type
   */
  targetType: IBannerGroupAssignmentTargetType;
}

export interface IBannerMeta {
  name: string;
  value: string;
}

export interface IBanner extends IEntityDates {
  /**
   * Banner ID
   */
  id: string;

  /**
   * Banner group ID
   */
  groupId?: string;

  /**
   * User ID who created the banner
   */
  userId?: string;

  /**
   * File ID
   */
  fileId: string;

  /**
   * Banner position
   */
  position: string;

  /**
   * Banner interval
   */
  interval?: number;

  /**
   * Banner delay
   */
  delay?: number;

  /**
   * Banner order
   */
  order?: number;

  /**
   * Banner vendor
   */
  vendor?: string;

  /**
   * Banner meta tags
   */
  metas?: IBannerMeta[];

  /**
   * Related banner group
   */
  group?: IBannerGroup | Promise<IBannerGroup>;

  /**
   * User who created the banner
   */
  user?: IUser | Promise<IUser>;

  /**
   * Banner image file
   */
  file: IFile | Promise<IFile>;
}

export interface IBannerFilter {
  /**
   * Banner group ID
   */
  groupId?: string;

  /**
   * User ID who created the banner
   */
  userId?: string;

  /**
   * Position
   */
  position?: string;

  /**
   * Position
   */
  positions?: string[];

  /**
   * Banner vendor
   */
  vendor?: string;
}

export interface ICreateBannerInput {
  /**
   * Banner group ID
   */
  groupId?: string;

  /**
   * File ID
   */
  fileId: string;

  /**
   * Banner position
   */
  position: string;

  /**
   * Banner interval
   */
  interval?: number;

  /**
   * Banner delay
   */
  delay?: number;

  /**
   * Banner order
   */
  order?: number;

  /**
   * Banner vendor
   */
  vendor?: string;

  /**
   * Banner meta tags
   */
  metas?: IBannerMeta[];
}

export interface IUpdateBannerInput extends Partial<ICreateBannerInput> {}
