import { ISortingOrder } from './sorting';
import { IEntityDateRange, IEntityDates } from './date';
import { IFile } from './file';

export type ITheSportsUnitType =
  | 'competition'
  | 'tournament'
  | 'unique_tournament'
  | 'team'
  | 'referee'
  | 'venue'
  | 'season'
  | 'stage';

export type ITheSportsMatchType =
  | 'football'
  | 'basketball'
  | 'tennis'
  | 'lol'
  | 'dota2'
  | 'csgo'
  | 'volleyball'
  | 'baseball'
  | 'cricket'
  | 'ice_hockey'
  | 'handball'
  | 'waterpolo'
  | 'badminton'
  | 'table_tennis'
  | 'snooker'
  | 'american_football';

export type ITheSportsMatchStatus =
  | 'football:abnormal'
  | 'football:not-started'
  | 'football:first-half'
  | 'football:half-time'
  | 'football:second-half'
  | 'football:overtime'
  | 'football:overtime-deprecated'
  | 'football:penalty-shoot-out'
  | 'football:end'
  | 'football:delay'
  | 'football:interrupt'
  | 'football:cut-in-half'
  | 'football:cancel'
  | 'football:tbd'
  | 'basketball:abnormal'
  | 'basketball:not-started'
  | 'basketball:section-one'
  | 'basketball:section-one-over'
  | 'basketball:section-two'
  | 'basketball:section-two-over'
  | 'basketball:section-three'
  | 'basketball:section-three-over'
  | 'basketball:section-four'
  | 'basketball:overtime'
  | 'basketball:end'
  | 'basketball:interrupt'
  | 'basketball:cancel'
  | 'basketball:extension'
  | 'basketball:cut-in-half'
  | 'basketball:tbd'
  | 'tennis:abnormal'
  | 'tennis:not-started'
  | 'tennis:in-progress'
  | 'tennis:first-set'
  | 'tennis:second-set'
  | 'tennis:third-set'
  | 'tennis:fourth-set'
  | 'tennis:fifth-set'
  | 'tennis:ended'
  | 'tennis:walkover'
  | 'tennis:retired'
  | 'tennis:walkover1'
  | 'tennis:walkover2'
  | 'tennis:retired1'
  | 'tennis:retired2'
  | 'tennis:defaulted1'
  | 'tennis:defaulted2'
  | 'tennis:postponed'
  | 'tennis:delayed'
  | 'tennis:canceled'
  | 'tennis:interrupted'
  | 'tennis:suspension'
  | 'tennis:cut-in-half'
  | 'tennis:tbd'
  | 'esports:abnormal'
  | 'esports:not-started'
  | 'esports:ongoing'
  | 'esports:end'
  | 'esports:interrupt'
  | 'esports:cancel'
  | 'esports:extension'
  | 'esports:cut-in-half'
  | 'esports:tbd'
  | 'volleyball:abnormal'
  | 'volleyball:not-started'
  | 'volleyball:first-set'
  | 'volleyball:second-set'
  | 'volleyball:third-set'
  | 'volleyball:fourth-set'
  | 'volleyball:fifth-set'
  | 'volleyball:ended'
  | 'volleyball:postponed'
  | 'volleyball:delayed'
  | 'volleyball:canceled'
  | 'volleyball:interrupted'
  | 'volleyball:cut-in-half'
  | 'volleyball:tbd'
  | 'baseball:abnormal'
  | 'baseball:not-started'
  | 'baseball:first-inning-top'
  | 'baseball:break-top1-bottom1'
  | 'baseball:first-inning-bottom'
  | 'baseball:break-top2-bottom1'
  | 'baseball:second-inning-top'
  | 'baseball:break-top2-bottom2'
  | 'baseball:second-inning-bottom'
  | 'baseball:break-top3-bottom2'
  | 'baseball:third-inning-top'
  | 'baseball:break-top3-bottom3'
  | 'baseball:third-inning-bottom'
  | 'baseball:break-top4-bottom3'
  | 'baseball:fourth-inning-top'
  | 'baseball:break-top4-bottom4'
  | 'baseball:fourth-inning-bottom'
  | 'baseball:break-top5-bottom4'
  | 'baseball:fifth-inning-top'
  | 'baseball:break-top5-bottom5'
  | 'baseball:fifth-inning-bottom'
  | 'baseball:break-top6-bottom5'
  | 'baseball:sixth-inning-top'
  | 'baseball:break-top6-bottom6'
  | 'baseball:sixth-inning-bottom'
  | 'baseball:break-top7-bottom6'
  | 'baseball:seventh-inning-top'
  | 'baseball:break-top7-bottom7'
  | 'baseball:seventh-inning-bottom'
  | 'baseball:break-top8-bottom7'
  | 'baseball:eighth-inning-top'
  | 'baseball:break-top8-bottom8'
  | 'baseball:eighth-inning-bottom'
  | 'baseball:break-top9-bottom8'
  | 'baseball:ninth-inning-top'
  | 'baseball:break-top9-bottom9'
  | 'baseball:ninth-inning-bottom'
  | 'baseball:break-topei-bottom9'
  | 'baseball:extra-inning-top'
  | 'baseball:break-topei-bottomei'
  | 'baseball:extra-inning-bottom'
  | 'baseball:ended'
  | 'baseball:postponed'
  | 'baseball:delayed'
  | 'baseball:canceled'
  | 'baseball:interrupted'
  | 'baseball:cut-in-half'
  | 'baseball:tbd'
  | 'cricket:abnormal'
  | 'cricket:not-started'
  | 'cricket:first-innings-home-team'
  | 'cricket:first-innings-away-team'
  | 'cricket:second-innings-home-team'
  | 'cricket:second-innings-away-team'
  | 'cricket:awaiting-super-over'
  | 'cricket:super-over-home-team'
  | 'cricket:super-over-away-team'
  | 'cricket:after-super-over'
  | 'cricket:innings-break'
  | 'cricket:super-over-break'
  | 'cricket:lunch-break'
  | 'cricket:tea-break'
  | 'cricket:end'
  | 'cricket:water-break'
  | 'cricket:ended'
  | 'cricket:postponed'
  | 'cricket:delayed'
  | 'cricket:canceled'
  | 'cricket:interrupted'
  | 'cricket:cut-in-half'
  | 'cricket:tbd'
  | 'ice_hockey:abnormal'
  | 'ice_hockey:not-started'
  | 'ice_hockey:first-period'
  | 'ice_hockey:first-pause'
  | 'ice_hockey:second-period'
  | 'ice_hockey:second-pause'
  | 'ice_hockey:third-period'
  | 'ice_hockey:ended'
  | 'ice_hockey:awaiting-ot'
  | 'ice_hockey:overtime'
  | 'ice_hockey:after-ot'
  | 'ice_hockey:awaiting-penalties'
  | 'ice_hockey:penalty-shooting'
  | 'ice_hockey:after-penalties'
  | 'ice_hockey:postponed'
  | 'ice_hockey:delayed'
  | 'ice_hockey:canceled'
  | 'ice_hockey:interrupted'
  | 'ice_hockey:cut-in-half'
  | 'ice_hockey:tbd'
  | 'handball:abnormal'
  | 'handball:not-started'
  | 'handball:first-half'
  | 'handball:halftime'
  | 'handball:second-half'
  | 'handball:ended'
  | 'handball:awaiting-ot'
  | 'handball:first-half-ot'
  | 'handball:ot-halftime'
  | 'handball:second-half-ot'
  | 'handball:after-ot'
  | 'handball:awaiting-penalties'
  | 'handball:penalty-shooting'
  | 'handball:after-penalties'
  | 'handball:postponed'
  | 'handball:delayed'
  | 'handball:canceled'
  | 'handball:interrupted'
  | 'handball:cut-in-half'
  | 'handball:tbd'
  | 'waterpolo:abnormal'
  | 'waterpolo:not-started'
  | 'waterpolo:first-quarter'
  | 'waterpolo:second-quarter'
  | 'waterpolo:third-quarter'
  | 'waterpolo:fourth-quarter'
  | 'waterpolo:ended'
  | 'waterpolo:awaiting-ot'
  | 'waterpolo:overtime'
  | 'waterpolo:after-ot'
  | 'waterpolo:awaiting-penalties'
  | 'waterpolo:penalty-shooting'
  | 'waterpolo:after-penalties'
  | 'waterpolo:postponed'
  | 'waterpolo:delayed'
  | 'waterpolo:canceled'
  | 'waterpolo:interrupted'
  | 'waterpolo:cut-in-half'
  | 'waterpolo:tbd'
  | 'badminton:abnormal'
  | 'badminton:not-started'
  | 'badminton:in-progress'
  | 'badminton:first-set'
  | 'badminton:first-pause'
  | 'badminton:second-set'
  | 'badminton:second-pause'
  | 'badminton:third-set'
  | 'badminton:third-pause'
  | 'badminton:fourth-set'
  | 'badminton:fourth-pause'
  | 'badminton:fifth-set'
  | 'badminton:ended'
  | 'badminton:walkover'
  | 'badminton:retired'
  | 'badminton:walkover1'
  | 'badminton:walkover2'
  | 'badminton:retired1'
  | 'badminton:retired2'
  | 'badminton:defaulted1'
  | 'badminton:defaulted2'
  | 'badminton:postponed'
  | 'badminton:delayed'
  | 'badminton:canceled'
  | 'badminton:interrupted'
  | 'badminton:cut-in-half'
  | 'badminton:tbd'
  | 'table_tennis:abnormal'
  | 'table_tennis:not-started'
  | 'table_tennis:in-progress'
  | 'table_tennis:first-set'
  | 'table_tennis:first-pause'
  | 'table_tennis:second-set'
  | 'table_tennis:second-pause'
  | 'table_tennis:third-set'
  | 'table_tennis:third-pause'
  | 'table_tennis:fourth-set'
  | 'table_tennis:fourth-pause'
  | 'table_tennis:fifth-set'
  | 'table_tennis:fifth-pause'
  | 'table_tennis:sixth-set'
  | 'table_tennis:sixth-pause'
  | 'table_tennis:seventh-set'
  | 'table_tennis:ended'
  | 'table_tennis:walkover'
  | 'table_tennis:retired'
  | 'table_tennis:walkover1'
  | 'table_tennis:walkover2'
  | 'table_tennis:retired1'
  | 'table_tennis:retired2'
  | 'table_tennis:defaulted1'
  | 'table_tennis:defaulted2'
  | 'table_tennis:postponed'
  | 'table_tennis:delayed'
  | 'table_tennis:canceled'
  | 'table_tennis:interrupted'
  | 'table_tennis:cut-in-half'
  | 'table_tennis:tbd'
  | 'snooker:abnormal'
  | 'snooker:not-started'
  | 'snooker:in-progress'
  | 'snooker:pause'
  | 'snooker:session-break'
  | 'snooker:ended'
  | 'snooker:walkover'
  | 'snooker:retired'
  | 'snooker:walkover1'
  | 'snooker:walkover2'
  | 'snooker:retired1'
  | 'snooker:retired2'
  | 'snooker:defaulted1'
  | 'snooker:defaulted2'
  | 'snooker:postponed'
  | 'snooker:delayed'
  | 'snooker:canceled'
  | 'snooker:interrupted'
  | 'snooker:cut-in-half'
  | 'snooker:tbd'
  | 'american_football:abnormal'
  | 'american_football:not-started'
  | 'american_football:first-quarter'
  | 'american_football:first-pause'
  | 'american_football:second-quarter'
  | 'american_football:second-pause'
  | 'american_football:third-quarter'
  | 'american_football:third-pause'
  | 'american_football:fourth-quarter'
  | 'american_football:ended'
  | 'american_football:awaiting-ot'
  | 'american_football:overtime'
  | 'american_football:after-ot'
  | 'american_football:postponed'
  | 'american_football:delayed'
  | 'american_football:canceled'
  | 'american_football:interrupted'
  | 'american_football:cut-in-half'
  | 'american_football:tbd';

