import { IUser } from './user';
import { IEntityDates } from './date';
import { IFile } from './file';

export interface IMessageThread extends IEntityDates {
  /**
   * Message thread ID
   */
  id: string;

  /**
   * Message thread last message da
   */
  lastMessageAt?: Date;

  /**
   * Message thread last message
   */
  lastMessage?: IMessage | Promise<IMessage>;

  /**
   * Message thread participants
   */
  participants:
    | IMessageThreadParticipant[]
    | Promise<IMessageThreadParticipant[]>;
}

export interface IMessageThreadParticipant extends IEntityDates {
  /**
   * Message thread participant ID
   */
  id: string;

  /**
   * Message thread ID
   */
  threadId: string;

  /**
   * Message thread participant user ID
   */
  userId: string;

  /**
   * Message thread participant user read at date
   */
  readAt?: Date;

  /**
   * Message thread participant user entity
   */
  user: IUser | Promise<IUser>;
}

export interface IMessage extends IEntityDates {
  /**
   * Message ID
   */
  id: string;

  /**
   * Message thread ID
   */
  threadId: string;

  /**
   * Message sender ID
   */
  senderId: string;

  /**
   * Message image full version file ID
   */
  imageFullId?: string;

  /**
   * Message image thumgnail version file ID
   */
  imageThumbnailId?: string;

  /**
   * Message text
   */
  text?: string;

  /**
   * Message thread
   */
  thread: IMessageThread | Promise<IMessageThread>;

  /**
   * Message sender
   */
  sender: IUser | Promise<IUser>;

  /**
   * Message image full
   */
  imageFull?: IFile | Promise<IFile>;

  /**
   * Message image thumbnail
   */
  imageThumbnail?: IFile | Promise<IFile>;
}

export interface IMessageThreadFilter {}

export interface IMessageFilter {
  /**
   * Message thread ID
   */
  threadId?: string;
}

export interface ICreateMessageInput {
  /**
   * Message recipient ID
   */
  recipientId?: string;

  /**
   * Message thread ID
   */
  threadId?: string;

  /**
   * Message text
   */
  text?: string;

  /**
   * Message image full version file ID
   */
  imageFullId?: string;

  /**
   * Message image thumgnail version file ID
   */
  imageThumbnailId?: string;
}

export interface ICreateMessageThreadInput {
  participantUserIds: string[];
}
