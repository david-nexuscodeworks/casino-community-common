import { IUser } from './user';
import { IEntityDateRange, IEntityDates } from './date';
import { IFile } from './file';
import { IPrimitiveType, IPrimitiveValidation } from './validation';
import { IWalletCurrency } from './wallet';

export interface ISponsor extends IEntityDates {
  /**
   * Sponsor ID
   */
  id: string;

  /**
   * Sponsor group ID
   */
  groupId?: string;

  /**
   * Sponsor image ID
   */
  imageId?: string;

  /**
   * Sponsor name
   */
  name: string;

  /**
   * Sponsor parameters
   */
  parameters: ISponsorParameters;

  /**
   * Sponsor setting value assignments
   */
  assignments:
    | ISponsorSettingValueAssignment[]
    | Promise<ISponsorSettingValueAssignment[]>;

  /**
   * Sponsor representatives
   */
  representatives: ISponsorRepresentative[] | Promise<ISponsorRepresentative[]>;

  /**
   * Sponsor group
   */
  group?: ISponsorGroup | Promise<ISponsorGroup>;

  /**
   * Sponsor image
   */
  image?: IFile | Promise<IFile>;

  /**
   * Sponsor donation items
   */
  donationItems: ISponsorDonationItem[] | Promise<ISponsorDonationItem[]>;

  /**
   * Sponsor donation options
   */
  donationOptions: ISponsorDonationOption[] | Promise<ISponsorDonationOption[]>;
}

export interface ISponsorRepresentative extends IEntityDates {
  /**
   * Sponsor representative ID
   */
  id: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Sponsor representative parameters
   */
  parameters: ISponsorRepresentativeParameters;

  /**
   * Related sponsor
   */
  sponsor: ISponsor | Promise<ISponsor>;

  /**
   * Related user
   */
  user: ISponsorRepresentativeUser | Promise<ISponsorRepresentativeUser>;
}

export interface ISponsorRepresentativeUser extends IUser {
  /**
   * Computed attendances count from user stats
   */
  attendances: number;

  /**
   * Computed posts count from user stats
   */
  posts: number;
}

export type ISponsorSettingCategory =
  | 'registration-settings'
  | 'event-settings';

export interface ISponsorSetting extends IEntityDates {
  /**
   * Sponsor setting ID
   */
  id: string;

  /**
   * Sponsor setting type
   */
  type: IPrimitiveType;

  /**
   * Sponsor setting key
   */
  key: string;

  /**
   * Sponsor setting category
   */
  category: ISponsorSettingCategory;

  /**
   * Sponsor setting name
   */
  name: string;

  /**
   * Sponsor setting ordering
   */
  order: number;

  /**
   * Sponsor setting validation
   */
  validation: IPrimitiveValidation;

  /**
   * Sponsor setting system tag
   */
  systemTag?: string;
}

export interface ISponsorSettingValue extends IEntityDates {
  /**
   * Sponsor setting value ID
   */
  id: string;

  /**
   * Sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value key
   */
  key: string;

  /**
   * Sponsor setting value name
   */
  name: string;

  /**
   * Sponsor setting value ordering
   */
  order: number;

  /**
   * Sponsor setting value system tag
   */
  systemTag?: string;
}

export interface ISponsorParameters {
  homepageUrl?: string;

  adminUrl?: string;

  referralId?: string;

  referralPassword?: string;

  minimumDepositAmount?: number;

  maximumDepositAmount?: number;

  dailyWithdrawalLimit?: number;

  maxBetAmount?: number;

  donationAmount?: number;

  walletAddress?: string;
}

export type ISponsorRepresentativeContactType = 'messenger';

export interface ISponsorRepresentativeParameters {
  contacts: ISponsorRepresentativeContact[];
}

export interface ISponsorRepresentativeContact {
  type: ISponsorRepresentativeContactType;

  value: string;
}

export interface ISponsorFilter {
  /**
   * Sponsor group ID
   */
  groupId?: string;

  /**
   * Sponsor name
   */
  name?: string;

  /**
   * Sponsor assignments
   */
  assignments?: ISponsorSettingValueAssignmentRelationFilter[];
}

export interface ISponsorRepresentativeFilter {
  /**
   * Sponsor ID
   */
  sponsorId?: string;

  /**
   * User ID
   */
  userId?: string;
}

export interface ICreateSponsorInput {
  /**
   * Sponsor group ID
   */
  groupId?: string;

  /**
   * Sponsor image ID
   */
  imageId?: string;

