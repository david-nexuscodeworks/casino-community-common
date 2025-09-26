import { IUser } from './user';
import { IEntityDates } from './date';
import { IFile } from './file';
import { IEntityDateSortingOptions } from './sorting';
import {
  IPrimitiveType,
  IPrimitiveValidation,
  IPrimitiveValue,
} from './validation';

export type IBoardDisplay = 'compact-list' | 'large-list' | 'card';

export type IPostVisibility = 'public' | 'authenticated' | 'draft';

export type IPostVoteAction = 'like' | 'dislike';

export type IPostSearchTarget = 'title' | 'text' | 'all';

export type IPostRankingGroup = 'daily' | 'weekly' | 'monthly' | 'all-time';

export type IPostAttributes = (keyof IPost)[];

export type IBoardSystemTag =
  | 'affiliate-casino-events'
  | 'affiliate-casino'
  | 'announcement-board'
  | 'casino-know-hows'
  | 'check-site'
  | 'contact-board'
  | 'events'
  | 'free-bulletin-board'
  | 'greetings-board'
  | 'review-board'
  | 'scam-site'
  | 'tournaments'
  | 'sponsors';

export interface IBoard extends IEntityDates {
  /**
   * Board ID
   */
  id: string;

  /**
   * Parent board ID
   */
  parentId?: string;

  /**
   * Board title
   */
  title: string;

  /**
   * Board system tag
   */
  systemTag?: IBoardSystemTag;

  /**
   * Board display type
   */
  display: IBoardDisplay;

  /**
   * Board access level requirement
   */
  accessLevel: number;

  /**
   * Enable ranking for this board
   */
  enableRanking: boolean;

  /**
   * List of private attributes
   */
  privateAttributes?: IPostAttributes;

  /**
   * Board constraints
   */
  constraints?: IBoardConstraints;

  /**
   * Board common footer
   */
  commonFooter?: string;

  /**
   * Board fields
   */
  fields: IBoardField[] | Promise<IBoardField[]>;
}

export interface IBoardField extends IEntityDates {
  /**
   * Board field ID
   */
  id: string;

  /**
   * Board ID where field belongs to
   */
  boardId: string;

  /**
   * Board field key
   */
  key: string;

  /**
   * Board field display name
   */
  name: string;

  /**
   * Board field type
   */
  type: IPrimitiveType;

  /**
   * Board field required flag
   */
  required: boolean;

  /**
   * Board field validation rules
   */
  validation: IPrimitiveValidation;
}

export interface IBoardConstraints {
  postPerUser?: number;
}

export interface ICreateBoardInput {
  /**
   * Parent board ID. noop, not in use
   */
  parentId?: string;

  /**
   * Board title
   */
  title: string;

  /**
   * Board display type
   */
  display: IBoardDisplay;

  /**
   * Board access level
   *
   * Set to 0 for everyone, 1 for logged in users only
   */
  accessLevel: number;

  /**
   * Enable ranking for this board
   */
  enableRanking: boolean;

  /**
   * List of private attributes
   */
  privateAttributes?: IPostAttributes;

  /**
   * Board constraints
   */
  constraints?: IBoardConstraints;

  /**
   * Common content that will be displayed in board post's footer
   */
  commonFooter?: string;
}

export interface IUpdateBoardInput extends Partial<ICreateBoardInput> {}

export interface ICreateBoardFieldInput {
  /**
   * Board field key
   */
  key: string;

  /**
   * Board field display/friendly name
   */
  name: string;

  /**
   * Board field type
   */
  type: IPrimitiveType;

  /**
   * Board field required flag
   */
  required: boolean;

  /**
   * Board field validation rules
   */
  validation: IPrimitiveValidation;
}

export interface IBoardFilter {
  /**
   * Filter for board title
   */
  title?: string;

  /**
   * Filter for board system tag
   */
  systemTag?: IBoardSystemTag;
}

export interface IPostUrls {
  image?: string[];
}

export interface IPost extends IEntityDates {
  /**
   * Post ID
   */
  id: string;

  /**
   * Board ID where post belongs to
   */
  boardId: string;

  /**
   * User ID that created the post
   */
  userId: string;

  /**
   * File ID of the thumbnail
   */
  thumbnailId?: string;

  /**
   * Post title
   */
  title: string;

  /**
   * Post body
   */
  body: string;

  /**
   * Post text
   */
  text: string;

  /**
   * Post summary
   */
  summary?: string;

  /**
   * Post URLs
   */
  urls: IPostUrls;

  /**
   * Post visibility
   */
  visibility: IPostVisibility;

  /**
   * Post locking status
   */
  locked: boolean;

  /**
   * Post notice status
   */
  notice: boolean;

  /**
   * Number of views made by the current user for this post
   */
  viewsByUser: number;

  /**
   * Post view count
   */
  views: number;

  /**
   * Post comments count
   */
  comments: number;

  /**
   * Post like count
   */
  likes: number;

  /**
   * Post dislike count
   */
  dislikes: number;

  /**
   * Post last edit
   */
  editedAt: Date;

  /**
   * Board where the post belongs to
   */
  board: IBoard | Promise<IBoard>;

  /**
   * User that created the post
   */
  user: IUser | Promise<IUser>;

  /**
   * Thumbnail file
   */
  thumbnail?: IFile | Promise<IFile>;

  /**
   * Post fields
   */
  fields: IPostField[] | Promise<IPostField[]>;
}

export interface IPostField extends IEntityDates {
  /**
   * Post field ID
   */
  id: string;

