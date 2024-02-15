import { ISidebarData } from "../../shared/constants/sidebar-data";

export interface IApplicationState {
    UserData: IAuthState;
    GeneralData: IGeneralState;
}

export interface IAuthState {
    id: number;
    name: string;
    phone: string;
    designation: string;
    photo: string;
    is_active: boolean;
    token: string;
    permissions?: ISidebarData[];
}


export interface IGeneralState {
    showLoader?: boolean;
}
