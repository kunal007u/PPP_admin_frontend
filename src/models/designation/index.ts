import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";

export interface IDesignationModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    designation_name: string;
    description?: string;
    is_active?: boolean;
}