export interface ITheSportsUnitTournamentParameters {
  uniqueTournamentId: string;
  seasonId?: string;
}

export interface ITheSportsUnitTeamParameters {
  countryLogo: string;
}

export interface ITheSportsUnitSeasonParameters {
  competitionId: string;
  year: string;
}

export interface ITheSportsUnitStageParameters {
  seasonId: string;
  mode: number;
  groupCount: number;
  roundCount: number;
  order: number;
}

export type ITheSportsUnitParameters =
  | ITheSportsUnitTournamentParameters
  | ITheSportsUnitTeamParameters
  | ITheSportsUnitSeasonParameters
  | ITheSportsUnitStageParameters;

export interface ITheSportsUnit<
  T extends ITheSportsUnitParameters = ITheSportsUnitParameters,
> extends IEntityDates {
  id: string;
  externalId: string;
  type: ITheSportsUnitType;
  name: string;
  image?: string;
  parameters?: T;
}

export interface ITheSportsMatch extends IEntityDates {
  id: string;
  externalId: string;
  type: ITheSportsMatchType;
  status: ITheSportsMatchStatus;
  time: Date;

  streams: ITheSportsVideoStream[] | Promise<ITheSportsVideoStream[]>;

  relatedType?: ITheSportsType | Promise<ITheSportsType>;

