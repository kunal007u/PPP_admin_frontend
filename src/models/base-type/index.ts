import { ORDER_BY_ENUM, ORDER_BY_TYPE } from "../../shared/constants/pagination";

export interface IBaseCreateRequest {
    createdBy?: number;
    createdAt?: Date;
}

export interface IBaseUpdateRequest {
    updatedBy?: number;
    updatedAt?: Date;
}

export interface IColumn {
    /* Column's name, as defined by columns.name. */
    name?: string;
    /* Column's data source, as defined by columns.data. */
    data?: string;
    /* Flag to indicate if this column is orderable (true) or not (false) */
    orderable?: boolean;
    /* Flag to indicate if this column is Searchable (true) or not (false) */
    searchable?: boolean;
    /* Specific search value. */
    search?: string;
    /* For Width of column */
    width?: number;
    /* For css of column */
    className?: string;
}

export interface IOrder {
    column: number;
    dir: ORDER_BY_ENUM;
}

export interface SearchResult<T> {
    rows: T[];
    count: number;
    totalAmount?: number;
}

export interface Pagination {
    sort?: ORDER_BY_TYPE;
    sortBy?: string;
    limit: number;
    page: number;
    offset: number;
}
