import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";
import { IEmployeesModel } from "../employee";


export interface IRouteModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    total_shops?: number;
    total_distance?: number;
    route_name: string;
    start_point_name: string;
    start_lat: string;
    start_long: string;
    end_point_name: string;
    end_lat: string;
    end_long: string;
    is_active?: boolean;
    startLocation?: ILocationModel;
    endLocation?: ILocationModel;
}

export interface ILocationModel {
    lat: number;
    lng: number;
}


export interface IShopModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    target: ITargetModel[];
    target_total?: number;
    shop_name: string;
    address: string;
    phone: string;
    contact_person_name: string;
    lat: string;
    long: string;
    is_active?: true;
    route: IRouteModel | number;
    route_name?: string;
    salesman: IEmployeesModel | number;
    salesman_name?: string;
}

export interface ITargetModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id?: number;
    target: string;
    is_active?: boolean;
    shop?: number;
    category: number;
}
