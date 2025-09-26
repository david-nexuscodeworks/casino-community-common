import { IFile } from './file';
import { IEntityDates } from './date';

export type IRoleSystemTag = 'superadmin' | 'admin' | 'sponsor' | 'user';

export interface IRole extends IEntityDates {
  /**
   * Role ID.
   */
  id: string;

  /**
   * Role name.
   */
  name: string;

  /**
   * Role image file ID
   */
  imageId?: string;

  /**
   * System role tag
   */
  systemTag?: IRoleSystemTag;

  /**
   * Allow users who have this role to be included in stats
   */
  statsable: boolean;

  /**
   * Role image
   */
  image?: IFile | Promise<IFile>;
}

export interface IRolePermission extends IEntityDates {
  /**
   * Role permission ID.
   */
  id: string;

  /**
   * Role ID where the permission is attached.
   */
  roleId: string;

  /**
   * Permission name.
   */
  name: string;
}

export interface IUseRolesInput {
  /**
   * List of role IDs
   */
  roleIds: string[];
}

export interface ICreateRoleInput {
  /**
   * Role name
   */
  name: string;

  /**
   * Allow users who have this role to be included in stats
   */
  statsable?: boolean;

  /**
   * Role image file ID
   */
  imageId?: string;
}

export interface IUpdateRoleInput extends Partial<ICreateRoleInput> {}

export interface IRoleFilter {
  name?: string;
}

export type IPermissionNames = string[];

export type IPermissionSet = {
  [key: string]: IPermissionNames;
};

export interface ISetRolePermissionsInput {
  /**
   * List of permissions
   */
  permissions: IPermissionNames;
}
