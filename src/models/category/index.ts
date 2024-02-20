import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";

export interface ICategoryModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    category_name?: string;
    is_active?: boolean;
}

export interface ISubCategoryModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    sub_category_name?: string;
    is_active?: boolean;
    category?: ICategoryModel;
}

export interface ISubCategoryRequestModel {
    id?: number;
    sub_category_name?: string;
    category?: number;
}

export interface ICompanyModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    company_name?: string;
    is_active?: boolean;
    sub_category?: ISubCategoryModel;
}

export interface ICompanyRequestModel {
    id?: number;
    company_name?: string;
    sub_category?: number;
}

export interface IProductModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    product_name?: string;
    description?: string;
    price?: string;
    is_active?: boolean;
    company?: ICompanyModel;
}

export interface IProductRequestModel {
    id?: number;
    product_name?: string;
    description?: string;
    price?: string;
    is_active?: boolean;
    company?: number;
}



