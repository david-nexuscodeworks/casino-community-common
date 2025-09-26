import { IEntityDates } from './date';

export interface IPresignedPostFields {
  /**
   * Access control list value
   */
  acl: string;

  /**
   * S3 bucket name
   */
  bucket: string;

  /**
   * S3 object key
   */
  key: string;

  /**
   * Encoded S3 presigned post policy
   * @see https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-HTTPPOSTConstructPolicy.html
   */
  policy: string;

  /**
   * Signing algorithm
   */
  algorithm: string;

  /**
   * Credentials for calculating the signature
   */
  credential: string;

  /**
   * Date string in ISO8601
   */
  date: string;

  /**
   * Signature value
   */
  signature: string;
}

export interface IUploadMetadata {
  /**
   * Upload session template name
   */
  templateName?: string;

  /**
   * Upload session owner user ID
   */
  userId?: string;
}

export interface IUploadSession<
  T extends IUploadMetadata = Partial<Record<keyof IUploadMetadata, any>>,
> {
  /**
   * Upload session ID
   */
  id: string;

  /**
   * HTTP POST url for uploading
   */
  url: string;

  /**
   * Resolved presigned post fields
   */
  fields: IPresignedPostFields;

  /**
   * Upload session metadata
   */
  metadata: T;
}

/**
 * Describes the kind of the file
 */
export type IFileKind = 'raw' | 'image-full' | 'image-thumbnail';

/**
 * Describes the type of file tag
 */
export type IFileTagType = 'string' | 'number';

export interface IFile extends IEntityDates {
  /**
   * File ID
   */
  id: string;

  /**
   * User ID of the file owner
   */
  userId?: string;

  /**
   * File name
   */
  name: string;

  /**
   * File kind
   */
  kind: IFileKind;

  /**
   * S3 object key
   */
  path: string;

  /**
   * File URL
   */
  url: string;

  /**
   * List of key-value pairs describing the tags
   */
  tags: Promise<IFileTag[]> | IFileTag[];
}

export interface IFileTag extends IEntityDates {
  /**
   * File tag ID
   */
  id: string;

  /**
   * File ID
   */
  fileId: string;

  /**
   * Tag value type
   */
  type: IFileTagType;

  /**
   * Tag key
   */
  key: string;

  /**
   * Tag value
   */
  value: string;
}

export interface IFileProcessingResult {
  files: IFile[];
}

export interface ICreateFileUploadSessionInput {
  /**
   * File upload template name
   */
  templateName: string;

  /**
   * File upload content type
   */
  contentType: string;
}