  /**
   * Post ID where field belongs to
   */
  postId: string;

  /**
   * Board field ID
   */
  boardFieldId: string;

  /**
   * Post field value
   */
  value: IPrimitiveValue;

  /**
   * Parent board field entity
   */
  boardField: IBoardField | Promise<IBoardField>;
}

export interface IPostVote extends IEntityDates {
  /**
   * Vote ID
   */
  id: string;

  /**
   * Post ID
   */
  postId: string;

  /**
   * User ID that voted
   */
  userId: string;

  /**
   * Vote action
   */
  action: IPostVoteAction;
}

export interface ICrossPost extends IEntityDates {
  /**
   * Cross post ID
   */
  id: string;

  /**
   * Post ID
   */
  postId: string;

  /**
   * Board ID
   */
  boardId: string;
}

export interface ICreateCrossPostInput {
  /**
   * Post ID
   */
  postId: string;

  /**
   * Board ID
   */
  boardId: string;
}

export interface ICrossPostFilter {
  /**
   * Post ID
   */
  postId?: string;

  /**
   * Board ID
   */
  boardId?: string;
}

export type IPostFilterFields = Record<any, any>;

export interface IPostFilter {
  /**
   * Filter by board ID
   */
  boardId?: string;

  /**
   * Filter by user ID
   */
  userId?: string;

  /**
   * Filter by title
   */
  title?: string;

  /**
   * Post visibility
   */
  visibility?: IPostVisibility;

  /**
   * Filter by fields
   */
  fields?: IPostFilterFields;
}

export interface IPostRankingFilter {
  group?: IPostRankingGroup;
}

export interface IPostSearch {
  /**
   * Post search targets
   */
  target: IPostSearchTarget;

  /**
   * Post search query
   */
  query: string;
}

export interface IPostSearchWord extends IEntityDates {
  /**
   * Word value
   */
  value: string;

  /**
   * Word search count
   */
  count: number;
}

export interface ISetPostFieldInput {
  /**
   * Board field ID
   */
  boardFieldId: string;

  /**
   * Post field value
   */
  value: IPrimitiveValue;
}

export interface ICreatePostInput {
  /**
   * Board ID where the post will belong to
   */
  boardId: string;

  /**
   * Post title
   */
  title: string;

  /**
   * Post body
   */
  body: string;

  /**
   * Post visibility
   */
  visibility: IPostVisibility;

  /**
   * Post fields
   */
  fields?: ISetPostFieldInput[];
}

export interface IUpdatePostInput
  extends Partial<Omit<ICreatePostInput, 'boardId'>> {}

export interface ISetPostStatsInput {
  /**
   * Post view count
   */
  views?: number;

  /**
   * Post like count
   */
  likes?: number;

  /**
   * Post dislike count
   */
  dislikes?: number;
}

export interface ISetPostLockedInput {
  /**
   * Post locking status
   */
  locked: boolean;
}

export interface ISetPostNoticeInput {
  /**
   * Post notice status
   */
  notice: boolean;
}

export interface ICreatePostVoteInput {
  /**
   * Post vote action
   */
  action: IPostVoteAction;
}

export interface IPostRanking extends IEntityDates {
  /**
   * Post ranking ID
   */
  id: string;

  /**
   * Post board ID
   */
  boardId: string;

  /**
   * Post ID
   */
  postId: string;

  /**
   * User ID
   */
  userId: string;

  /**
   * Post title
   */
  title: string;

  /**
   * Post ranking group
   */
  group: IPostRankingGroup;

  /**
   * Post view count
   */
  views: number;

  /**
   * Post comments count
   */
  comments: number;

  /**
   * Post like count
   */
  likes: number;

  /**
   * Post dislike count
   */
  dislikes: number;

  /**
   * Post rank order
   */
  order: number;

  /**
   * Board object
   */
  board: IBoard | Promise<IBoard>;

  /**
   * User object
   */
  user: IUser | Promise<IUser>;
}

export interface IPostUserView extends IEntityDates {
  /**
   * Post ID
   */
  postId: string;

  /**
   * User ID
   */
  userId: string;
}

export interface IPostStats {
  count: number;
}

export interface IComment extends IEntityDates {
  /**
   * Comment ID
   */
  id: string;

  /**
   * Post ID where the comment belongs to
   */
  postId: string;

  /**
   * The parent comment where the comment belongs to
   */
  parentId?: string;

  /**
   * User ID that created the comment
   */
  userId: string;

  /**
   * Nesting level of the comment
   */
  level: number;

  /**
   * Comment body
   */
  body: string;

  /**
   * Comment reply count
   */
  replies: number;

  /**
   * Comment last edit
   */
  editedAt: Date;

  /**
   * User that created the comment
   */
  user: IUser | Promise<IUser>;
}

export interface ICommentFilter {
  /**
   * Filter by comment level
   */
  level?: number;

  /**
   * Filter by post ID
   */
  postId?: string;

  /**
   * Filter by parent ID
   */
  parentId?: string;

  /**
   * Filter by user ID
   */
  userId?: string;
}

export interface ICreateCommentInput {
  /**
   * Post ID where the comment will belong to
   */
  postId: string;

  /**
   * Parent comment ID where the comment will belong to
   */
  parentId?: string;

  /**
   * Comment body
   */
  body: string;
}

export interface IUpdateCommentInput {
  /**
   * Comment body
   */
  body?: string;
}

export type ICommentSortingOptions = IEntityDateSortingOptions;
