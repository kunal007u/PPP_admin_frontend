/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { IEmployeesModel } from '../models/employee';

const endPointBaseURL = `user`;

const getAllEmployees = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<IEmployeesModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<IEmployeesModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getAllSalesmansForDD = async (): Promise<AxiosResponse<ApiResponseModel<Array<IEmployeesModel>>>> =>
    httpService.get<ApiResponseModel<Array<IEmployeesModel>>>(`${endPointBaseURL}/?filter=designation&designation=2&pagination=false`);

const getEmployeeById = async (id: number): Promise<AxiosResponse<ApiResponseModel<IEmployeesModel>>> =>
    httpService.get<ApiResponseModel<IEmployeesModel>>(`${endPointBaseURL}/${id}/`);

const createEmployee = async (requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateEmployee = async (id: number, requestBody: FormData): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.put<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveEmployee = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteEmployee = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllEmployees,
    getAllSalesmansForDD,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    activeDeactiveEmployee,
    deleteEmployee,
};