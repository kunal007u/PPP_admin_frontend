/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IShopModel } from '../models/route';

const endPointBaseURL = `shop`;

const getAllShops = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<IShopModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IShopModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getShopById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IShopModel>>> =>
    httpService.get<ApiResponseModel<IShopModel>>(`${endPointBaseURL}/${id}/`);

const createShop = async (requestBody: IShopModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateShop = async (id: number, requestBody: IShopModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveShop = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteShop = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllShops,
    getShopById,
    createShop,
    updateShop,
    activeDeactiveShop,
    deleteShop,
};