  /**
   * Sponsor name
   */
  name: string;

  /**
   * Sponsor parameters
   */
  parameters: ISponsorParameters;
}

export interface IUpdateSponsorInput extends Partial<ICreateSponsorInput> {}

export interface ICreateSponsorRepresentativeInput {
  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Sponsor representative parameters
   */
  parameters: ISponsorRepresentativeParameters;
}

export interface IUpdateSponsorRepresentativeInput
  extends Partial<ICreateSponsorRepresentativeInput> {}

export interface ICreateSponsorSettingInput {
  /**
   * Sponsor setting type
   */
  type: IPrimitiveType;

  /**
   * Sponsor setting key
   */
  key: string;

  /**
   * Sponsor setting category
   */
  category: ISponsorSettingCategory;

  /**
   * Sponsor setting name
   */
  name: string;

  /**
   * Sponsor setting ordering
   */
  order: number;

  /**
   * Sponsor setting validation
   */
  validation: IPrimitiveValidation;
}

export interface IUpdateSponsorSettingInput
  extends Partial<Omit<ICreateSponsorSettingInput, 'type'>> {}

export interface ISponsorSettingFilter {
  /**
   * Sponsor setting category
   */
  category?: ISponsorSettingCategory;

  /**
   * Sponsor setting type
   */
  type?: IPrimitiveType;

  /**
   * Sponsor setting key
   */
  key?: string;

  /**
   * Sponsor setting name
   */
  name?: string;
}

export interface ICreateSponsorSettingValueInput {
  /**
   * Sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value key
   */
  key: string;

  /**
   * Sponsor setting value name
   */
  name: string;

  /**
   * Sponsor setting value ordering
   */
  order: number;
}

export interface IUpdateSponsorSettingValueInput
  extends Partial<Omit<ICreateSponsorSettingValueInput, 'settingId'>> {}

export interface ISponsorSettingValueFilter {
  /**
   * Sponsor setting ID
   */
  settingId?: string;

  /**
   * Sponsor setting key
   */
  key?: string;

  /**
   * Sponsor setting value name
   */
  name?: string;
}

export interface ISponsorSettingValueAssignment {
  /**
   * Sponsor setting value assignment ID
   */
  id: string;

  /**
   * Sponsor setting value assignment related sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor setting value assignment related sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value assignment related sponsor value ID
   */
  valueId: string;

  /**
   * Sponsor setting value assignment related sponsor object
   */
  sponsor: ISponsor | Promise<ISponsor>;

  /**
   * Sponsor setting value assignment related sponsor setting object
   */
  setting: ISponsorSetting | Promise<ISponsorSetting>;

  /**
   * Sponsor setting value assignment related sponsor setting value object
   */
  value: ISponsorSettingValue | Promise<ISponsorSettingValue>;
}

export interface ICreateSponsorSettingValueAssignmentInput {
  /**
   * Sponsor setting value assignment related sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor setting value assignment related sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value assignment related sponsor value ID
   */
  valueId: string;
}

export interface ISponsorSettingValueAssignmentFilter {
  /**
   * Sponsor setting value assignment related sponsor ID
   */
  sponsorId?: string;

  /**
   * Sponsor setting value assignment related sponsor setting ID
   */
  settingId?: string;

  /**
   * Sponsor setting value assignment related sponsor value ID
   */
  valueId?: string;
}

export interface ISetSponsorSettingValuesInput {
  /**
   * List of sponsor setting value IDs
   */
  valueIds: string[];
}

export interface ISponsorSettingValueAssignmentRelationKeyFilter {
  /**
   * Sponsor setting "key"
   */
  key?: string;

  /**
   * Sponsor setting value "key"
   */
  value?: string;
}

export interface ISponsorSettingValueAssignmentRelationIdFilter {
  /**
   * Sponsor setting ID
   */
  settingId?: string;

  /**
   * Sponsor setting value ID
   */
  settingValueId?: string;
}

export type ISponsorSettingValueAssignmentRelationFilter =
  ISponsorSettingValueAssignmentRelationKeyFilter &
    ISponsorSettingValueAssignmentRelationIdFilter;

export interface ISponsorDonationGroup extends IEntityDates {
  /**
   * Sponsor donation group ID
   */
  id: string;

  /**
   * Sponsor donation group owner user ID
   */
  userId: string;

  /**
   * Sponsor donation group attachment file ID
   */
  attachmentId?: string;

  /**
   * Sponsor donation group title
   */
  title: string;

