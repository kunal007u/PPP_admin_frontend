/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { Pagination, SearchResult } from '../models/base-type';
import { ICompanyModel } from '../models/category';

const endPointBaseURL = `company`;

const getAllCompanies = async (search: string, pagination: Pagination): Promise<AxiosResponse<ApiResponseModel<SearchResult<ICompanyModel>>>> =>
    httpService.get<ApiResponseModel<SearchResult<ICompanyModel>>>(`${endPointBaseURL}/?search=${search ? search : ''}&limit=${pagination?.limit ? pagination?.limit : 10}&page=${pagination?.page ? pagination?.page : 1}`);

const getAllCompaniesForDD = async (): Promise<AxiosResponse<ApiResponseModel<Array<ICompanyModel>>>> =>
    httpService.get<ApiResponseModel<Array<ICompanyModel>>>(`${endPointBaseURL}/?pagination=false`);

const getCompanyById = async (category_id: number): Promise<AxiosResponse<ApiResponseModel<ICompanyModel>>> =>
    httpService.get<ApiResponseModel<ICompanyModel>>(`${endPointBaseURL}/${category_id}/`);

const createCompany = async (requestBody: ICompanyModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/`, requestBody);

const updateCompany = async (id: number, requestBody: ICompanyModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const activeDeactiveCompany = async (id: number, requestBody: { is_active: boolean }): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.patch<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}/`, requestBody);

const deleteCompany = async (id: number): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.delete<ApiResponseModel<boolean>>(`${endPointBaseURL}/${id}`);

export default {
    getAllCompanies,
    getAllCompaniesForDD,
    getCompanyById,
    createCompany,
    updateCompany,
    activeDeactiveCompany,
    deleteCompany,
};