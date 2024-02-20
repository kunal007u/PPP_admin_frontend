/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IProductModel } from '../models/category';

const endPointBaseURL = `product`;

const getAllProducts = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<IProductModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IProductModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getProductById = async (category_id: number): Promise<AxiosResponse<ApiResponseModel<IProductModel>>> =>
    httpService.get<ApiResponseModel<IProductModel>>(`${endPointBaseURL}/${category_id}/`);

const createProduct = async (requestBody: IProductModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateProduct = async (id: number, requestBody: IProductModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveProduct = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteProduct = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    activeDeactiveProduct,
    deleteProduct,
};