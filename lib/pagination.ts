import { ILoadRelationInput } from './relation';
import { IPermissionNames } from './role';
import { IUser } from './user';

export interface IPaginationOptions extends ILoadRelationInput {
  /**
   * Pagination current page
   */
  page: number;

  /**
   * Pagination limit
   */
  limit: number;
}

export interface IPaginationContext {
  user?: IUser;
  permissions?: IPermissionNames;
}
