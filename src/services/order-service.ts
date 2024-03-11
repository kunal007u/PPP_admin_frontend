/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IOrderModel } from '../models/order';

const endPointBaseURL = `order`;

const getAllOrders = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<IOrderModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IOrderModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getOrderById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IOrderModel>>> =>
    httpService.get<ApiResponseModel<IOrderModel>>(`${endPointBaseURL}/${id}`);

export default {
    getAllOrders,
    getOrderById,
};