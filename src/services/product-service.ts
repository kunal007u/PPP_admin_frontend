/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IProductModel } from '../models/category';

const endPointBaseURL = `product`;

const getAllProducts = async (search: string, pagination: Pagination, category: number, sub_category: number, company: number,filter:string): Promise<AxiosResponse<ApiResponseModel<SearchResult<IProductModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IProductModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1} &category=${category}&sub_category=${sub_category}&company=${company ? company : '' }&filter=${filter}`);

const getProductById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IProductModel>>> =>
    httpService.get<ApiResponseModel<IProductModel>>(`${endPointBaseURL}/${id}/`);

const createProduct = async (requestBody: IProductModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateProduct = async (id: number, requestBody: IProductModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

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