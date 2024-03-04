import { ISidebarData } from "../../shared/constants/sidebar-data";
import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";

export interface ILoginRequestModel {
    phone: string;
    password: string;
}

export interface ILoginResponseModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    name: string;
    phone: string;
    designation: {
        id?: number;
        designation_name?: string;
    };
    permissions?: ISidebarData[];
    photo: string;
    is_active: boolean;
    token: {
        access: string;
    };
}

export interface IForgotPasswordModel {
    phone?: string,
    otp?: string;
    new_password?: string;
    confirm_password?: string;
}


export interface IChangePasswordModel {
    old_password: string,
    new_password: string;
    confirm_password: string;
}


