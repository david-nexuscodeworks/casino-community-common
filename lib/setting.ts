import { IEntityDates } from './date';

export const SETTING_KEYS = {
  'website.name': 'string',
  'website.logo.url': 'string',
  'website.logo.alt': 'string',
  'website.description': 'string',
  'website.social.facebook': 'string',
  'website.social.twitter': 'string',
  'website.social.instagram': 'string',
  'website.terms_of_use': 'string',
  'website.privacy_policy': 'string',
  'website.about_us': 'string',
  'website.contact_us': 'string',
  'website.refusal_of_unauthorized_email': 'string',
  'website.limitation_of_liability': 'string',
  'website.usage_guide': 'string',
  'website.guest_visitor_count_threshold': 'number',
  'website.banners.partners_page': 'string',
  'website.banners.partner_games_page': 'string',
  'website.banners.game_page': 'string',
  'registration.terms_and_conditions': 'string',
  'files.max_upload_size': 'number',
  'posts.minimum_characters': 'number',
  'posts.maximum_characters': 'number',
  'posts.create_interval': 'number',
  'users.max_username_length': 'number',
  'users.min_username_change_interval': 'number',
  'users.permanent_deletion_timeout': 'number',
  'stats.users.minimum_daily_attendances': 'number',
  'stats.users.minimum_daily_posts': 'number',
  'stats.users.minimum_daily_comments': 'number',
  'trade.order_ttl': 'number',
  'stream.banners.interval': 'number',
};

export type ISettingType = 'string' | 'number';

export type ISettingKey = keyof typeof SETTING_KEYS;

export type ISettingValue = string | number | undefined;

export type ISettingKv = {
  [key in ISettingKey]?: ISettingValue;
};

export interface ISetting extends IEntityDates {
  /**
   * Global setting ID
   */
  id: string;

  /**
   * Global setting type
   */
  type: ISettingType;

  /**
   * Global setting key
   */
  key: ISettingKey;

  /**
   * Global setting value
   */
  value: string;
}
