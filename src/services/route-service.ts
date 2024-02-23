/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IRouteModel } from '../models/route';

const endPointBaseURL = `route`;

const getAllRoutes = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<IRouteModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IRouteModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getAllRoutesForDD = async (): Promise<AxiosResponse<ApiResponseModel<Array<IRouteModel>>>> =>
    httpService.get<ApiResponseModel<Array<IRouteModel>>>(`${endPointBaseURL}/?pagination=false`);

const getRouteById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IRouteModel>>> =>
    httpService.get<ApiResponseModel<IRouteModel>>(`${endPointBaseURL}/${id}/`);

const createRoute = async (requestBody: IRouteModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateRoute = async (id: number, requestBody: IRouteModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveRoute = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteRoute = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllRoutes,
    getAllRoutesForDD,
    getRouteById,
    createRoute,
    updateRoute,
    activeDeactiveRoute,
    deleteRoute,
};