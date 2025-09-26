import { IFile } from './file';
import { IEntityDates } from './date';

export type IPartnerProvider = 'vinus';

export type IPartnerStatus = 'enabled' | 'disabled';

export type IPartnerParameters = Record<string, any>;

export type IPartnerGameParameters = Record<string, any>;

export type IPartnerCategory = 'slot' | 'casino' | 'sports';

export interface IPartner<Parameters = IPartnerParameters>
  extends IEntityDates {
  /**
   * Partner ID
   */
  id: string;

  /**
   * Partner logo file ID
   */
  logoId?: string;

  /**
   * Partner name
   */
  name: string;

  /**
   * Partner provider name
   */
  provider: IPartnerProvider;

  /**
   * Partner provider parameters
   */
  parameters: Parameters;

  /**
   * Partner provider categories
   */
  categories: IPartnerCategory[];

  /**
   * Partner status
   */
  status: IPartnerStatus;

  /**
   * Partner points exchange rate
   */
  rate: number;

  /**
   * Partner points minimum exchange amount
   */
  minimum: number;

  /**
   * Partner points maximum exchange amount
   */
  maximum: number;

  /**
   * File logo object
   */
  logo: IFile | Promise<IFile>;
}

export interface IPartnerGame<Parameters = IPartnerGameParameters>
  extends IEntityDates {
  /**
   * Partner game ID
   */
  id: string;

  /**
   * Partner ID
   */
  partnerId: string;

  /**
   * Partner provider name
   */
  provider: IPartnerProvider;

  /**
   * Partner game parameters
   */
  parameters: Parameters;
}

export interface IPartnerFilter {
  /**
   * Partner name
   */
  name?: string;

  /**
   * Partner provider name
   */
  provider?: IPartnerProvider;

  /**
   * Partner provider categories
   */
  categories?: IPartnerCategory[];

  /**
   * Partner status
   */
  status?: IPartnerStatus;
}

export interface IPartnerGameFilter {
  /**
   * Partner ID
   */
  partnerId?: string;

  /**
   * Partner provider name
   */
  provider?: IPartnerProvider;
}

export interface ICreatePartnerInput {
  /**
   * Partner logo file ID
   */
  logoId?: string;

  /**
   * Partner name
   */
  name: string;

  /**
   * Partner provider name
   */
  provider: IPartnerProvider;

  /**
   * Partner provider parameters
   */
  parameters: IPartnerParameters;

  /**
   * Partner provider categories
   */
  categories: IPartnerCategory[];

  /**
   * Partner status
   */
  status: IPartnerStatus;

  /**
   * Partner points exchange rate
   */
  rate: number;

  /**
   * Partner points minimum exchange amount
   */
  minimum: number;

  /**
   * Partner points maximum exchange amount
   */
  maximum: number;
}

export interface IUpdatePartnerInput extends Partial<ICreatePartnerInput> {}

export interface ICreatePartnerGameInput {
  /**
   * Partner ID
   */
  partnerId: string;

  /**
   * Partner provider name
   */
  provider: IPartnerProvider;

  /**
   * Partner game parameters
   */
  parameters: IPartnerGameParameters;
}

export interface IUpdatePartnerGameInput
  extends Partial<ICreatePartnerGameInput> {}