  season?:
    | ITheSportsUnit<ITheSportsUnitSeasonParameters>
    | Promise<ITheSportsUnit<ITheSportsUnitSeasonParameters>>;

  competition?: ITheSportsUnit | Promise<ITheSportsUnit>;

  tournament?: ITheSportsUnit | Promise<ITheSportsUnit>;

  uniqueTournament?: ITheSportsUnit | Promise<ITheSportsUnit>;

  homeTeam?:
    | ITheSportsUnit<ITheSportsUnitTeamParameters>
    | Promise<ITheSportsUnit<ITheSportsUnitTeamParameters>>;

  awayTeam?:
    | ITheSportsUnit<ITheSportsUnitTeamParameters>
    | Promise<ITheSportsUnit<ITheSportsUnitTeamParameters>>;

  referee?: ITheSportsUnit | Promise<ITheSportsUnit>;

  stage?:
    | ITheSportsUnit<ITheSportsUnitStageParameters>
    | Promise<ITheSportsUnit<ITheSportsUnitStageParameters>>;
}

export interface ITheSportsVideoStream extends IEntityDates {
  id: string;
  externalId: string;
  matchId?: string;
  time: Date;
  urls: string[];
  match?: ITheSportsMatch | Promise<ITheSportsMatch>;
}

export interface ITheSportsUnitFilter {
  externalId?: string;
  type?: ITheSportsUnitType;
  types?: ITheSportsUnitType[];
}

