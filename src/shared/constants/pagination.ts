import { Pagination } from "../../models/base-type";
import { Digits } from "../enums/digits";


export const ORDER_BY_ASC = 'asc';
export const ORDER_BY_DESC = 'desc';
export type ORDER_BY_TYPE = 'asc' | 'desc';
export enum ORDER_BY_ENUM {
    asc,
    desc,
}
export const DEFAULT_ORDERBY = 'CreatedDate';
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_OPTIONS = [1,10, 50, 100, 200, 500, 1000];

export const PAGINATION: Pagination = {
    page: Digits.One,
    // offset: Digits.Zero,
    limit: DEFAULT_PAGE_SIZE,
};
