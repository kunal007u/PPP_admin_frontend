/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { ICategoryModel } from '../models/category';

const endPointBaseURL = `category`;

const getAllCategories = async (search?: string, pagination?: Pagination, isPaginate?: boolean): Promise<AxiosResponse<ApiResponseModel<SearchResult<ICategoryModel>>>> => {
    return httpService.get<ApiResponseModel<SearchResult<ICategoryModel>>>(
        `${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}&pagination=${isPaginate ? 'true' : 'false'}`
    );
};

const getAllCategoriesForDD = async (): Promise<AxiosResponse<ApiResponseModel<Array<ICategoryModel>>>> =>
    httpService.get<ApiResponseModel<Array<ICategoryModel>>>(`${endPointBaseURL}/?pagination=false`);

const getCategoryById = async (id: number): Promise<AxiosResponse<ApiResponseModel<ICategoryModel>>> =>
    httpService.get<ApiResponseModel<ICategoryModel>>(`${endPointBaseURL}/${id}/`);

const createCategory = async (requestBody: ICategoryModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateCategory = async (id: number, requestBody: ICategoryModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveCategory = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteCategory = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllCategories,
    getAllCategoriesForDD,
    getCategoryById,
    createCategory,
    updateCategory,
    activeDeactiveCategory,
    deleteCategory,
};