export interface ITheSportsMatchFilter {
  externalId?: string;
  type?: ITheSportsMatchType;
  types?: ITheSportsMatchType[];
  status?: ITheSportsMatchStatus;
  statuses?: ITheSportsMatchStatus[];
  time?: IEntityDateRange;
}

export interface ITheSportsUnitSortingOptions {
  name?: ISortingOrder;
}

export interface ITheSportsMatchSortingOptions {
  time?: ISortingOrder;
  competition?: ITheSportsUnitSortingOptions;
}

export interface ITheSportsMatchSorting {
  sort?: ITheSportsMatchSortingOptions;
}

export interface ITheSportsVideoStreamFilter {
  externalId?: string;
  matchId?: string;
  time?: IEntityDateRange;
}

export interface ITheSportsType extends IEntityDates {
  /**
   * The Sports type ID
   */
  id: string;

  /**
   * The Sports image ID
   */
  imageId?: string;

  /**
   * The Sports type key
   */
  key: string;

  /**
   * The Sports type order
   */
  order: number;

  /**
   * The Sports type status
   */
  status: boolean;

  /**
   * The Sports type image
   */
  image?: IFile | Promise<IFile>;
}

export interface IUpdateTheSportsType {
  /**
   * The Sports image ID
   */
  imageId?: string;

  /**
   * The Sports type order
   */
  order?: number;

  /**
   * The Sports type status
   */
  status?: boolean;
}

export interface ITheSportsTypeFilter {
  /**
   * The Sports type key
   */
  key?: string;

  /**
   * The Sports type status
   */
  status?: boolean;
}
