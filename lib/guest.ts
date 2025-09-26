import { IUser } from './user';
import { IEntityDates } from './date';
import type { IFingerprint } from 'nestjs-fingerprint';

export interface IGuest extends IEntityDates {
  /**
   * Guest ID
   */
  id: string;

  /**
   * Guest external ID. Usually this is used for fingerprint ID.
   */
  externalId: string;

  /**
   * Guest IP address
   */
  ipAddress: string;

  /**
   * Guest fingerprint object
   */
  fingerprint: IFingerprint;

  /**
   * Guest attached users
   */
  users: IUser[] | Promise<IUser[]>;
}

export interface IGuestFilter {
  /**
   * Guest external ID. Usually this is used for fingerprint ID.
   */
  externalId?: string;

  /**
   * Guest IP address
   */
  ipAddress?: string;
}
