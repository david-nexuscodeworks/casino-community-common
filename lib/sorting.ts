export type ISortingOrder = 'ASC' | 'DESC';

export type ISortingValue = ISortingOrder | Record<PropertyKey, ISortingOrder>;

export type ISortingOptions = Record<PropertyKey, ISortingOrder>;

export interface ISorting<T extends ISortingOptions> {
  sort?: T;
}

export interface IEntityDateSortingOptions {
  createdAt?: ISortingOrder;
  updatedAt?: ISortingOrder;
}

export interface IEntityDateSorting {
  sort?: IEntityDateSortingOptions;
}
