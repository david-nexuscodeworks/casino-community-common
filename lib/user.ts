import { IRole } from './role';
import { IEntityDates } from './date';
import { IFile } from './file';
import { IUserPoint, IUserPointFilter } from './point';

export interface IUser extends IEntityDates {
  /**
   * User ID
   */
  id: string;

  /**
   * User full name
   */
  fullname: string;

  /**
   * User nick name
   */
  nickname?: string;

  /**
   * Primarily used as the display name and also used for login.
   */
  username: string;

  /**
   * Bcrypt hashed string.
   */
  password?: string;

  /**
   * Email address.
   */
  emailAddress?: string;

  /**
   * Phone number.
   */
  phoneNumber?: string;

  /**
   * Activation status of the user. Prevents user login when set to false.
   */
  isActive: boolean;

  /**
   * Email verification date of the user.
   */
  emailAddressVerifiedAt?: Date;

  /**
   * Phone number verification date of the user.
   */
  phoneNumberVerifiedAt?: Date;

  /**
   * Roles assigned to user
   */
  roles: IRole[] | Promise<IRole[]>;

  /**
   * Avatars assigned to user
   */
  avatars: IFile[] | Promise<IFile[]>;

  /**
   * User points
   */
  points: IUserPoint | Promise<IUserPoint>;
}

export interface IUserExclusion extends IEntityDates {
  /**
   * User exclusion ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;
}

export interface IUserFilter {
  /**
   * User full name
   */
  fullname?: string;

  /**
   * User nick name
   */
  nickname?: string;

  /**
   * Primarily used as the display name and also used for login.
   */
  username?: string;

  /**
   * Email address.
   */
  emailAddress?: string;

  /**
   * Phone number.
   */
  phoneNumber?: string;

  /**
   * User points
   */
  point?: IUserPointFilter;
}

export interface ICreateUserInput {
  /**
   * User full name
   */
  fullname: string;

  /**
   * User nick name
   */
  nickname: string;

  /**
   * User username
   */
  username: string;

  /**
   * User password
   */
  password: string;

  /**
   * User email address
   */
  emailAddress?: string;

  /**
   * User phone number
   */
  phoneNumber?: string;
}

export interface IUpdateUserInput extends Partial<ICreateUserInput> {}

export interface IUpdateCurrentUserInput extends IUpdateUserInput {
  currentPassword?: string;
}

export interface IActivateUserInput {
  /**
   * User active flag
   */
  isActive?: boolean;

  /**
   * Email address verification date
   */
  emailAddressVerifiedAt?: Date;

  /**
   * Phone number verification date
   */
  phoneNumberVerifiedAt?: Date;
}

export interface IConfirmUserInput {
  /**
   * Verification code
   */
  code: string;
}

export type IUserPasswordResetMethod = 'sms' | 'email';

export interface IUserPasswordResetRequest {
  /**
   * Password reset method
   */
  method: IUserPasswordResetMethod;

  /**
   * Password reset code TTL
   */
  ttl: number;
}

export interface ICreateUserPasswordRequest {
  /**
   * User identifier
   */
  id: string;

  /**
   * Password reset method
   */
  method: IUserPasswordResetMethod;
}

export interface ICompleteUserPasswordRequest {
  /**
   * User identifier
   */
  id: string;

  /**
   * Password reset method
   */
  method: IUserPasswordResetMethod;

  /**
   * Password reset code
   */
  code: string;

  /**
   * New password
   */
  password: string;
}

export interface ICreateUserExclusionInput {
  /**
   * User ID
   */
  userId: string;
}
