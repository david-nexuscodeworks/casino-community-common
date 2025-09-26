export interface IEntityDates {
  /**
   * The Date object indicating the creation of the resource.
   */
  createdAt?: Date;

  /**
   * The Date object indicating the latest revision of the resource.
   */
  updatedAt?: Date;

  /**
   * The Date object indicating the soft-deletion of the resource.
   */
  deletedAt?: Date;
}

export interface IEntityDateRange {
  /**
   * Entity start date range
   */
  start: Date;

  /**
   * Entity end date range
   */
  end: Date;
}
