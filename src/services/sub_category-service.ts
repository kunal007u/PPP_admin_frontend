/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { ICategoryModel } from '../models/category';

const endPointBaseURL = `sub_category`;

const getAllSubCategories = async (search: string, pagination: Pagination, NoPaginatation?: boolean, filter?: string, category?: number): Promise<AxiosResponse<ApiResponseModel<SearchResult<ICategoryModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<ICategoryModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}&pagination=${NoPaginatation ?? 'false'}&filter=${filter ? filter : ''}&category=${category ? category : ''}`);

const getAllSubCategoriesForDD = async (): Promise<AxiosResponse<ApiResponseModel<Array<ICategoryModel>>>> =>
    httpService.get<ApiResponseModel<Array<ICategoryModel>>>(`${endPointBaseURL}/?pagination=false`);

const getSubCategoryById = async (id: number): Promise<AxiosResponse<ApiResponseModel<ICategoryModel>>> =>
    httpService.get<ApiResponseModel<ICategoryModel>>(`${endPointBaseURL}/${id}/`);

const createSubCategory = async (requestBody: ICategoryModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateSubCategory = async (id: number, requestBody: ICategoryModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveSubCategory = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteSubCategory = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllSubCategories,
    getAllSubCategoriesForDD,
    getSubCategoryById,
    createSubCategory,
    updateSubCategory,
    activeDeactiveSubCategory,
    deleteSubCategory,
};