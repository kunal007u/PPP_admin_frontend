/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from 'axios';
import httpService from './http-service';
import { ApiResponseModel } from './api';
import { IChangePasswordModel, IForgotPasswordModel, ILoginRequestModel, ILoginResponseModel } from '../models/account';
import { IRoutesModel } from '../models/routes';

const login = async (requestBody: ILoginRequestModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`login/`, requestBody);

const logout = async (): Promise<AxiosResponse<boolean>> => httpService.post<boolean>(`logout/`);

const readPermission = async (): Promise<AxiosResponse<ApiResponseModel<Array<IRoutesModel>>>> =>
    httpService.get<ApiResponseModel<Array<IRoutesModel>>>(`read_permission/`);

const forgotPassword = async (requestBody: IForgotPasswordModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`forgot_password/`, requestBody);

const varifyOTP = async (requestBody: IForgotPasswordModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`verify_password/`, requestBody);

const changePassword = async (requestBody: IChangePasswordModel): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.post<ApiResponseModel<boolean>>(`change_password/`, requestBody);

// const routePermission = async (routeId: number): Promise<AxiosResponse<ApiResponseModel<IRoleRoutePermissionModel>>> =>
//     httpService.get<ApiResponseModel<IRoleRoutePermissionModel>>(`${endPointBaseURL}/routePermission/${routeId}`);

export default {
    login,
    logout,
    readPermission,
    forgotPassword,
    varifyOTP,
    changePassword,

    // routePermission,
};