  /**
   * Sponsor donation group date
   */
  date: Date;

  /**
   * Sponsor donation group parameters
   */
  parameters: ISponsorDonationGroupParameters;

  /**
   * Total sponsors
   */
  totalSponsors: number;

  /**
   * Total donation amount target
   */
  totalAmountTarget: number;

  /**
   * Total donation amount paid
   */
  totalAmountPaid: number;

  /**
   * Sponsor donation group related user object
   */
  user: IUser | Promise<IUser>;

  /**
   * Sponsor donation group related attachment file
   */
  attachment?: IFile | Promise<IFile>;
}

export interface ISponsorDonationGroupParameters {
  donationsWallet?: string;

  marketingWallet?: string;

  tournamentWallet?: string;

  giveaway?: string;

  giveawayProvider?: string;
}

export interface ICreateSponsorDonationGroupInput {
  /**
   * Sponsor donation group attachment file ID
   */
  attachmentId?: string;

  /**
   * Sponsor donation group title
   */
  title?: string;

  /**
   * Sponsor donation group date
   */
  date: Date;

  /**
   * Sponsor donation group parameters
   */
  parameters: ISponsorDonationGroupParameters;
}

export interface IUpdateSponsorDonationGroupInput
  extends Partial<ICreateSponsorDonationGroupInput> {}

export interface ISponsorDonationGroupFilter {
  /**
   * Sponsor donation group title
   */
  title?: string;

  /**
   * Sponsor donation group date.
   */
  date?: IEntityDateRange;

  /**
   * Sponsor donation group creation date.
   */
  createdAt?: IEntityDateRange;
}

export interface ISponsorDonationItemParameters {
  prizes?: string;
}

export interface ISponsorDonationItem extends IEntityDates {
  /**
   * Donation item ID
   */
  id: string;

  /**
   * Donation group ID
   */
  groupId: string;

  /**
   * User ID who created the donation item
   */
  userId: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * File ID used for receipt or proof of transaction. Either this or receiptUrl.
   */
  fileId?: string;

  /**
   * URL for receipt of proof of transaction. Either this or fileId.
   */
  receiptUrl?: string;

  /**
   * Sponsor donation item title
   */
  title?: string;

  /**
   * Sponsor donation item parameters
   */
  parameters?: ISponsorDonationItemParameters;

  /**
   * Donation currency
   */
  currency: IWalletCurrency;

  /**
   * Donation amount target
   */
  amountTarget: number;

  /**
   * Donation amount paid
   */
  amountPaid: number;

  /**
   * Sponsor donation item related group object
   */
  group: ISponsorDonationGroup | Promise<ISponsorDonationGroup>;

  /**
   * Sponsor donation item related user object
   */
  user: IUser | Promise<IUser>;

  /**
   * Sponsor donation item related sponsor object
   */
  sponsor: ISponsor | Promise<ISponsor>;

  /**
   * Sponsor donation item related file object
   */
  file: IFile | Promise<IFile>;
}

export interface ICreateSponsorDonationItemInput {
  /**
   * Donation group ID
   */
  groupId: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * File ID used for receipt or proof of transaction. Either this or receiptUrl.
   */
  fileId?: string;

  /**
   * URL for receipt of proof of transaction. Either this or fileId.
   */
  receiptUrl?: string;

  /**
   * Sponsor donation item title
   */
  title?: string;

  /**
   * Sponsor donation item parameters
   */
  parameters?: ISponsorDonationItemParameters;

  /**
   * Donation currency
   */
  currency: IWalletCurrency;

  /**
   * Donation amount target
   */
  amountTarget: number;

  /**
   * Donation amount paid
   */
  amountPaid: number;
}

export interface IUpdateSponsorDonationItemInput
  extends Partial<ICreateSponsorDonationItemInput> {}

export interface ISponsorDonationItemFilter {
  /**
   * Donation group ID
   */
  groupId?: string;

  /**
   * User ID who created the donation item
   */
  userId?: string;

  /**
   * Sponsor ID
   */
  sponsorId?: string;

  /**
   * Sponsor donation item title
   */
  title?: string;

  /**
   * Sponsor donation item creation date
   */
  createdAt?: IEntityDateRange;
}

export interface ISponsorGroup extends IEntityDates {
  /**
   * Sponsor group ID
   */
  id: string;

  /**
   * Sponsor group name
   */
  name: string;

  /**
   * Sponsor group currency
   */
  currency: IWalletCurrency;

  /**
   * Sponsor group donation amount
   */
  donationAmount: number;

