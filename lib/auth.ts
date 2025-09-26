import { IPermissionNames } from './role';
import { IUser } from './user';

export interface IAuthAccessToken {
  accessToken: string;
}

export interface IAuthAccessTokenPayload {
  sub: string;
  scope: string;
}

export interface ICreateAccessTokenInput {
  /**
   * Username, email address, or phone number of the user
   */
  id: string;

  /**
   * Password of the user
   */
  password: string;
}

export interface IAuthenticatedUser extends IUser {
  permissions?: IPermissionNames;
}
