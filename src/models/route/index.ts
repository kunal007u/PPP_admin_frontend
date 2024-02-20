import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";


export interface IRouteModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    total_shops: number;
    total_distance: number;
    route_name: string;
    start_point_name: string;
    start_lat: string;
    start_long: string;
    end_point_name: string;
    end_lat: string;
    end_long: string;
    is_active?: boolean;
}
