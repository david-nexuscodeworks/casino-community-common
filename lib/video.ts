import { IEntityDateRange, IEntityDates } from './date';

export interface IVideoCategory extends IEntityDates {
  /**
   * Video category ID
   */
  id: string;

  /**
   * Video category name
   */
  name: string;

  /**
   * Video category order
   */
  order: number;
}

export interface IVideoCategoryFilter {
  /**
   * Video category name
   */
  name?: string;
}

export interface ICreateVideoCategoryInput {
  /**
   * Video category name
   */
  name: string;

  /**
   * Video category order
   */
  order: number;
}

export interface IUpdateVideoCategoryInput
  extends Partial<ICreateVideoCategoryInput> {}

export type IVideoProvider = 'youtube';

export interface IVideoParams {
  bannerProductName?: string;
  details?: string;
}

export interface IYouTubeVideoMetadata {
  /**
   * YouTube video ID
   */
  id: string;

  /**
   * YouTube video title
   */
  title: string;

  /**
   * YouTube channel ID
   */
  channelId: string;

  /**
   * YouTube channel name
   */
  channelName: string;

  /**
   * Youtube live status
   */
  live: boolean;
}

export type IVideoMetadata = IYouTubeVideoMetadata;

export interface IYouTubeVideoSources {
  /**
   * YouTube video URL
   */
  video: string;

  /**
   * YouTube channel URL
   */
  channel: string;

  thumbnails: {
    /**
     * Default thumbnail. Usually the smallest
     */
    default?: string;

    /**
     * Standard thumbnail
     */
    standard?: string;

    /**
     * Maximum resolution thumbnail. Usually 1080p
     */
    max?: string;
  };
}

export type IVideoSources = IYouTubeVideoSources;

export interface IBasicVideoDetails {
  runtime: number;
  provider: IVideoProvider;
}

export interface IYouTubeVideoDetails extends IBasicVideoDetails {
  provider: 'youtube';
  metadata: IYouTubeVideoMetadata;
  sources: IYouTubeVideoSources;
}

export type IVideoDetails = IYouTubeVideoDetails;

export interface IVideo {
  /**
   * Video ID
   */
  id: string;

  /**
   * Video category ID
   */
  categoryId: string;

  /**
   * Video type
   */
  provider: IVideoProvider;

  /**
   * Video title
   */
  title?: string;

  /**
   * Video runtime in seconds
   */
  runtime: number;

  /**
   * Video params
   */
  params: IVideoParams;

  /**
   * Video metadata
   */
  metadata: IVideoMetadata;

  /**
   * Video sources. This is populated automatically.
   */
  sources: IVideoSources;

  /**
   * Video related category
   */
  category: IVideoCategory | Promise<IVideoCategory>;
}

export interface IVideoFilter {
  /**
   * Video category ID
   */
  categoryId?: string;

  /**
   * Video type
   */
  provider?: IVideoProvider;

  /**
   * Video title
   */
  title?: string;
}

export interface ICreateVideoInput {
  /**
   * Video category ID
   */
  categoryId: string;

  /**
   * Video title
   */
  title?: string;

  /**
   * Video params
   */
  params: IVideoParams;

  /**
   * Video URL
   */
  url: string;
}

export interface IUpdateVideoInput extends Partial<ICreateVideoInput> {}

export interface ICreateVideoPreviewInput {
  url: string;
}

export type IVideoScheduleFrequency = 'once' | 'daily' | 'weekly' | 'monthly';

export interface IVideoScheduleWeeklyTargets {
  /**
   * Day specifier for weekly frequency (zero-indexed: 0, 1, 2, 3, 4, 5, 6)
   */
  daysOfWeek: number[];
}

export interface IVideoScheduleMonthlyTargets {
  /**
   * Day specifier for monthly frequency (one-indexed: 1, 2, 3, ...31)
   */
  daysOfMonth: number[];
}

export type IVideoScheduleTargets =
  | IVideoScheduleWeeklyTargets
  | IVideoScheduleMonthlyTargets;

export interface IVideoSchedule extends IEntityDates {
  /**
   * Video schedule ID
   */
  id: string;

  /**
   * Video ID
   */
  videoId: string;

  /**
   * Video schedule frequency
   */
  frequency: IVideoScheduleFrequency;

  /**
   * Video schedule targets
   *
   * This depends on the frequency
   */
  targets: IVideoScheduleTargets;

  /**
   * Video schedule start date and time
   */
  start: Date;

  /**
   * Video schedule end date and time
   */
  end: Date;

  /**
   * Video schedule recurrence starting date
   *
   * Only needed for daily, weekly, and monthly frequencies
   */
  from?: Date;

  /**
   * Video schedule recurrence ending date
   *
   * Only needed for daily, weekly, and monthly frequencies
   */
  until?: Date;

  /**
   * Related video
   */
  video: IVideo | Promise<IVideo>;
}

export interface IVideoScheduleFilter {
  /**
   * Video ID
   */
  videoId?: string;

  /**
   * Video schedule frequency
   */
  frequency?: IVideoScheduleFrequency;

  /**
   * Video schedule start date and time
   */
  start?: IEntityDateRange;

  /**
   * Video schedule end date and time
   */
  end?: IEntityDateRange;

  /**
   * Video schedule recurrence starting date
   */
  from?: IEntityDateRange;

  /**
   * Video schedule recurrence ending date
   */
  until?: IEntityDateRange;
}

export interface ICreateVideoScheduleInput {
  /**
   * Video ID
   */
  videoId: string;

  /**
   * Video schedule frequency
   */
  frequency: IVideoScheduleFrequency;

  /**
   * Video schedule targets
   *
   * This depends on the frequency
   */
  targets: IVideoScheduleTargets;

  /**
   * Video schedule start date and time
   */
  start: Date;

  /**
   * Video schedule end date and time
   */
  end: Date;

  /**
   * Video schedule recurrence starting date
   *
   * Only needed for daily, weekly, and monthly frequencies
   */
  from?: Date;

  /**
   * Video schedule recurrence ending date
   *
   * Only needed for daily, weekly, and monthly frequencies
   */
  until?: Date;
}

export interface IUpdateVideoScheduleInput
  extends Partial<ICreateVideoScheduleInput> {}

export interface IVideoSchedulePlot {
  /**
   * Plot date
   */
  date: Date;

  /**
   * Plot schedules
   */
  schedules: IVideoSchedule[];
}

export interface IVideoSchedulePlotFilter {
  /**
   * Video ID
   */
  videoId?: string;

  /**
   * Video category ID
   */
  categoryId?: string;

  /**
   * Video type
   */
  provider?: IVideoProvider;

  /**
   * Video schedule date and time range
   */
  date: IEntityDateRange;
}
