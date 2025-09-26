import { IUser } from './user';
import { IEntityDateRange, IEntityDates } from './date';
import { IFile } from './file';

export type IComplaintType = 'bilateral' | 'duress';

export interface IComplaintParams {
  birthDay?: Date;
  phoneNumber?: string;
  bankName?: string;
  bankNumber?: string;
  siteName?: string;
  ipAddress?: string;
}

export interface IComplaint extends IEntityDates {
  /**
   * Complaint ID
   */
  id: string;

  /**
   * User who submitted the complaint
   */
  userId: string;

  /**
   * User who was reported
   */
  reportedUserId: string;

  /**
   * Complaint type
   */
  type: IComplaintType;

  /**
   * Complaint parameters
   */
  params: IComplaintParams;

  /**
   * Complaint description
   */
  description: string;

  /**
   * Complaint date
   */
  date: Date;

  /**
   * Complaint related user
   */
  user: IUser | Promise<IUser>;

  /**
   * Complaint related user
   */
  reportedUser: IUser | Promise<IUser>;

  /**
   * Complaint attachments
   */
  attachments: IComplaintAttachment[] | Promise<IComplaintAttachment[]>;
}

export interface IComplaintFilter {
  /**
   * User who submitted the complaint
   */
  userId?: string;

  /**
   * User who was reported
   */
  reportedUserId?: string;

  /**
   * User who was reported
   */
  reportedUserName?: string;

  /**
   * Complaint type
   */
  type?: IComplaintType;

  /**
   * Complaint parameters
   */
  params?: IComplaintParams;

  /**
   * Complaint date
   */
  date?: IEntityDateRange;

  /**
   * Complaint creation date
   */
  createdAt?: IEntityDateRange;
}

export interface ICreateComplaintInput {
  /**
   * User who was reported
   */
  reportedUserId: string;

  /**
   * Complaint type
   */
  type: IComplaintType;

  /**
   * Complaint parameters
   */
  params: IComplaintParams;

  /**
   * Complaint description
   */
  description: string;

  /**
   * Complaint date
   */
  date: Date;
}

export interface IUpdateComplaintInput extends Partial<ICreateComplaintInput> {}

export interface IComplaintAttachment {
  /**
   * Complaint attachment ID
   */
  id: string;

  /**
   * Complaint ID
   */
  complaintId: string;

  /**
   * File ID for full image
   */
  imageFullId: string;

  /**
   * File ID for thumbnail image
   */
  imageThumbnailId: string;

  /**
   * Complaint attachment related file for full image
   */
  imageFull: IFile | Promise<IFile>;

  /**
   * Complaint attachment related file for thumbnail image
   */
  imageThumbnail: IFile | Promise<IFile>;
}

export interface IComplaintAttachmentFilter {
  /**
   * Complaint ID
   */
  complaintId?: string;
}

export interface ICreateComplaintAttachmentInput {
  /**
   * Complaint ID
   */
  complaintId: string;

  /**
   * File ID for full image
   */
  imageFullId: string;

  /**
   * File ID for thumbnail image
   */
  imageThumbnailId: string;
}