  /**
   * Sponsor group system tag
   */
  systemTag?: string;
}

export interface ICreateSponsorGroupInput {
  /**
   * Sponsor group name
   */
  name: string;

  /**
   * Sponsor group currency
   */
  currency: IWalletCurrency;

  /**
   * Sponsor group donation amount
   */
  donationAmount: number;
}

export interface IUpdateSponsorGroupInput
  extends Partial<ICreateSponsorGroupInput> {}

export interface ISponsorGroupFilter {
  /**
   * Sponsor group name
   */
  name?: string;

  /**
   * Sponsor group currency
   */
  currency?: IWalletCurrency;

  /**
   * Sponsor group system tag
   */
  systemTag?: string;
}

export interface ISponsorDonationOption extends IEntityDates {
  /**
   * Sponsor donation ID
   */
  id: string;

  /**
   * Sponsor group ID
   */
  groupId: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor donation discount flag for the donation group
   */
  discount: number;
}

export interface ICreateSponsorDonationOptionInput {
  /**
   * Sponsor group ID
   */
  groupId: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor donation discount flag for the donation group
   */
  discount: number;
}

export interface IUpdateSponsorDonationOptionInput
  extends Partial<
    Omit<ICreateSponsorDonationOptionInput, 'groupId' | 'sponsorId'>
  > {}

export interface ISponsorDonationOptionFilter {
  /**
   * Sponsor group ID
   */
  groupId?: string;

  /**
   * Sponsor ID
   */
  sponsorId?: string;
}

export interface ISponsorDonationStatusGroupStats {
  id: string;
  name: string;
  currency: string;
  sponsors: number;
  discounted: number;
  donations: number;
  discounts: number;
}

export interface ISponsorDonationStatus {
  breakdown: {
    website: number;
    marketing: number;
    tournament: number;
  };

  stats: ISponsorDonationStatusGroupStats[];
}

export interface ISponsorDonationSummaryFilter {
  sponsorGroupId?: string;
}

export interface ISponsorMissionFilter {
  date: IEntityDateRange;
}

export interface ISponsorMissionSummary {
  attendances: number;
  posts: number;
}

export interface ISponsorEvent extends IEntityDates {
  /**
   * Sponsor event ID
   */
  id: string;

  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor event image ID
   */
  imageId?: string;

  /**
   * Sponsor event title
   */
  title?: string;

  /**
   * Related sponsor
   */
  sponsor: ISponsor | Promise<ISponsor>;

  /**
   * Related image file
   */
  image?: IFile | Promise<IFile>;

  /**
   * Sponsor setting value assignments
   */
  assignments:
    | ISponsorEventSettingValueAssignment[]
    | Promise<ISponsorEventSettingValueAssignment[]>;
}

export interface ISponsorEventFilter {
  /**
   * Sponsor ID
   */
  sponsorId?: string;

  /**
   * Sponsor assignments
   */
  assignments?: ISponsorSettingValueAssignmentRelationFilter[];
}

export interface ICreateSponsorEventInput {
  /**
   * Sponsor ID
   */
  sponsorId: string;

  /**
   * Sponsor event image ID
   */
  imageId?: string;

  /**
   * Sponsor event title
   */
  title?: string;
}

export interface IUpdateSponsorEventInput
  extends Partial<ICreateSponsorEventInput> {}

export interface ISponsorEventSettingValueAssignment {
  /**
   * Sponsor event setting value assignment ID
   */
  id: string;

  /**
   * Sponsor event ID
   */
  eventId: string;

  /**
   * Sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value ID
   */
  valueId: string;

  /**
   * Related sponsor event
   */
  event: ISponsorEvent | Promise<ISponsorEvent>;

  /**
   * Related sponsor setting
   */
  setting: ISponsorSetting | Promise<ISponsorSetting>;

  /**
   * Related sponsor setting value
   */
  value: ISponsorSettingValue | Promise<ISponsorSettingValue>;
}

export interface ISponsorEventSettingValueAssignmentFilter {
  /**
   * Sponsor event ID
   */
  eventId?: string;

  /**
   * Sponsor setting ID
   */
  settingId?: string;

  /**
   * Sponsor setting value ID
   */
  valueId?: string;
}

export interface ICreateSponsorEventSettingValueAssignment {
  /**
   * Sponsor event ID
   */
  eventId: string;

  /**
   * Sponsor setting ID
   */
  settingId: string;

  /**
   * Sponsor setting value ID
   */
  valueId: string;
}
