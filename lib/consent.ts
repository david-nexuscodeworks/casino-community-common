import { IUser } from './user';
import { IEntityDates } from './date';

export type IConsentType = 'opt-in' | 'opt-out';

export interface IConsent extends IEntityDates {
  /**
   * Consent ID
   */
  id: string;

  /**
   * Consent name
   */
  name: string;

  /**
   * Consent description
   */
  description?: string;

  /**
   * Consent type
   */
  type: IConsentType;
}

export interface IUserConsent extends IEntityDates {
  /**
   * User consent ID
   */
  id: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Consent ID
   */
  consentId: string;

  /**
   * Related user object
   */
  user: IUser | Promise<IUser>;

  /**
   * Related consent object
   */
  consent: IConsent | Promise<IConsent>;
}

export interface IConsentFilter {
  /**
   * Consent name
   */
  name?: string;

  /**
   * Consent type
   */
  type?: IConsentType;
}

export interface IUserConsentFilter {
  /**
   * User ID
   */
  userId?: string;

  /**
   * Consent ID
   */
  consentId?: string;
}

export interface ICreateConsentInput {
  /**
   * Consent name
   */
  name: string;

  /**
   * Consent description
   */
  description?: string;

  /**
   * Consent type
   */
  type: IConsentType;
}

export interface IUpdateConsentInput extends Partial<ICreateConsentInput> {}

export interface ICreateUserConsentInput {
  /**
   * Consent ID
   */
  consentId: string;
}
